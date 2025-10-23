import { IsArray, IsNotEmpty, IsNumber, IsString, ValidateNested } from "class-validator";
import { Transform, Type } from "class-transformer";
import validator from "validator";

export class CreateUsuarioDto {

    @IsString()
    @Transform(({ value }) => validator.trim(value))
    nome: string;

    @IsNumber()
    cpf: number;


    @IsString()
    @Transform(({ value }) => validator.trim(value))
    email: string;


    @IsString()
    @Transform(({ value }) => validator.trim(value))
    senha: string;


    @IsNotEmpty()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => EnderecoDto)
    enderecos: EnderecoDto[];

}

class EnderecoDto {
    @IsString()
    cep: string;

    @IsString()
    logradouro: string;

    @IsNumber()
    numero: number;
}


