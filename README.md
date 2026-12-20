# Sistema Interno de Gestão — Ótica Foto Grajaú

## Apresentação do projeto

O **Sistema Interno de Gestão da Ótica Foto Grajaú** é um painel administrativo web, de uso exclusivo dos funcionários da empresa, criado para centralizar e organizar as rotinas operacionais do dia a dia.

O sistema foi concebido para facilitar o gerenciamento de clientes, receitas oftalmológicas, pedidos de óculos, estoque, documentos internos e comunicados administrativos em um único ambiente.

> **Importante:** este projeto **não** é um e-commerce, site institucional ou página de apresentação da empresa. Trata-se de um sistema interno, privado e voltado à operação administrativa.

### Objetivos

- Centralizar as informações operacionais da ótica em um único painel.
- Agilizar consultas e cadastros realizados durante o expediente.
- Preservar histórico de clientes, receitas e pedidos.
- Melhorar o controle de estoque e a comunicação interna da equipe.
- Oferecer uma interface clara, profissional e fácil de usar.

## Status do projeto

| Item | Situação |
|---|---|
| **Fase atual** | Em desenvolvimento (protótipo em fase inicial) |
| **Tipo de entrega** | Protótipo visual de sistema administrativo web |
| **Plataforma-alvo** | Web (desktop como prioridade, com adaptação para tablet e mobile) |
| **Idioma da interface** | Português (Brasil) |
| **Backend/Banco de dados** | Não integrado neste momento (dados simulados previstos para o protótipo) |

### Situação atual do repositório

- Estrutura base da aplicação front-end criada em `app/` (React + Create React App).
- Dependências principais configuradas (React, React Router DOM, Sass).
- Rotas e telas do sistema ainda não implementadas (estrutura inicial/scaffold).
- Próxima etapa: construção das telas e navegação conforme o escopo funcional definido.

## Escopo funcional previsto

O protótipo contempla os seguintes módulos:

### 1. Dashboard
- Visão geral com indicadores: total de clientes, produtos em estoque, produtos com estoque baixo e pedidos em andamento.
- Avisos administrativos com nível de prioridade (comum, importante, urgente).
- Lista de atividades recentes.
- Produtos em alerta de estoque.
- Aniversariantes do dia/semana.

### 2. Clientes
- Listagem com pesquisa (nome, telefone ou CPF) e filtros.
- Cadastro organizado em seções (dados pessoais e informações adicionais).
- Perfil individual do cliente com abas: dados pessoais, histórico de receitas, histórico de óculos e observações.
- Ações de visualizar, editar e excluir.

### 3. Receitas e Graus
- Cadastro de múltiplas receitas por cliente, preservando histórico.
- Campos para Olho Direito (OD) e Olho Esquerdo (OE): ESF, CIL, Eixo, ADD, Prisma e Base do prisma (quando aplicável).
- Informações complementares: DNP/DP, altura de montagem, data, profissional responsável e observações.
- Apresentação em formato de ficha técnica oftalmológica.

### 4. Óculos e Pedidos
- Registro de pedidos vinculados ao cliente e à receita utilizada.
- Dados do pedido (datas e status), da armação e das lentes.
- Status previstos: aguardando produção, em produção, aguardando retirada, entregue e cancelado.
- Visualização detalhada do pedido e histórico de óculos por cliente.

### 5. Estoque
- Controle de produtos por categoria (armações, lentes, acessórios, limpeza, papelaria, escritório, outros).
- Cadastro com código/SKU, marca, descrição, quantidades, preços e última movimentação.
- Entrada e saída de mercadorias com histórico de movimentações.
- Indicadores visuais para itens com estoque baixo ou indisponível.

### 6. Documentos
- Biblioteca interna para arquivos de consulta (tabelas, catálogos, PDFs, manuais, documentos administrativos).
- Upload, download, visualização de PDFs, pesquisa e filtros por categoria.
- Metadados: nome, descrição, categoria, data de envio, responsável e formato.

### 7. Anotações Administrativas
- Quadro de anotações internas (criar, editar, excluir, fixar e pesquisar).
- Campos: título, conteúdo, data de criação, última atualização, autor e prioridade.
- Acesso restrito conforme perfil do usuário.

### 8. Relatórios
- Relatórios visuais e tabelas (clientes por período, estoque, movimentações, pedidos por situação).
- Gráficos simples e filtros por período quando aplicável.

### 9. Usuários e Permissões
- **Administrador:** acesso completo, gestão de usuários, anotações administrativas, documentos, clientes, pedidos e estoque.
- **Funcionário:** consulta/cadastro de clientes, registro/consulta de pedidos, consulta/movimentação de estoque (conforme permissão) e acesso a documentos.
- Controle de acesso a dados sensíveis (graus, documentos e dados pessoais), com atenção a boas práticas de segurança e privacidade (LGPD).

## Identidade visual (diretrizes)

- **Amarelo:** cor principal da identidade.
- **Vermelho:** cor secundária/de destaque.
- **Branco e cinza-claro:** bases de fundo e superfícies.
- **Cinza-escuro:** textos e contraste.
- Uso moderado de amarelo e vermelho para preservar legibilidade.
- Layout administrativo moderno, com menu lateral fixo, cabeçalho superior, cards, tabelas com filtros/pesquisa e formulários em seções.
- A logo oficial da Ótica Foto Grajaú deve ser utilizada como referência de identidade do sistema.

## Tecnologias

- **React** 19
- **React Router DOM** 7 (navegação)
- **Sass/SCSS** (estilização)
- **Create React App** (`react-scripts`) para desenvolvimento e build
- **Testing Library** (base para testes)

## Estrutura do repositório

```text
CommerceProject/
├── app/                  # Aplicação web (front-end)
│   ├── public/           # Arquivos públicos estáticos
│   ├── src/              # Código-fonte da aplicação
│   │   ├── index.js      # Ponto de entrada (rotas)
│   │   └── index.scss    # Estilos globais
│   ├── package.json      # Dependências e scripts
│   └── package-lock.json
├── agents/               # Materiais auxiliares de agentes/prompts
├── .github/              # Templates de issue/PR
└── README.md             # Documentação do projeto
```

## Como executar o projeto

### Pré-requisitos

- **Node.js** (recomendado: versão LTS)
- **npm** (instalado junto com o Node.js)

### Instalação

```bash
cd app
npm install
```

### Ambiente de desenvolvimento

```bash
cd app
npm start
```

A aplicação será iniciada em modo de desenvolvimento (por padrão em `http://localhost:3000`).

### Build de produção

```bash
cd app
npm run build
```

O comando gera a versão otimizada de produção na pasta `app/build/`, pronta para ser publicada em um servidor web ou serviço de hospedagem de arquivos estáticos.

### Informações de produção

- **Artefato de deploy:** conteúdo da pasta `app/build/` (arquivos estáticos: HTML, CSS, JS e assets).
- **Tipo de hospedagem:** compatível com hospedagem estática (ex.: Nginx, Apache, IIS, Vercel, Netlify ou similar).
- **Configuração de SPA:** por utilizar rotas no front-end, o servidor deve redirecionar rotas desconhecidas para `index.html` (fallback de single-page application).
- **Variáveis de ambiente:** nenhuma variável de ambiente de produção foi definida até o momento.
- **Processo recomendado de publicação:**
  1. Executar `npm install` em `app/`.
  2. Executar `npm run build`.
  3. Publicar o conteúdo de `app/build/` no ambiente de hospedagem.
  4. Garantir o fallback de rotas para `index.html`.

### Testes

```bash
cd app
npm test
```

## Segurança e privacidade

Por se tratar de um sistema com dados pessoais e informações sensíveis (como graus oftalmológicos e documentos internos), o projeto deve seguir boas práticas de segurança e privacidade, incluindo conformidade com a **LGPD (Lei Geral de Proteção de Dados)**:

- Controle de acesso por perfil de usuário.
- Exibição restrita de informações sensíveis.
- Cuidados no armazenamento, tráfego e compartilhamento de dados.
- Registro e rastreabilidade de ações relevantes (quando houver backend/auditoria).

## Observações

- O escopo descrito neste README representa a visão planejada do protótipo.
- Dados apresentados nas futuras telas devem ser fictícios, apenas para demonstração.
- O foco do projeto é usabilidade, organização e clareza para o uso diário pelos funcionários da Ótica Foto Grajaú.
