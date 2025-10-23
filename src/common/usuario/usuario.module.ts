import { Global, Module } from '@nestjs/common';
import { UsuarioService } from './usuario.service';

@Global()
@Module({
  providers: [UsuarioService],
  exports: [UsuarioService],
})
export class UsuarioModule {}
