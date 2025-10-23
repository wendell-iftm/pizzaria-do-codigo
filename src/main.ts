import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    //Prefixo global para as rotas
    const globalPrefix = 'vrtl_api_curso';
    app.setGlobalPrefix(globalPrefix);

    //Configuração do Swagger
    const config = new DocumentBuilder()
        .addBearerAuth()
        .setTitle("API - Template")
        .setDescription("API para o Template")
        .setVersion("1.0")
        .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup(`${globalPrefix}/api`, app, document);

    //Configuração do ValidationPipe para validação de 
    // dados de entrada da API 
    app.useGlobalPipes(new ValidationPipe({
        forbidUnknownValues: true,
        transform: true,
        whitelist: true,
        errorHttpStatusCode: 422,
        transformOptions: { enableImplicitConversion: true }
    }));

    //porta na qual a aplicação vai rodar
    await app.listen(3000);
}
bootstrap();
