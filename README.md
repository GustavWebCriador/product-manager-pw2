# Product Manager — Trabalho Avaliativo 3

**Disciplina:** Programação Web II  
**Professor:** Eduardo Luis Gomes
**Projeto:** Sistema de gerenciamento de categorias, fornecedores e produtos  
**Tecnologias:** Node.js, Express, Sequelize, PostgreSQL, HTML, CSS e JavaScript (`fetch` e ES Modules).

Este documento orienta a instalação e a execução do projeto **em outro computador**, sem depender do ambiente utilizado durante o desenvolvimento.

## 1. Visão geral

O Product Manager é uma aplicação web composta por:

- **Backend (`api/`):** API REST com Express, controllers, models Sequelize e persistência no PostgreSQL.
- **Frontend (`site/`):** interface HTML/CSS/JavaScript modular, que se comunica com a API usando `fetch()`.
- **Banco de dados:** três tabelas relacionadas — `categorias`, `fornecedores` e `produtos`.

Cada produto possui uma categoria e um fornecedor, representados pelos campos `categoria_id` e `fornecedor_id`.

**Estado funcional desta entrega:** os endpoints de CRUD foram implementados no backend. Na versão atual do frontend modular estão disponíveis **listagem e cadastro** das três entidades, com atualização dinâmica das tabelas e dos campos de seleção de categoria e fornecedor. A edição e a exclusão podem ser testadas pela API (Postman ou ferramenta equivalente); os respectivos botões no frontend fazem parte da próxima etapa de interface.

## 2. Pré-requisitos

Instalar antes de executar:

| Ferramenta | Utilização |
| --- | --- |
| **Node.js e npm** | Executar o backend e instalar dependências |
| **PostgreSQL** | Banco de dados relacional |
| **pgAdmin** (recomendado) | Criar e consultar o banco de dados |
| **Visual Studio Code** (recomendado) | Abrir e inspecionar o código |
| **Extensão Live Server** do VS Code | Executar o frontend em um servidor HTTP local |
| **Navegador moderno** | Acessar a interface |

No terminal, confira se o Node.js e o npm estão disponíveis:

```powershell
node -v
npm -v
```

> Não é necessário instalar o Sequelize globalmente. As dependências do backend são instaladas na pasta `api/`.

## 3. Estrutura do projeto

```text
product-manager/
├── api/
│   ├── index.js                  # Inicialização do Express
│   ├── package.json              # Dependências e scripts
│   ├── .env                      # Configurações locais (criar no computador)
│   ├── .sequelizerc              # Caminhos usados pelo Sequelize CLI
│   ├── src/
│   │   ├── config/              # Configuração do banco / Sequelize CLI
│   │   ├── models/              # Categoria, Fornecedor e Produto
│   │   ├── controllers/         # Regras e respostas da API
│   │   └── routes/              # Endpoints REST
│   ├── migrations/               # Arquivos de migrations (*¹)
│   └── tests/                    # Scripts de testes locais, se presentes
│
├── site/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── main.js
│       ├── config/api.js
│       ├── services/             # Cliente HTTP e services por entidade
│       ├── components/           # Tabelas, selects e mensagens
│       └── features/             # Lógica de cada tela/cadastro
│
└── README.md
```

*¹ Os caminhos exatos das migrations e do arquivo de configuração são definidos no `.sequelizerc` do backend. Se estiverem dentro de `src/`, essa configuração é que determina o local utilizado pelo comando de migração.*

## 4. Criar o banco de dados

1. Abra o **pgAdmin** e conecte-se ao servidor PostgreSQL instalado no computador.
2. Selecione um banco administrativo existente, por exemplo `postgres`, e abra o **Query Tool**.
3. Execute:

```sql
CREATE DATABASE banco_pw2_trabalho3;
```

Se `banco_pw2_trabalho3` já existir, **não execute o comando novamente**. Utilize o banco existente, desde que seja destinado a este projeto.

> O banco deve ser criado antes de executar as migrations. As migrations são responsáveis por criar as tabelas e seus relacionamentos.

## 5. Configurar o ambiente do backend

Na raiz do projeto, abra um terminal **PowerShell** e entre na pasta do backend:

```powershell
cd .\api
```

Crie um arquivo chamado **`.env`** dentro de `api/` (ou copie `.env.example`, caso o arquivo de exemplo esteja incluído na entrega). Configure:

```dotenv
NODE_ENV=development
PORT=3000

POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=SUA_SENHA_POSTGRES
POSTGRES_DB=banco_pw2_trabalho3
```

**Ajustes necessários:**

- `POSTGRES_PORT`: use a porta configurada no PostgreSQL local. Geralmente é `5432`; no ambiente de desenvolvimento do projeto também foi utilizada `5433`.
- `POSTGRES_USER`: usuário com acesso ao banco (exemplo: `postgres`).
- `POSTGRES_PASSWORD`: senha real do usuário PostgreSQL no computador do avaliador.
- `POSTGRES_DB`: nome do banco criado na etapa anterior.
- `PORT`: mantenha `3000`, pois o frontend está configurado para consultar essa porta.

**Segurança:** o `.env` contém senha. Não publique esse arquivo em repositórios ou entregas públicas; inclua apenas um `.env.example` sem credenciais reais.

## 6. Instalar dependências e aplicar migrations

Com o terminal aberto **dentro de `api/`**, execute:

```powershell
npm install
```

Depois, aplique as migrations:

```powershell
npm run db:migrate
```

Para conferir quais migrations foram aplicadas, utilize:

```powershell
npm run db:migrate:status
```

As migrations devem criar as tabelas `categorias`, `fornecedores` e `produtos`, incluindo os relacionamentos por chaves estrangeiras.

**Não é necessário executar as migrations a cada inicialização.** Após aplicadas, elas ficam registradas pelo Sequelize. Se já estiverem aplicadas, o comando de migração não deve recriar as mesmas tabelas.

> **Dados iniciais:** esta instalação não depende de uma seeder. Se o banco começar vazio, cadastre primeiro uma categoria e um fornecedor pela interface e, em seguida, um produto. Caso uma seeder tenha sido adicionada à versão entregue, consulte os scripts do `api/package.json` antes de utilizá-la.

## 7. Iniciar o backend

Ainda dentro de `api/`, execute:

```powershell
npm run dev
```

A saída esperada inclui uma mensagem semelhante a:

```text
Servidor rodando na porta 3000
```

**Mantenha esse terminal aberto**, pois ele executa a API utilizada pelo frontend.

Para conferir o funcionamento no navegador ou no Postman:

- `http://localhost:3000/api/health` — rota de verificação da API, se presente nesta versão.
- `http://localhost:3000/api/categorias` — listagem de categorias.
- `http://localhost:3000/api/fornecedores` — listagem de fornecedores.
- `http://localhost:3000/api/produtos` — listagem de produtos.

As rotas de listagem devem retornar **HTTP 200**, mesmo se ainda não houver registros no banco (nesse caso, a lista será vazia).

## 8. Iniciar o frontend

O frontend utiliza **JavaScript ES Modules**, portanto deve ser aberto em um servidor HTTP local, e **não** diretamente por `file://`.

**Com VS Code e Live Server:**

1. Mantenha o backend em execução na porta `3000`.
2. Abra a pasta do projeto no Visual Studio Code.
3. Clique com o botão direito em `site/index.html`.
4. Selecione **Open with Live Server**.
5. O navegador abrirá um endereço local, normalmente semelhante a `http://127.0.0.1:5500/site/index.html` (o caminho pode variar conforme a pasta aberta no VS Code).

Se preferir, com Python instalado, abra **um segundo terminal na raiz do projeto** e execute:

```powershell
python -m http.server 5500 --directory site
```

Nesse caso, acesse `http://localhost:5500/`.

> O frontend consulta `http://localhost:3000/api` conforme `site/js/config/api.js`. Se a porta do backend mudar, atualize esse arquivo para apontar para o endereço correto.

## 9. Como testar o sistema

**Pelo navegador (frontend):**

1. Abra o Product Manager pelo Live Server.
2. Confira se as tabelas de **Categorias**, **Fornecedores** e **Produtos** são exibidas.
3. Cadastre uma categoria, por exemplo **Informática**.
4. Cadastre um fornecedor, por exemplo **CorpTech**, com e-mail válido.
5. No formulário de Produtos, selecione a categoria e o fornecedor cadastrados.
6. Cadastre um produto, por exemplo **Teclado Gamer**.
7. Confirme que ele aparece na tabela com os **nomes da categoria e do fornecedor**, não apenas seus IDs.
8. Recarregue a página e confira se os dados permanecem salvos no PostgreSQL.

**Pelo Postman (backend):** também é possível testar `GET`, `POST`, `PUT` e `DELETE` para as três entidades.

| Entidade | Endpoint base |
| --- | --- |
| Categorias | `/api/categorias` |
| Fornecedores | `/api/fornecedores` |
| Produtos | `/api/produtos` |

Padrão de rotas:

| Operação | Método e rota | Status esperado |
| --- | --- | --- |
| Listar registros | `GET /api/ENTIDADE` | `200` |
| Buscar por ID existente | `GET /api/ENTIDADE/:id` | `200` |
| Cadastrar | `POST /api/ENTIDADE` | `201` |
| Atualizar | `PUT /api/ENTIDADE/:id` | `200` |
| Excluir | `DELETE /api/ENTIDADE/:id` | `200` |
| Consultar ID inexistente | `GET /api/ENTIDADE/:id` | `404` |
| Dados inválidos | `POST /api/ENTIDADE` | `400` |

Substitua `ENTIDADE` por `categorias`, `fornecedores` ou `produtos`.

Exemplo de JSON para o cadastro de um produto (`POST /api/produtos`):

```json
{
  "nome": "Teclado Gamer",
  "descricao": "Teclado com iluminação RGB",
  "ativo": true,
  "categoria_id": 1,
  "fornecedor_id": 1
}
```

**Atenção:** os IDs `1` usados acima são exemplos. É necessário informar IDs de categoria e fornecedor que realmente existam no banco do avaliador.

## 10. Conferir os dados diretamente no PostgreSQL

No pgAdmin, conectado ao banco `banco_pw2_trabalho3`, execute:

```sql
SELECT
    p.id,
    p.nome AS produto,
    p.ativo,
    c.nome AS categoria,
    f.nome AS fornecedor
FROM produtos p
INNER JOIN categorias c ON c.id = p.categoria_id
INNER JOIN fornecedores f ON f.id = p.fornecedor_id
ORDER BY p.id;
```

Essa consulta demonstra o relacionamento entre as três tabelas utilizando `JOIN`.

## 11. Resolução de problemas

| Erro ou situação | Possível solução |
| --- | --- |
| `ECONNREFUSED` ao conectar ao PostgreSQL | Verifique se o serviço está ligado e confira `POSTGRES_HOST` e `POSTGRES_PORT` no `.env`. |
| Erro de autenticação (`28P01`) | Confira o usuário e a senha do PostgreSQL no `.env`. |
| Banco de dados inexistente | Crie `banco_pw2_trabalho3` antes das migrations. |
| Tabela inexistente | Execute `npm run db:migrate` dentro de `api/`. |
| `npm` não reconhecido | Instale Node.js e abra um novo terminal. |
| `EADDRINUSE` na porta 3000 | Encerre a aplicação que já ocupa a porta. |
| Frontend sem dados | Confirme se o backend está em execução e verifique as requisições na aba **Network** (F12). |
| Erro ao abrir o JavaScript por `file://` | Utilize Live Server ou outro servidor HTTP local. |
| Erro `400` ao cadastrar | Confira as validações, os tipos de dados e, para produtos, os IDs das entidades relacionadas. |
| Erro ao excluir categoria/fornecedor vinculado a produtos | Exclua ou altere primeiro os produtos relacionados; o banco aplica restrição de integridade referencial. |

## 12. Organização do código e conceitos aplicados

- **MVC no backend:** separação entre rotas, controllers e models.
- **ORM Sequelize:** consultas, inserções, atualizações e exclusões no PostgreSQL.
- **Relacionamentos:** produtos associados a categorias e fornecedores por chaves estrangeiras.
- **REST:** métodos HTTP e códigos de resposta apropriados.
- **Frontend modular:** `main.js` inicializa a aplicação; `services/` centraliza chamadas HTTP; `features/` reúne os comportamentos de cada cadastro; `components/` concentra elementos reutilizáveis.
- **JavaScript assíncrono:** `fetch()`, `async/await` e atualização do DOM após respostas da API.

### Fluxo de uma consulta

```text
Navegador (site)
   ↓ fetch() em services/http.js
API Express (routes)
   ↓
Controller
   ↓
Model Sequelize
   ↓
PostgreSQL
   ↓
Resposta JSON → JavaScript → atualização da interface
```

---

**Observação para a avaliação:** este guia foi elaborado com base na estrutura desenvolvida durante a atividade e no frontend modular preparado para o projeto. Antes da entrega final, confira se o `README.md`, o `api/package.json`, o `.sequelizerc` e os arquivos de migration correspondem à versão efetivamente enviada ao professor.
