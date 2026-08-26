# API Connect

API REST desenvolvida como atividade acadêmica para gerenciamento de usuários, utilizando Node.js e Express.

## Objetivo

A API Connect tem como objetivo disponibilizar operações de cadastro, consulta, atualização e remoção de usuários por meio de uma API REST.

A aplicação utiliza JSON para a comunicação entre cliente e servidor e possui uma persistência simulada por meio de um arquivo JSON, sem a necessidade de utilizar um banco de dados.

## Tecnologias utilizadas

* Node.js
* Express
* JavaScript
* Nodemon
* JSON
* Git e GitHub

## Estrutura do projeto

```text
api-connect-bruno-afonso/
│
├── controllers/
│   └── usuarioController.js
│
├── data/
│   ├── usuarioRepository.js
│   └── usuarios.json
│
├── errors/
│   ├── Conflict.js
│   ├── NotFoundError.js
│   └── ValidationError.js
│
├── middlewares/
│   ├── errorHandler.js
│   └── validacoes.js
│
├── routes/
│   └── usuarioRoute.js
│
├── services/
│   └── usuarioService.js
│
├── .gitattributes
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## Instalação

É necessário ter o Node.js instalado.

Após clonar o repositório, acesse a pasta do projeto pelo terminal e execute:

```bash
npm install
```

Esse comando instala as dependências necessárias para executar a aplicação.

## Execução

Para iniciar a aplicação normalmente:

```bash
npm start
```

Para executar em modo de desenvolvimento utilizando o Nodemon:

```bash
npm run dev
```

O servidor será iniciado na porta `3000`:

```text
http://localhost:3000
```

## Endpoints

| Método | Endpoint        | Descrição                        | Status de sucesso |
| ------ | --------------- | -------------------------------- | ----------------- |
| GET    | `/usuarios`     | Lista todos os usuários          | 200               |
| GET    | `/usuarios/:id` | Busca um usuário pelo ID         | 200               |
| POST   | `/usuarios`     | Cadastra um novo usuário         | 201               |
| PATCH  | `/usuarios/:id` | Atualiza parcialmente um usuário | 200               |
| DELETE | `/usuarios/:id` | Remove um usuário                | 200               |

## Exemplos de requisições

### Listar usuários

```http
GET /usuarios
```

### Buscar usuário por ID

```http
GET /usuarios/1
```

### Cadastrar usuário

```http
POST /usuarios
```

```json
{
  "nome": "Maria",
  "email": "maria@gmail.com"
}
```

### Atualização parcial

```http
PATCH /usuarios/1
```

```json
{
  "email": "maria_clara10@gmail.com"
}
```

### Remover usuário

```http
DELETE /usuarios/1
```

## Formato das requisições

As requisições `POST` e `PATCH` que recebem dados devem utilizar o formato JSON.

Exemplo:

```json
{
  "nome": "Maria",
  "email": "maria@gmail.com"
}
```

## Validações

A API possui validações para os dados recebidos pelo cliente, incluindo:

* validação do ID;
* validação do nome;
* validação do formato do e-mail;
* verificação dos campos obrigatórios;
* verificação de e-mail já cadastrado;
* tratamento de usuários inexistentes;

As operações que recebem dados inválidos retornam `400 Bad Request`.

Quando um usuário não é encontrado, a API retorna `404 Not Found`.

Quando um e-mail já cadastrado é utilizado, a API retorna `409 Conflict`.

## Persistência

A persistência dos usuários é simulada pelo arquivo:

```text
data/usuarios.json
```

O acesso ao arquivo é realizado pelo `usuarioRepository.js`, utilizando o módulo `fs/promises` do Node.js.

Os IDs são gerados com base no maior ID existente. A cada novo cadastro, o sistema identifica o maior ID armazenado e adiciona 1 para gerar o próximo identificador. Caso não existam usuários cadastrados, o primeiro ID será `1`.

## Arquitetura

O projeto utiliza separação de responsabilidades entre suas principais camadas:

* **Routes:** definem os endpoints e métodos HTTP.
* **Middlewares:** realizam validações e tratamento de erros.
* **Controllers:** recebem as requisições e constroem as respostas HTTP.
* **Services:** concentram as regras de negócio.
* **Repository:** realiza o acesso e a alteração dos dados.
* **Data:** armazena os usuários no arquivo JSON.
* **Errors:** possuem classes específicas para diferentes tipos de erros.

Essa organização facilita a manutenção e permite que cada parte da aplicação possua uma responsabilidade específica.

## Tratamento de erros

A aplicação possui um middleware centralizado para tratamento de erros.

As principais respostas utilizadas são:

* `200 OK` — operação realizada com sucesso;
* `201 Created` — usuário criado com sucesso;
* `400 Bad Request` — dados inválidos ou obrigatórios não informados;
* `404 Not Found` — usuário não encontrado;
* `409 Conflict` — e-mail já cadastrado;
* `500 Internal Server Error` — erro interno da aplicação.

As respostas de erro são retornadas em formato JSON.

### Exemplo

```json
{
  "error": "Usuário não encontrado."
}
```

## Autor

Bruno Afonso

---

##### Projeto desenvolvido para fins acadêmicos.