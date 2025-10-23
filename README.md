# API Template

Este é um projeto de template para a criação de APIs utilizando o framework [NestJS](https://nestjs.com/). Este template inclui configurações básicas para autenticação, documentação, validação de dados, e integração com o Prisma para acesso ao banco de dados.

## Descrição

Este projeto serve como um ponto de partida para o desenvolvimento de APIs com NestJS. Ele inclui:

- Configuração do Swagger para documentação da API.
- Autenticação JWT.
- Validação de dados de entrada.
- Integração com o Prisma para acesso ao banco de dados.
- Estrutura modular para facilitar a organização do código.

## Estrutura do Projeto

A estrutura do projeto é a seguinte:

```
.env
.eslintrc.js
.github/
	workflows/
		code-documentation.yml
		deploy-api.yml
.gitignore
.prettierrc
nest-cli.json
package.json
prisma/
	schema.prisma
README.md
src/
	app.controller.spec.ts
	app.controller.ts
	app.module.ts
	app.service.ts
	auth/
		auth.module.ts
		auth.service.spec.ts
		auth.service.ts
		dto/
		jwt.strategy.ts
	common/
		usuario/
	filters/
		http-exception-filter.ts
	guards/
	main.ts
	prisma/
	routes/
test/
	app.e2e-spec.ts
	jest-e2e.json
tsconfig.build.json
tsconfig.json
```

## Configuração do Projeto

### Instalação

Para instalar as dependências do projeto, execute:

```bash
npm install
npx prisma generate
```

### Variáveis de Ambiente

As variáveis de ambiente estão configuradas no arquivo .env. Certifique-se de configurar as variáveis de acordo com o seu ambiente:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5434/virtualif_construcao"
SERVER_AUTH_URL="http://acesso.homologacao6virtualif.iftm.edu.br"
PUBLIC_KEY_AUTH_URL='/realms/iftm-hmg/protocol/openid-connect/certs'
```

### Compilar e Executar o Projeto

Para compilar e executar o projeto, utilize os seguintes comandos:

```bash
# desenvolvimento
npm run start

# modo watch
npm run start:dev

# produção
npm run start:prod
```

### Testes

Para executar os testes, utilize os seguintes comandos:

```bash
# testes unitários
npm run test

# testes e2e
npm run test:e2e

# cobertura de testes
npm run test:cov
```

## Documentação da API

A documentação da API é gerada automaticamente pelo Swagger. Para acessar a documentação, inicie o servidor e acesse a URL:

```
http://localhost:3000/vrtl_api_template/api
```

## Recursos

- [Documentação do NestJS](https://docs.nestjs.com)
- [Canal do Discord do NestJS](https://discord.gg/G7Qnnhy)
- [Cursos oficiais do NestJS](https://courses.nestjs.com)
- [NestJS Devtools](https://devtools.nestjs.com)
- [Suporte empresarial do NestJS](https://enterprise.nestjs.com)
- [Twitter do NestJS](https://twitter.com/nestframework)
- [LinkedIn do NestJS](https://linkedin.com/company/nestjs)
- [Jobs board do NestJS](https://jobs.nestjs.com)

## Suporte

Nest é um projeto open source licenciado sob a licença MIT. Para saber mais sobre como apoiar o projeto, visite a [página de suporte](https://docs.nestjs.com/support).

