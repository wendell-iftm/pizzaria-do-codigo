import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthTokenDto } from './dto/auth-token.dto';
import { ClsService } from 'nestjs-cls';
import { Request } from 'express';
import { UsuarioService } from 'src/common/usuario/usuario.service';
import axios from 'axios';
import * as jwt from 'jsonwebtoken';
import * as jwkToPem from 'jwk-to-pem';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

/**
 * JwtStrategy é uma classe que implementa a estratégia de autenticação JWT.
 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    /**
     * Parametros necessários para a criação de uma instância de JwtStrategy.
     * @param clsService Serviço de contexto de classe.
     * @param usuarioService Serviço para manipulação de dados do usuáriono banco de dados do VirtualIF.
     * @param cacheManager Gerenciador de cache.
     */
    constructor(
        private readonly clsService: ClsService,
        private readonly usuarioService: UsuarioService,
        @Inject(CACHE_MANAGER) private cacheManager: Cache) {

        /**
         * Construtor da classe JwtStrategy. Valida o token JWT, buscar a chave publica do Keycloak e armazenar em cache.
         * @param jwtFromRequest Função que extrai o token JWT da requisição.
         * @param ignoreExpiration Indica se a expiração do token JWT deve ser ignorada.
         * @param secretOrKeyProvider Função que fornece a chave secreta para decodificação do token JWT.
         * @returns Instância de JwtStrategy.
         */
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKeyProvider: async (req: Request, rawJwtToken: any, done: (err: any, secretOrKey?: string | Buffer) => void) => {
                try {
                   
                    let publicKey = await this.cacheManager.get<string>('keyCloackPublicKey');
                    if (!publicKey) {
                        const response = await axios.get(`${process.env.SERVER_AUTH_URL}${process.env.PUBLIC_KEY_AUTH_URL}`);
                        const jwks = response.data;
                        const decodedToken = jwt.decode(rawJwtToken, { complete: true });

                        if (!decodedToken || !decodedToken.header) {
                            return done(new UnauthorizedException('Token JWT inválido ou malformado'));
                        }
                        

                        const kid = decodedToken.header.kid;
                        const key = jwks.keys.find(key => key.kid === kid);

                        if (!key) {
                            return done(new UnauthorizedException('Chave JWK privada não encontrada'));
                        }

                        publicKey = jwkToPem(key);

                        await this.cacheManager.set('keyCloackPublicKey', publicKey);

                        if (!publicKey) {
                            console.log('Secret key not provided');
                            return done(new UnauthorizedException('Secret key not provided'));
                        }
                    }
                    done(null, publicKey);
                } catch (error) {
                    console.log('Failed to fetch secret key', error);
                    return done(new UnauthorizedException('Failed to fetch secret key'));
                }
            },
        });
    }


    /**
     * Função que valida o token JWT e extrai os dados do usuário.
     * @param payload dados do token JWT.
     * @returns Dados do usuário.
     */
    async validate(payload: any) {
 
        const authTokenDto: AuthTokenDto =
            (payload.preferred_username.startsWith('service-account'))
                ? {
                    nome: "CURSO API",
                    sobrenome: "",
                    email: "",
                    cpf: "0",
                    cmPessoaId: "0"
                }
                : {
                    nome: payload.name,
                    sobrenome: payload.family_name,
                    email: payload.email,
                    cpf: payload.preferred_username,
                    cmPessoaId: String(await this.usuarioService.consultarPessoaIdByCpf(payload.preferred_username))
                };

        this.clsService.set('user', authTokenDto);

        return authTokenDto;

    }
}