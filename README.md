# Axios Calc

Aplicação interna para calcular custos e preços de venda de impressões 3D em resina. O Axios Calc substitui a planilha operacional por um fluxo com cadastros reais, cálculo em tempo real, histórico, ficha técnica e snapshots financeiros.

## Stack

- Next.js 15 com App Router e Server Actions
- React 19 e TypeScript estrito
- Tailwind CSS e componentes no padrão shadcn/ui
- Prisma ORM com SQLite
- Zod para validação
- Docker e Docker Compose

## Funcionalidades

- Dashboard com volumes, médias financeiras e últimos orçamentos
- Novo orçamento com cálculo ao vivo de resina, energia, acabamento, frete, lucro e preço unitário
- Precificação por percentual de lucro ou preço final manual
- Histórico com busca por modelo/cliente e filtros por status/data
- Visualização, edição, duplicação, exclusão e alteração de status
- Ficha técnica completa e link externo do Google Drive
- Configurações globais editáveis
- CRUD de resinas, impressoras e presets de acabamento
- Snapshots de nomes, custos e potência em cada orçamento
- Tema dark responsivo inspirado em uma oficina técnica

## Rodando localmente

Requisitos: Node.js 20+ e npm.

```bash
cp .env.example .env
npm install
npm run db:deploy
npm run db:seed
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

No PowerShell, se preferir:

```powershell
Copy-Item .env.example .env
npm install
npm run db:deploy
npm run db:seed
npm run dev
```

O `.env.example` usa `DATABASE_URL="file:../data/dev.db"`. Caminhos SQLite são resolvidos a partir de `prisma/schema.prisma`, por isso o banco local fica em `data/dev.db`.

## Migrations e seed

Criar uma migration durante o desenvolvimento:

```bash
npm run db:migrate -- --name nome_da_migration
```

Aplicar migrations existentes sem gerar novas:

```bash
npm run db:deploy
```

Popular ou recompor os cadastros iniciais:

```bash
npm run db:seed
```

O seed é idempotente e cria as configurações gerais, uma resina padrão, uma impressora e cinco presets de acabamento.

## Docker

```bash
docker compose up --build -d
```

Acesse [http://localhost:3000](http://localhost:3000). Na inicialização, o container aplica as migrations e executa o seed idempotente antes de iniciar o Next.js.

O volume abaixo preserva o SQLite fora do container:

```yaml
volumes:
  - ./data:/app/data
```

Em produção, a conexão usada é `DATABASE_URL="file:/app/data/prod.db"`.

### Produção (VPS da Sola)

O Axios Calc roda em `https://axios.solasoftware.com.br`, na VPS da Sola (`srv1394604`), pasta `/opt/stacks/solasoftware/axios-calc`. O DNS é um registro `A` no Cloudflare com proxy ligado (nuvem laranja).

O `docker-compose.yml` entra na rede externa `proxy_net` do Traefik da VPS. Lá o entrypoint `websecure` já tem TLS com certresolver padrão e o redirecionamento HTTP→HTTPS é global, então o router só declara a regra de host. Detalhes da VPS em `_padroes/ambientes/SOLA.md`.

Primeira instalação:

```bash
cd /opt/stacks/solasoftware
sudo git clone https://github.com/sergioguimas/axios-calc.git
cd axios-calc
sudo cp .env.example .env    # DEPLOY_ENV=sola precisa estar no .env
sudo sh deploy.sh
```

Deploys seguintes:

```bash
cd /opt/stacks/solasoftware/axios-calc && sudo sh deploy.sh
```

O `deploy.sh` confere o hostname e o `DEPLOY_ENV`, faz `git pull --ff-only`, pede confirmação e sobe com `docker compose up -d --build`.

Num banco novo, o seed cria o usuário `admin` com a senha padrão, que está no repositório público. Troque logo depois do primeiro deploy, em **Minha conta** (`/conta`, clicando no nome no rodapé do menu). Cada usuário troca a própria senha ali, com no mínimo 8 caracteres, e as sessões dele em outros aparelhos são encerradas.

Se alguém esquecer a senha, o administrador redefine pelo terminal da VPS (troque `admin` pelo usuário):

```bash
cd /opt/stacks/solasoftware/axios-calc
sudo docker compose exec axios-calc node -e 'const b=require("bcryptjs");const {PrismaClient}=require("@prisma/client");const p=new PrismaClient();b.hash(process.argv[1],12).then(h=>p.user.update({where:{username:"admin"},data:{passwordHash:h}})).then(()=>{console.log("senha trocada");process.exit(0)})' 'NOVA_SENHA'
```

## Comandos úteis

```bash
npm run dev          # servidor de desenvolvimento
npm run build        # Prisma Client + build de produção
npm run start        # servidor de produção
npm run lint         # ESLint
npm run typecheck    # TypeScript sem emissão
npm run db:generate  # gera Prisma Client
npm run db:deploy    # aplica migrations
npm run db:seed      # executa seed
```

## Estrutura principal

```text
app/
  actions.ts                 Server Actions e regras de persistência
  configuracoes/             configurações e CRUDs
  orcamentos/                novo, histórico, detalhe e edição
components/
  ui/                        componentes base no padrão shadcn/ui
  quote-form.tsx             formulário e cálculo em tempo real
lib/
  calculations.ts            funções puras de cálculo e formatação
  validation.ts              schemas Zod
  prisma.ts                  singleton do Prisma Client
prisma/
  migrations/                versionamento do SQLite
  schema.prisma              modelo relacional
  seed.ts                    dados iniciais idempotentes
data/                        bancos SQLite persistentes
```

## Decisões técnicas

- Os cálculos ficam centralizados em `lib/calculations.ts` e são reutilizados no cliente e no servidor. O servidor sempre recalcula antes de salvar.
- Valores exibidos são arredondados para duas casas, enquanto custos intermediários preservam até seis casas quando necessário.
- Cada orçamento armazena snapshots da resina, impressora, potência e acabamento. Alterações nos cadastros não reescrevem o histórico.
- Cadastros vinculados a orçamentos não podem ser excluídos; podem ser inativados sem quebrar as fichas antigas.
- Não há autenticação, upload, cálculo de filamento nem mão de obra nesta primeira versão, conforme o escopo.

## SQLite em VPS

SQLite atende bem ao uso interno e de baixa concorrência. Em uma VPS, mantenha `/app/data` em volume persistente, faça backups regulares do arquivo `prod.db` e execute apenas uma instância da aplicação gravando nesse arquivo. Para múltiplas réplicas ou alto volume concorrente, a evolução natural é migrar o datasource Prisma para PostgreSQL.
