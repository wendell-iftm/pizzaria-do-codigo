import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch(Error)
export class HttpExceptionFilter implements ExceptionFilter {
  //Filtro de exceção para tratamento de erros e melhoria da resposta das requisições
  catch(exception: Error, host: ArgumentsHost) {
    const context = host.switchToHttp();
    const response = context.getResponse<Response>();
    const request = context.getRequest<Request>();

    let status: number;
    let message: any;
    
    //valida o tipo da exceção recebida
    if (exception instanceof HttpException){
        status = exception.getStatus()
        message = exception.getResponse()
          
    } else if (exception.name  && exception.name.includes('Prisma')) {
        status = HttpStatus.INTERNAL_SERVER_ERROR
        message  = {
            statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
            timestamp: new Date().toISOString(),
            path: request.url,
            message: 'Erro de banco de dados: ' + exception.name,
        }
        
    } else {
        status = HttpStatus.INTERNAL_SERVER_ERROR
        message = {
          statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
          timestamp: new Date().toISOString(),
          path: request.url,
          message: exception.message,
        }
      
    }
    response.status(status).json(message);
  }
}
