# Ediverso — Aprender, criar e respeitar

Aplicação educativa para estudantes do 1º ao 5º ano do Ensino Fundamental. A plataforma combina diversidade cultural, respeito, inclusão e introdução à lógica de programação.

## Áreas da plataforma

### Estudante
- Jornada de aprendizagem com módulos progressivos.
- Lições com explicações e destaques.
- Questionários com alternativas, correção e feedback explicativo.
- Aprovação mínima de 75% para concluir um módulo e liberar o próximo.
- Atividades complementares e materiais multimídia publicados pelo professor.
- Estrelas, conquistas, progresso e tema claro/escuro.

### Professor
- Painel pedagógico com visão geral do conteúdo.
- Criação de módulos e publicação ou salvamento como rascunho.
- Organização por ano escolar (1º ao 5º ano) e eixo temático (Diversidade Cultural ou Lógica de Programação).
- Edição e reordenação de lições.
- Criação de perguntas, alternativas, gabarito e explicações; reordenação de perguntas.
- Atividades de lógica, reflexão, colaboração e criação.
- Inclusão de materiais de apoio por URL: vídeos, áudios, PDFs, imagens e links.
- Visão consolidada das atividades e indicadores locais de progresso.
- Área de orientações para mediação pedagógica.

## Tecnologias

- Angular 22 com componentes standalone e TypeScript.
- SCSS para identidade visual, responsividade e temas claro/escuro.
- Signals para estado reativo.
- LocalStorage para persistir progresso, tema e conteúdo pedagógico.
- Sem backend ou autenticação nesta versão de protótipo.

## Arquitetura

```
src/app/
├── core/
│   ├── facades/       # Orquestra os casos de uso e estado da tela
│   ├── services/      # Persistência local de progresso e conteúdo
│   └── state/         # Estado reativo com Signals
├── data/              # Conteúdo inicial dos módulos
├── models/            # Interfaces e tipos
├── app.ts             # Componente principal standalone
├── app.html
└── app.scss
```

Fluxo principal: **Component → Facade → Service / State**.

A Facade coordena as ações da interface; os Services encapsulam a persistência local; e o State mantém os dados reativos consumidos pelo componente.

## Executar localmente

Requisitos: Node.js compatível com Angular 22 e npm.

```bash
npm install
npm start
```

A aplicação estará disponível em http://localhost:4200.

Para gerar a versão de produção:

```bash
npm run build
```

## Limitações conhecidas do protótipo

- A troca entre área do estudante e área do professor é apenas uma navegação demonstrativa. Não há login, autenticação ou autorização real.
- Conteúdos e progresso ficam no LocalStorage do navegador e não são sincronizados entre dispositivos ou usuários.
- Os indicadores docentes representam somente o progresso salvo naquele navegador; não são relatórios de uma turma.
- O fórum moderado, as matrículas, as turmas e a fila real de mediação dependem de backend ou integração com o Moodle.
- Os materiais multimídia são cadastrados por URL; upload e hospedagem de arquivos ainda não estão implementados.
- Para uso real com crianças, é necessário implementar controle de acesso, proteção de dados, consentimento e gestão institucional conforme a LGPD.

## Referências pedagógicas do escopo

- Diversidade Cultural e Lógica de Programação como eixos de aprendizagem.
- Organização progressiva do 1º ao 5º ano.
- Atividades interativas, questionários, jogos e recursos multimídia.
- Acompanhamento docente, mediação de interações e gamificação.
- Acessibilidade digital, segurança e proteção dos dados de crianças.
