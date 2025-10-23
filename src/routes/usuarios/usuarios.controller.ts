import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { FindByNameDto, UpdateUsuarioDto } from './dto/update-usuario.dto';
import { JwtAuthGuard } from 'src/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { UsuarioDto } from 'src/common/usuario/dto/usuario.dto';

  // Obs. usar os decoratorns do Swagger para documentar a API conforme necessidade
  // @ApiBearerAuth() é usado para informar que a rota precisa de autenticação
  // @ApiOperation({ description: "Descrição da rota" }) é usado para descrever a rota
  // @ApiResponse é usado para descrever o status da rota
  // @ApiBody é usado para descrever o corpo da requisição
  // @ApiParam é usado para descrever os parâmetros da requisição
  // @ApiQuery é usado para descrever os query params da requisição
  // @ApiTags é usado para descrever a tag da rota
  // @ApiHeader é usado para descrever o header da requisição

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) { }
 
 
  //@UseGuards(JwtAuthGuard) é usado para obrigar a autenticação do usuário nesta rota
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ description: "Endpoint para criação de usuário" })
 
  @ApiResponse({ status: 201, description: "Usuário criado com sucesso", type: UsuarioDto })
  @ApiResponse({ status: 400, description: "O servidor não pode processar a requisição, verifique os parâmetros enviados" })
  @ApiResponse({ status: 401, description: "Usuário não autorizado" })
  @ApiResponse({ status: 422, description: "Erro de validação dos dados" })
  @ApiResponse({ status: 500, description: "Erro desconhecido" })
 
  @Post()
  create(@Body() createUsuarioDto: CreateUsuarioDto) {
    return this.usuariosService.create(createUsuarioDto);
  }


  @Get()
  findAll() {
    return this.usuariosService.findAll();
  }

  @Get(':cpf')
  findOne(@Param('cpf') cpf: string) {
    return this.usuariosService.findOne(cpf);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Patch()
  update(@Param('cpf') cpf: string, @Body() updateUsuarioDto: UpdateUsuarioDto) {
    return this.usuariosService.update(cpf, updateUsuarioDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Delete(':cpf')
  remove(@Param('cpf') cpf: string) {
    return this.usuariosService.remove(cpf);
  }

  @ApiBody({ type: FindByNameDto, isArray: true })
  @Post('nomes')
  consultarPessoaIdByCpf(@Body() findByNameDto: FindByNameDto[]) {
    return this.usuariosService.findByName(findByNameDto);
  }
}
