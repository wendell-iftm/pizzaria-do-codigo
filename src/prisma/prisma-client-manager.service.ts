import { Injectable } from '@nestjs/common';

import { PrismaService } from './prisma.service';

import type { Prisma } from '@prisma/client';
import { RequestContextPrismaService } from './request-context-prisma.module';


/**
 * Serviço responsável por gerenciar o cliente Prisma e transações.
 */
@Injectable()
export class PrismaClientManagerService {
  /**
   * Parametros necessários para a criação do serviço.
   * 
   * @param prisma Serviço Prisma para realizar operações no banco de dados.
   * @param requestContext Serviço para obter e definir o contexto da requisição.
   */
  constructor(
    private readonly prisma: PrismaService,
    private readonly requestContext: RequestContextPrismaService,
  ) {}

  /**
   * Executa uma transação no banco de dados usando o cliente Prisma.
   * @param fn Função que contém as operações a serem executadas dentro da transação.
   * @param options Opções para a transação, como tempo máximo de espera, tempo limite e nível de isolamento.
   * @returns O resultado da função dentro da transação.
   */
  async transaction<T>(
    fn: () => Promise<T>,
    options?: {
      maxWait?: number;
      timeout?: number;
      isolationLevel?: Prisma.TransactionIsolationLevel;
    },
  ): Promise<T> {
    try {
      const prismaTransactionClient = this.getPrismaTransactionClient();

      if (prismaTransactionClient) return await fn();

      return await this.prisma.$transaction(
        async (newPrismaTransactionClient) => {
          this.requestContext.set(
            'prismaTransactionClient',
            newPrismaTransactionClient,
          );

          const result = await fn();
          this.clearTransactionClient();
          return result;
        },
        options,
      );
    } catch (error) {
      this.clearTransactionClient();
      throw error;
    }
  }

  /**
   * Obtém o cliente Prisma para realizar operações no banco de dados.
   * Se uma transação estiver em andamento, retorna o cliente de transação.
   * Caso contrário, retorna o cliente Prisma padrão.
   * @returns O cliente de transação Prisma ou o cliente Prisma padrão.
   */
  getClient(): Prisma.TransactionClient | PrismaService {
    const prismaTransactionClient = this.getPrismaTransactionClient();

    if (prismaTransactionClient) return prismaTransactionClient;

    return this.prisma;
  }

  /**
   * Obtém o cliente de transação Prisma.
   * Se não houver uma transação em andamento, retorna null.
   * @returns O cliente de transação Prisma ou null.
   */
  private getPrismaTransactionClient() {
    return this.requestContext.get('prismaTransactionClient');
  }

  /**
   * Limpa o cliente de transação Prisma.
   * Isso é necessário para garantir que o cliente de transação seja liberado após o término da transação.
   */
  private clearTransactionClient() {
    this.requestContext.set('prismaTransactionClient', null);
  }
}