import { Global, Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ClsModule } from 'nestjs-cls';

@Global()
@Module({
  providers: [AuthService],
  imports: [
    ClsModule.forRoot({
      global: true,
      middleware: {
        mount: true,
        setup: (cls) => {
          cls.set('user', null);
        },
      },
    })
  ],
  exports: [AuthService],
})
export class AuthModule {}
