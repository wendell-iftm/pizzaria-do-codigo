import { Injectable } from '@nestjs/common';
import { PrismaClientManagerService } from 'src/prisma/prisma-client-manager.service';
import { UsuarioDto } from './dto/usuario.dto';

@Injectable()
export class UsuarioService {
    constructor(
        private prismaClientManager: PrismaClientManagerService
    ) { }


    /**
     * Função que consulta o id de uma pessoa pelo cpf
     * @param cpf 
     * @returns id da pessoa
     */
    async consultarPessoaIdByCpf(cpf: string) {
        const prisma = this.prismaClientManager.getClient();
        const pessoa = await prisma.pessoa.findFirst({
            where: {
                ds_cpf_cnpj: cpf,
                bl_ativo: 1
            }
        });

        return pessoa ? pessoa.id : null;
    }

    /**
     * Função que consulta uma pessoa pelo cpf
     * @param cpf 
     * @returns UsuarioDto
     */
    async consultarPessoaByCpf(cpf: string) {
        const prisma = this.prismaClientManager.getClient();
        const pessoa = await prisma.pessoa.findFirst({
            where: {
                ds_cpf_cnpj: cpf,
                bl_ativo: 1
            }
        });

        const usuarioDto: UsuarioDto = {
            nome: pessoa.ds_nome_completo,
            cpf: +pessoa.ds_cpf_cnpj,
            email: pessoa.ds_mail,
            ativo: pessoa.bl_ativo,
            dataAlteracao: pessoa.dt_user_alteracao,
            dataUltimoLogin: pessoa.dt_ultimo_login,
        };

        return usuarioDto;
    }

    /**
     * Função que consulta pessoas por um array de nomes
     * @param nomes 
     * @returns UsuarioDto[]
     */
    async consultarPessoaByNames(nomes: string[]) {
        const prisma = this.prismaClientManager.getClient();
        const pessoas = await prisma.pessoa.findMany({
            where: {
                ds_mail: {
                    not: null
                },
                OR: nomes.map(nome => ({
                    ds_nome_completo: {
                        startsWith: nome,
                        mode: 'insensitive'
                    },
                    bl_ativo: 1
                }))
            },
            orderBy: {
                ds_nome_completo: 'asc'
            }
        });

        const usuariosDto: UsuarioDto[] = pessoas.map(pessoa => ({
            nome: pessoa.ds_nome_completo,
            email: pessoa.ds_mail,
        }));

        return usuariosDto;
    }

    /**
     * Função que consulta todas as pessoas
     * @returns UsuarioDto[]
     */
    async consultarPessoas() {
        const prisma = this.prismaClientManager.getClient();
        const pessoas = await prisma.pessoa.findMany({
            where: {
                bl_ativo: 1,
                ds_mail: {
                    not: null
                }
            },
            take: 20,
            orderBy: {
                ds_nome_completo: 'asc'
            }
        });

        return pessoas.map(pessoa => ({
            nome: pessoa.ds_nome_completo,
            cpf: +pessoa.ds_cpf_cnpj,
            email: pessoa.ds_mail,
            ativo: pessoa.bl_ativo,
            dataAlteracao: pessoa.dt_user_alteracao,
            dataUltimoLogin: pessoa.dt_ultimo_login,
        }));
    }

    /**
     * Função que cria um usuário
     * @param usuarioDto 
     * @returns UsuarioDto
     */
    async criarUsuario(usuarioDto: UsuarioDto) {

        //*** criação de um usuario no banco
        // const prisma = this.prismaClientManager.getClient();
        // const pessoa = await prisma.pessoa.create({
        //     data: {
        //         ds_cpf_cnpj: usuarioDto.cpf.toString(),
        //         ds_nome_completo: usuarioDto.nome,
        //         ds_mail: usuarioDto.email,
        //         bl_ativo: 1,
        //         dt_user_alteracao: new Date(),
        //         dt_ultimo_login: new Date(),
        //     },
        // })

        //*** simulação da criação de um usuario no banco
        usuarioDto.ativo = 1;
        usuarioDto.dataAlteracao = new Date();
        usuarioDto.dataUltimoLogin = new Date();

        return usuarioDto;

    }

    /**
     * Função que atualiza um usuário
     * @param usuarioDto 
     * @returns UsuarioDto
     */
    async atualizarUsuario(usuarioDto: UsuarioDto) {


        //*** atualização do usuário no banco
        // const prisma = this.prismaClientManager.getClient();
        // const updateUser = await prisma.pessoa.update({
        //     where: {
        //       ds_cpf_cnpj: usuarioDto.cpf.toString(),
        //     },
        //     data: {
        //       ds_mail: usuarioDto.email,
        //       ds_nome_completo: usuarioDto.nome,
        //     },
        //   })

        //*** simulação da atualização do usuário no banco
        const pessoa = await this.consultarPessoaIdByCpf(usuarioDto.cpf.toString());

        if (!pessoa) {
            return { error: 'Pessoa não encontrada' };
        }

        usuarioDto.ativo = 1;
        usuarioDto.dataAlteracao = new Date();
        usuarioDto.dataUltimoLogin = new Date();

        return usuarioDto;

    }

    /**
     * Função que remove um usuário
     * @param cpf 
     * @returns 
     */
    async removerUsuario(cpf: string) {

        //*** remoção do usuário no banco
        // const prisma = this.prismaClientManager.getClient();
        // const deleteUser = await prisma.pessoa.delete({
        //     where: {
        //       ds_cpf_cnpj: cpf,
        //     },
        //   })

        //*** simulação da remoção do usuário no banco
        const pessoa = await this.consultarPessoaIdByCpf(cpf);

        if (!pessoa) {
            return { error: 'Pessoa não encontrada' };
        }
        return null;

    }

}
