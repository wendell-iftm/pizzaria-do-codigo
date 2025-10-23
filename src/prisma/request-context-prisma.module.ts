import { ClsModule, ClsService, ClsStore } from 'nestjs-cls';
import { Global, Injectable, Module } from '@nestjs/common';
import { Prisma } from '@prisma/client';

export interface RequestContextPrismaStore extends ClsStore {
  prismaTransactionClient: Prisma.TransactionClient | null;
}

@Injectable()
export class RequestContextPrismaService extends ClsService<RequestContextPrismaStore> {}

/**
 * Módulo para gerenciar o contexto da requisição na aplicação.
 * O contexto da requisição é usado para armazenar informações contextuais sobre a requisição atual.
 * Ele fornece uma maneira de compartilhar dados entre diferentes partes da aplicação dentro da mesma requisição.
 */
@Module({
  imports: [
    ClsModule.forRoot({
      global: true,
      middleware: {
        mount: true,
        setup: (cls) => {
          //initRequestContext(cls as RequestContextPrismaService);
          cls.set('prismaTransactionClient', null);
        },
      },
    }),
  ],
  providers: [
    {
      provide: RequestContextPrismaService,
      useExisting: ClsService,
    },
    
  ],
  exports: [RequestContextPrismaService],
})
export class RequestContextPrismaModule {}

