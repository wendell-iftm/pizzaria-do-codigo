/**
 * DTO para guardar os dados da autenticação
 * @class AuthTokenDto 
 */
export class AuthTokenDto {

    /**
     * primeiro nome do usuário logado
     * @type {string}
     */
    nome: string;
    /**
     * sobrenome do usuário logado
     * @type {string}
     */
    sobrenome: string;

    /**
     * email do usuário logado
     * @type {string}
     */
    email: string;

    /**
     * cpf do usuário logado
     * @type {string}
     */
    cpf: string;

    /**
     * ID da tabela public.cm_pessoa do banco do VRTL
     * @type {string}
     */
    cmPessoaId ?: string;
}