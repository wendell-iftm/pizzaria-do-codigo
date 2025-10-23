import { Injectable } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { FindByNameDto, UpdateUsuarioDto } from './dto/update-usuario.dto';
import { UsuarioService } from 'src/common/usuario/usuario.service';
import { UsuarioDto } from 'src/common/usuario/dto/usuario.dto';

@Injectable()
export class UsuariosService {
 
  constructor(
    private usuarioService: UsuarioService
  ) { }

/**
 * Função para criar um usuário
 * @param createUsuarioDto 
 * @returns 
 */
  async create(createUsuarioDto: CreateUsuarioDto) {

    const usuarioDto: UsuarioDto = {
      cpf: createUsuarioDto.cpf,
      nome: createUsuarioDto.nome,
      email: createUsuarioDto.email,
      enderecos: createUsuarioDto.enderecos.map(endereco => ({
        cep: endereco.cep,
        logradouro: endereco.logradouro,
        numero: endereco.numero
      }))
    };

    return await this.usuarioService.criarUsuario(usuarioDto);
  }

  /**
   * Função para listar todos os usuários
   * @returns 
   */
  findAll() {
    return this.usuarioService.consultarPessoas();
  }

  /**
   * Função para buscar um usuário pelo CPF
   * @param cpf 
   * @returns 
   */
  async findOne(cpf: string) {
    return await this.usuarioService.consultarPessoaByCpf(cpf);
  }

  /**
   * Função para buscar um usuário pelo nome
   * @param findByNameDto 
   * @returns 
   */
  findByName(findByNameDto: FindByNameDto[]) {
    const nomes = findByNameDto.map(name => name.nome);
    return  this.usuarioService.consultarPessoaByNames(nomes);
  }

  /**
   * Função para atualizar um usuário
   * @param cpf 
   * @param updateUsuarioDto 
   * @returns 
   */
  update(cpf: string, updateUsuarioDto: UpdateUsuarioDto) {

    const usuarioDto: UsuarioDto = {
      cpf: +cpf,
      nome: updateUsuarioDto.nome,
      email: updateUsuarioDto.email,
      enderecos: updateUsuarioDto.enderecos.map(endereco => ({
        cep: endereco.cep,
        logradouro: endereco.logradouro,
        numero: endereco.numero
      }))
    };

    return  this.usuarioService.atualizarUsuario(usuarioDto);
  }

  /**
   * Função para remover um usuário
   * @param cpf 
   * @returns 
   */
  remove(cpf: string) {
    return this.usuarioService.removerUsuario(cpf);
  }
}
