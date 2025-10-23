import { Global, Module } from '@nestjs/common';
import { PrismaClientManagerService } from './prisma-client-manager.service';
import { RequestContextPrismaModule } from './request-context-prisma.module';
import { PrismaService } from './prisma.service';

@Global()
@Module({
  providers: [PrismaClientManagerService, PrismaService],
  exports: [PrismaClientManagerService],
  imports: [RequestContextPrismaModule],
})
export class PrismaModule {}
