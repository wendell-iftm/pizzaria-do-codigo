import { Module } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { UsuariosController } from './usuarios.controller';
import { UsuarioModule } from 'src/common/usuario/usuario.module';

@Module({
  controllers: [UsuariosController],
  providers: [UsuariosService],
  imports: [UsuarioModule]
})
export class UsuariosModule {}
