# Admin do portfólio Caio Feitosa

Esse é o painel que eu uso pra cuidar do conteúdo do meu portfólio, o [caiofeitosa.com.br](https://caiofeitosa.com.br). Em vez de mexer no código toda vez que termino um trabalho, eu entro aqui, cadastro o projeto, subo as imagens e escolho se ele já vai pro ar ou fica como rascunho.

Aqui fica só o front. Login, banco de dados e regras de permissão ficam numa API separada, que precisa estar rodando pro painel funcionar.

![Cadastro de um projeto com a pré-visualização mudando em tempo real](docs/screenshots/novo-projeto.gif)

Os projetos que aparecem nas imagens são de exemplo.

## O que dá pra fazer

**Ver um resumo de tudo.** O dashboard mostra quantos projetos existem, quantos estão publicados, quantos são rascunho, os últimos cadastrados e as categorias mais usadas.

![Dashboard](docs/screenshots/dashboard.png)

**Gerenciar projetos.** Dá pra criar, editar e deletar. Cada projeto tem título, descrição, categoria, plataforma, ferramentas, imagem destaque e uma galeria com até 5 imagens.

![Lista de projetos](docs/screenshots/projetos.png)

**Ver o resultado enquanto edita.** O formulário tem uma prévia do lado que muda conforme você digita.

![Edição de projeto](docs/screenshots/editar-projeto.png)

**Organizar por categoria.** Também com criação, edição e exclusão. Cada card mostra quantos projetos usam aquela categoria.

![Lista de categorias](docs/screenshots/categorias.png)

**Entrar ou criar conta.** Sem estar logado, qualquer página do painel te manda pro login.

![Tela de login](docs/screenshots/login.png)

## Quem pode o quê

| Perfil | Acesso |
| :--- | :--- |
| `ADMIN` | Vê, cria, edita e deleta tudo |
| `VIEWER` | Vê tudo, mas os formulários e botões de deletar ficam bloqueados |

Quem entra como `VIEWER` vê um aviso no topo da página:

![Painel no modo somente leitura](docs/screenshots/somente-leitura.png)

Esse bloqueio na tela é só pra facilitar a vida de quem usa. Quem precisa barrar de verdade é a API, conferindo o perfil em cada requisição.

## Tecnologias

| Tecnologia | Uso no projeto |
| :--- | :--- |
| Next.js 16 (App Router) | Rotas, layouts e build com Turbopack |
| React 19 | Interface |
| TypeScript | Tipagem |
| Tailwind CSS 4 | Estilos |
| Zod 4 | Validação dos formulários |
| Lucide | Ícones |
| Cloudinary | Onde as imagens ficam hospedadas |

## Rodando na sua máquina

Você precisa do Node.js 20.9 ou mais novo e da API rodando.

1. Clone o projeto e instale as dependências:

   ```bash
   git clone https://github.com/ocaiofeitosa/caiofeitosa-cms-admin.git
   cd caiofeitosa-cms-admin
   npm install
   ```

2. Copie o `.env.example` pra um arquivo chamado `.env.local`:

   ```bash
   cp .env.example .env.local
   ```

3. Confira se o endereço da API está certo:

   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3333
   ```

4. Suba o projeto:

   ```bash
   npm run dev
   ```

Agora é só abrir [http://localhost:3000](http://localhost:3000).

### Comandos

| Comando | O que faz |
| :--- | :--- |
| `npm run dev` | Sobe o ambiente de desenvolvimento |
| `npm run build` | Gera a versão de produção |
| `npm run start` | Roda a versão gerada pelo build |
| `npm run lint` | Procura problemas no código com o ESLint |

## Páginas

| Rota | O que tem |
| :--- | :--- |
| `/login` | Entrada no painel |
| `/register` | Criação de conta |
| `/` | Dashboard |
| `/projects` | Lista de projetos |
| `/projects/add` | Cadastro de projeto |
| `/projects/[id]` | Edição de projeto |
| `/categories` | Lista de categorias |
| `/categories/add` | Cadastro de categoria |
| `/categories/[id]` | Edição de categoria |

## Onde fica cada coisa

```text
app/
  (auth)/           login e cadastro
  (panel)/          páginas que precisam de login
  fonts/            arquivos da fonte Visuelt Pro
  globals.css       cores e estilos globais
components/
  category/         formulário de edição de categoria
  dashboard/        cards da página inicial
  input/            campos, erros e prévia de imagem
  layout/           menu lateral
  project/          formulário usado pra criar e editar projetos
  providers/        contexto de autenticação
  ui/               peças reaproveitadas em várias telas
lib/
  api/              funções que conversam com a API
  hooks/            busca de projetos e categorias
  schema/           validações com Zod
  types/            tipos do TypeScript
  nav-links.ts      links do menu lateral
docs/screenshots/   imagens deste README
```

Os nomes entre parênteses, tipo `(auth)`, servem só pra organizar. Eles não aparecem na URL.

## Como conversa com a API

Quase toda chamada passa pela função `apiFetch`, em [lib/api/client.ts](lib/api/client.ts). Ela monta a URL, manda os cookies junto e transforma as respostas de erro em mensagens que a tela consegue mostrar.

| Método | Rota | Uso |
| :--- | :--- | :--- |
| `POST` | `/register` | Criar conta |
| `POST` | `/login` | Entrar |
| `POST` | `/logout` | Sair |
| `GET` | `/me` | Buscar o usuário logado |
| `GET` | `/admin/projects` | Listar projetos, incluindo rascunhos |
| `GET` | `/admin/projects/:id` | Buscar um projeto |
| `POST` | `/projects` | Criar projeto |
| `PATCH` | `/projects/:id` | Editar projeto |
| `DELETE` | `/projects/:id` | Deletar projeto |
| `GET` | `/admin/categories` | Listar categorias |
| `POST` | `/categories` | Criar categoria |
| `PATCH` | `/categories/:id` | Editar categoria |
| `DELETE` | `/categories/:id` | Deletar categoria |
| `POST` | `/upload/sign` | Gerar a assinatura pra enviar imagens |

A sessão funciona por cookie. Por isso a API precisa liberar o endereço do painel no CORS e aceitar credenciais. Se o login não funcionar ou a sessão não segurar, comece olhando isso.

### Envio de imagens

As imagens não passam pela API. O painel pede uma assinatura em `/upload/sign`, manda o arquivo direto pro Cloudinary e depois salva só a URL no projeto. Assim o segredo do Cloudinary nunca chega no navegador.

São aceitos arquivos JPEG, PNG e WEBP de até 5 MB cada. O envio só acontece quando você salva o formulário. Se der erro no meio, as imagens que já subiram não são enviadas de novo na próxima tentativa.

## Regras dos formulários

| Campo | Regra |
| :--- | :--- |
| Título do projeto ou categoria | De 2 a 255 caracteres |
| Descrição | Pelo menos 50 caracteres |
| Categoria | Obrigatória |
| Plataforma | Pelo menos 2 caracteres |
| Ferramentas | De 1 a 4, com até 15 caracteres cada |
| Imagem destaque | Obrigatória |
| Galeria | De 1 a 5 imagens |
| Nome do usuário | De 3 a 50 caracteres |
| Senha | De 8 a 72 caracteres |

Pra cadastrar um projeto você precisa ter pelo menos uma categoria criada.

## Colocando no ar

Defina a `NEXT_PUBLIC_API_URL` com o endereço da API de produção e rode:

```bash
npm run build
npm run start
```

O valor dessa variável entra no código na hora do build. Se o endereço da API mudar, precisa gerar o build de novo.

O painel já pede pros buscadores não indexarem as páginas, então ele não deve aparecer no Google.

## Autor

Feito por [Caio Feitosa](https://caiofeitosa.com.br).
