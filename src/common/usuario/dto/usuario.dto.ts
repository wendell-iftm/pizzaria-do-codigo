
export class UsuarioDto{
    cpf?: number;
    nome: string;
    email: string;
    ativo?: number;
    dataUltimoLogin?: Date;
    dataAlteracao?: Date;

    enderecos?: EnderecoDto[];
}

class EnderecoDto {
    cep: string;
    logradouro: string;
    numero: number;
}
