# Trilha — Aprender, criar e respeitar

Aplicação educativa para estudantes do Ensino Fundamental. A plataforma combina introdução à lógica de programação com diversidade, identidade, respeito e inclusão.

## Tecnologias

- Angular 22 com componentes standalone e TypeScript.
- SCSS para identidade visual, responsividade e temas claro/escuro.
- Signals para estado reativo.
- LocalStorage para persistir progresso, conquistas e preferência de tema.
- Sem backend ou cadastro de usuário.

## Funcionalidades

- 5 módulos progressivos, cada um com 3 etapas de conteúdo e 4 questões.
- Feedback imediato para respostas corretas e incorretas, com explicação.
- Nota mínima de 75% para concluir o módulo e desbloquear o próximo.
- Progresso, estrelas e conquistas salvos no navegador.
- Alternância entre tema claro e escuro, com preferência persistida.
- Interface responsiva e navegação acessível por teclado.

## Arquitetura

A organização segue o padrão utilizado no TaskManager:

\`\`\`
src/app/
├── core/
│   ├── facades/       # Orquestra os casos de uso e estado da tela
│   ├── services/      # Persistência local
│   └── state/         # Estado reativo com Signals
├── data/              # Conteúdo estático dos módulos
├── models/            # Interfaces e tipos
├── app.ts             # Componente principal standalone
├── app.html
└── app.scss
\`\`\`

Fluxo principal: **Component → Facade → Service / State**.

A Facade coordena as ações da interface; o Service encapsula o acesso ao LocalStorage; e o State mantém os dados reativos consumidos pelo componente.

## Executar localmente

Requisitos: Node.js compatível com Angular 22 e npm.

\`\`\`bash
npm install
npm start
\`\`\`

A aplicação estará disponível em http://localhost:4200.

Para gerar a versão de produção:

\`\`\`bash
npm run build
\`\`\`

## Privacidade

O projeto não coleta dados pessoais nem envia o progresso para servidores. As informações ficam no LocalStorage do navegador. Limpar os dados do site remove o progresso salvo.

## Observações pedagógicas

Os conteúdos abordam diversidade cultural e étnico-racial, contribuições dos povos indígenas e africanos, empatia, convivência, algoritmos, condições e criação de soluções inclusivas. O material pode ser ampliado e revisado com apoio pedagógico antes de uso em sala de aula.
