import { Injectable } from '@nestjs/common';
import { ClsService } from 'nestjs-cls';
import { AuthTokenDto } from './dto/auth-token.dto';

/**
 * Serviço para manipulação de dados de autenticação.
 */
@Injectable()
export class AuthService {
    /**
     * Parametros necessários para a criação do serviço.
     * 
     * @param clsService Serviço de contexto de requisição.
     */
    constructor(private readonly clsService: ClsService) { }

    /**
     * Guarda os dados de autenticação no contexto da requisição.
     * @param user 
     */
    setUserData(user: AuthTokenDto) {
        this.clsService.set('user', user ?? null);
    }

    /**
     * Recupera os dados de autenticação do contexto da requisição.
     * @returns Retorna os dados de autenticação do usuário.
     */
    getUserData() {
        return this.clsService.get('user');
    }

    /**
     * Limpa os dados de autenticação do contexto da requisição.
     */
    clearUserData() {
        this.clsService.set('user', null);
    }

    /**
     * Recupera o token de autenticação do contexto da requisição.
     * @returns Retorna o token de autenticação do usuário.
     */
    getToken(): string | null {
        return this.clsService.get('token');
    }
}
