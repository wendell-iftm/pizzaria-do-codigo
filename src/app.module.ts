import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuariosModule } from './routes/usuarios/usuarios.module';
import { UsuarioModule } from './common/usuario/usuario.module';
import { PrismaModule } from './prisma/prisma.module';
import { JwtStrategy } from './auth/jwt.strategy';
import { APP_FILTER } from '@nestjs/core';
import { HttpExceptionFilter } from './filters/http-exception-filter';
import { CacheModule } from '@nestjs/cache-manager';
import { ConfigModule } from "@nestjs/config";

@Module({
    imports: [UsuariosModule, PrismaModule,
        ConfigModule.forRoot({
            envFilePath: [".env.development.local", ".env.development"],
            isGlobal: true,
            cache: true,
        }),
        CacheModule.register({
            ttl: 86400000, // Tempo de vida do cache em milissegundos (1 dia)
            isGlobal: true,
        }),
    ],
    controllers: [AppController],
    providers: [AppService,
        {
            provide: APP_FILTER,
            useClass: HttpExceptionFilter,
        },
        JwtStrategy],
})
export class AppModule { }
