# MiniProj2: Animalec com Patrocinadores e Especialistas

Tarefa 3.2 de Programação Web Avançada (Mestrado em Engenharia Informática e Tecnologia Web, Universidade Aberta).

**Repositório:** [https://github.com/davidgdoria/MiniProj2](https://github.com/davidgdoria/MiniProj2)

Este repositório contém o projeto **Animalec** do livro *Desenvolvimento Avançado para a Web* (Portela & Queirós, FCA, 2020), replicado localmente. Acrescenta-lhe as duas entidades planeadas na Tarefa 3.1 b): **patrocinadores** (`sponsors`) e **especialistas** (`experts`).

O código original veio da cópia partilhada pelo colega José Ramos Silva ([josthelvish/Animalec](https://github.com/josthelvish/Animalec)), com autorização do professor no fórum da Tarefa 3.1. O histórico de commits separa o que é do livro do que foi alterado ou acrescentado:

| Commit | Conteúdo |
|---|---|
| Código original do Animalec | O código do livro, só com as credenciais do `config.js` passadas para variáveis de ambiente |
| Correções para o Animalec correr localmente | Configuração local, dependências e três erros do livro |
| Patrocinadores e especialistas na API | Back-end das entidades novas |
| Fotografias estáveis nos dados de exemplo | Endereços de imagem que continuam a funcionar |
| Patrocinadores e especialistas no front-end | Vistas, store, serviços e integração no site |
| README | Este documento |
| Melhor apresentação das páginas novas | Ajustes visuais nas tabelas, nos cartões e nos níveis |
| Layout mais coeso em todas as páginas | Layout a toda a largura, barra fixa, rodapé comum, colunas responsivas e datas dos comentários corrigidas |
| Layout uniforme nas listas, formulários e catálogo | Listas e formulários iguais em todo o back-office, catálogo responsivo e filtro por grupo corrigido |
| Todas as páginas responsivas | Sem conteúdo fora do ecrã a 375, 768, 1024 e 1280 px. Corrige o adicionar e editar animal e o quiz aberto diretamente |
| Página de erro 404 no estilo do site | Substitui o texto de exemplo do Vue CLI |
| Opção de sair para o administrador | Opção SAIR na barra de navegação: no livro, o logout só existe no perfil, que o administrador não tem |

## Estrutura

```
MiniProj2/
├── back-end/     API do livro (Node.js, Express, Mongoose 5, express-validator, JWT), porta 8080
└── front-end/    SPA do livro (Vue 2, Vue CLI 4, Vuex, vue-router, BootstrapVue, VueSimpleAlert), porta 8081
```

## Como correr

São precisos o **Node.js** (testado com o 16; o `vue.config.js` também o põe a funcionar no Node 17 ou superior) e o **MongoDB** (testado com o 6.0) a correr em `localhost:27017`.

**1. API e dados de exemplo**
```bash
cd back-end && npm install && npm run seed && npm start
```
- O `npm run seed` **apaga e recria** as coleções do Animalec na base `test`. Cria o administrador **admin / admin**, dois utilizadores normais, animais, questões, quizzes, patrocinadores e especialistas.
- Quando a API arranca, aparece `Your app is listening on 8080`.

**2. Front-end**
```bash
cd front-end && npm install && npm run serve
```
Fica disponível em http://localhost:8081.

**Variáveis de ambiente** (todas opcionais):

| Variável | Para quê | Valor por omissão |
|---|---|---|
| `MONGODB_URI` | Endereço da base de dados da API | `mongodb://localhost:27017/test` |
| `EMAIL_USER` e `EMAIL_PASS` | Envio de e-mails pelo formulário de contactos | — |
| `VUE_APP_API_URL` | Endereço da API, no front-end | `http://localhost:8080` |

Para usar a base de testes do livro em vez dos dados de exemplo, basta copiá-la para o MongoDB local, como diz o enunciado (Studio 3T ou `mongodump`/`mongorestore`). Depois, cria-se o administrador com um `POST /users`.

## Correções ao código do livro

| Problema | Correção |
|---|---|
| A sessão perdia-se ao recarregar: o token era gravado em `localStorage.STORAGE_ACCESS_TOKEN` e lido com `getItem("user_token")` | Gravar com `localStorage.setItem(STORAGE_ACCESS_TOKEN, …)` (`auth.module.js`) |
| Ranking e gestão de utilizadores vazios: a constante `SET_USERS` não existia | Acrescentada em `user.constants.js` |
| Gralha `AUTH_IBFO` | Corrigida para `AUTH_INFO` |
| Credenciais da base de dados e do e-mail no `config.js` | Passaram para variáveis de ambiente |
| O login e o `GET /users` devolviam o hash da password e as chaves de assinatura do token | `toJSON` no modelo de utilizador retira esses campos |
| A API apontava para o Heroku | `API_URL` aponta para `localhost:8080` |
| O webpack 4 falha no Node 17 ou superior (`ERR_OSSL_EVP_UNSUPPORTED`) | O `vue.config.js` troca o MD4 por SHA-256 e fixa a porta 8081 |
| Ao recarregar uma página interna (por exemplo, `/animals/:id`), os estilos não carregavam | Caminho absoluto para `css/animalec.css` no `index.html` |
| A ficha do animal ficava em branco ao abrir o endereço diretamente, e "Ver vídeo" dava erro sem vídeo | Carrega os animais se ainda não estiverem no store. Os links passam a ser procurados pelo tipo em vez da posição, e o botão fica desativado quando não há vídeo |
| Dependências antigas | Mongoose 5.7 → 5.13 (compatível com o MongoDB 6) e jsonwebtoken 8 → 9 |

## O que foi acrescentado

**Back-end**, com a mesma organização do livro (modelo, mensagens, controlador e rotas validadas com express-validator):
- `models/sponsor.model.js` e `models/expert.model.js`, mais o campo `validated_by` em `question.model.js`.
- `controllers/sponsor.controller.js` e `controllers/expert.controller.js`.
- `controllers/admin.controller.js`, com o `checkAdmin`. O `checkAuth` do livro só confirma que há sessão; nas entidades novas, a escrita exige também um administrador.
- `routes/sponsor.routes.js` e `routes/expert.routes.js`, registadas em `init/router.js`.
- **Integridade dos dados:** ao remover um animal, ele sai dos patrocinadores e dos especialistas. Ao remover um especialista, as questões que ele validava ficam por validar.
- `scripts/seed.js`, com os dados de exemplo.

**Front-end**, com a mesma organização do livro:
- `api/sponsor.service.js` e `api/expert.service.js` (Fetch API e JSON). Tratam também os erros 403 e 406 e mostram as mensagens de validação da API.
- `store/sponsors` e `store/experts`, com constantes e módulos e as ações `FETCH_X`, `ADD_X`, `EDIT_X` e `REMOVE_X`.
- `views/sponsors` e `views/experts`, com `List`, `Add` e `Edit` iguais às vistas de animais: tabela ordenável, **VER** em janela modal e **REMOVER** com confirmação.
- `components/forms/SponsorForm.vue`, `ExpertForm.vue` e `AnimalList.vue`. A lista **ADICIONAR ANIMAIS** segue o padrão de "ADICIONAR QUESTÕES" do quiz, e nos especialistas o grupo escolhido filtra os animais.
- **Admin:** dois `AdminOptionBox` novos, PATROCINADORES (`handshake`) e ESPECIALISTAS (`user-graduate`).
- **Página principal:** nova secção **PATROCINADORES** (`components/SponsorsSection.vue`), que mostra só os patrocinadores ativos, por nível ouro, prata e bronze.
- **Ficha do animal:** blocos **Patrocinado por** e **Especialistas**.
- **Questões:** novo campo **Validada por**, que só lista especialistas com `validates_questions`, e nova coluna na lista.

**Regras de negócio, verificadas no formulário e na API:**
- Um patrocinador apoia pelo menos um animal.
- A data de fim tem de ser posterior à de início.
- E-mail válido, telefone com 9 dígitos, ORCID no formato `0000-0000-0000-000X` e URLs válidos.

## API

O token obtém-se em `POST /auth` (`{ "username": "admin", "password": "admin" }`). Vem no cabeçalho `Authorization` da resposta e envia-se no mesmo cabeçalho nos pedidos seguintes.

As respostas seguem o formato do livro:
```json
{ "http": 200, "code": "SponsorFound", "type": "success", "body": [ … ] }
```

Os erros de validação vêm com o código **406** e a lista do express-validator:
```json
[ { "param": "end_date", "msg": "A data de fim tem de ser posterior à de início", "location": "body" } ]
```

**Endpoints do livro:** `/auth`, `/users`, `/users/levels`, `/animals`, `/quizzes`, `/questions` e `/emails`, com GET, POST, PUT e DELETE e as rotas `/activate/:id` e `/deactivate/:id` (Cap. A.1).

**Endpoints novos:**

| Método | Endpoint | Acesso | Descrição |
|---|---|---|---|
| GET | `/sponsors` | público | Lista, com os animais preenchidos. Filtros: `?active=true`, `?level=ouro`, `?animal=<id>` |
| GET | `/sponsors/:id` | público | Um patrocinador |
| POST | `/sponsors` | admin | Criar (validação completa) |
| PUT | `/sponsors/:id` | admin | Atualizar |
| DELETE | `/sponsors/:id` | admin | Remover |
| GET | `/experts` | público | Lista. Filtros: `?group=ave`, `?animal=<id>`, `?validates_questions=true` |
| GET | `/experts/:id` | público | Um especialista |
| POST, PUT, DELETE | `/experts…` | admin | Gestão de especialistas |

**Códigos de resposta:**

| Código | Situação |
|---|---|
| 401 | Sem token ou com token inválido |
| 403 | Utilizador autenticado que não é administrador |
| 406 | Dados inválidos |
| 404 | Registo não encontrado |

Exemplo de criação de um patrocinador:
```http
POST /sponsors
Authorization: <token>
Content-Type: application/json

{
  "name": "EcoVerde Energia",
  "type": "empresa",
  "level": "ouro",
  "annual_value": 5000,
  "start_date": "2026-01-01",
  "end_date": "2026-12-31",
  "contacts": { "email": "rse@ecoverde.example.pt", "phone": "213456789" },
  "animals": ["<id de um animal>"]
}
```

## Referências

- Portela, F., & Queirós, R. (2020). *Desenvolvimento avançado para a Web: do front-end ao back-end*. FCA. Cap. A.1–A.3.
- MDN Web Docs. *Fetch API* e *Using Fetch*.
- Fórum da Tarefa 3.2: "Replicação do Animalec: problemas que encontrei, soluções e uma pergunta" (F. Aragão Dias e J. Ramos Silva). Daqui vieram várias das correções acima.
