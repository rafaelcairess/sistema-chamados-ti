<div align="center">

# Sistema de Chamados de TI

Aplicação web para registrar e acompanhar solicitações de suporte técnico.

<p>
  <img alt="Status" src="https://img.shields.io/badge/status-pronto%20para%20entrega-16a34a?style=for-the-badge">
  <img alt="Projeto Integrador" src="https://img.shields.io/badge/projeto-integrador-0B5CAD?style=for-the-badge">
  <img alt="Etapa 2" src="https://img.shields.io/badge/etapa%202-concluida-16a34a?style=for-the-badge">
</p>

Projeto Integrador de **Boas Práticas de Desenvolvimento de Software**  
Análise e Desenvolvimento de Sistemas — Senac

<p>
  <a href="https://rafaelcairess.github.io/sistema-chamados-ti/"><strong>🌐 Acessar aplicação publicada</strong></a>
</p>

</div>

## Sobre

O projeto surgiu da necessidade de organizar solicitações de suporte de TI que muitas vezes são feitas por mensagens, ligações ou diretamente para a equipe responsável.

A proposta é reunir essas solicitações em uma aplicação web onde seja possível cadastrar e acompanhar chamados, visualizar sua prioridade e atualizar o andamento do atendimento.

A primeira etapa do Projeto Integrador foi dedicada ao planejamento. Nesta segunda etapa, o grupo concluiu a implementação da aplicação.

## Funcionalidades

A primeira versão inclui:

- cadastro de chamados;
- listagem e consulta;
- edição e exclusão;
- prioridade baixa, média ou alta;
- status aberto, em atendimento ou resolvido;
- pesquisa e filtros;
- registro de prazo para atendimento.

O fluxo principal é:

```text
Novo chamado
    ↓
Armazenamento
    ↓
Consulta
    ↓
Atendimento
    ↓
Resolvido
```

## Tecnologias

| Tecnologia | Uso |
| --- | --- |
| HTML5 | Estrutura das páginas |
| CSS3 | Interface |
| JavaScript | Funcionalidades e regras da aplicação |
| LocalStorage | Armazenamento dos chamados no navegador |
| Git e GitHub | Versionamento e colaboração |

Nesta versão não será utilizado backend. Os registros serão armazenados no `localStorage` do navegador.

Por isso, os dados ficam associados ao navegador e ao endereço em que a aplicação está sendo executada e não são compartilhados automaticamente entre diferentes usuários ou dispositivos.

## Como executar

O projeto não exige instalação de dependências.

Clone o repositório:

```bash
git clone https://github.com/rafaelcairess/sistema-chamados-ti.git
```

Entre na pasta:

```bash
cd sistema-chamados-ti
```

Depois, abra o arquivo `index.html` no navegador.

Durante o desenvolvimento também pode ser utilizado um servidor local, como o Live Server do Visual Studio Code.

A versão publicada para testes está disponível no GitHub Pages:

https://rafaelcairess.github.io/sistema-chamados-ti/

Para executar os testes automatizados, instale as dependências de desenvolvimento e rode:

```bash
npm install
npm test
```

A aplicação continua podendo ser usada sem instalação; as dependências são necessárias somente para os testes.

## Estrutura

A estrutura poderá mudar conforme o desenvolvimento avançar.

```text
sistema-chamados-ti/
├── index.html
├── package.json
├── playwright.config.js
├── css/
│   └── style.css
├── js/
│   ├── acoes.js
│   ├── app.js
│   ├── filtros.js
│   ├── listagem.js
│   ├── storage.js
│   └── validation.js
├── tests/
│   ├── capturas.spec.js
│   └── sistema.spec.js
├── assets/
│   ├── tela-chamados.png
│   └── tela-novo-chamado-mobile.png
├── docs/
│   └── documentacao-herica.pdf
└── README.md
```

## Equipe

| Integrante | GitHub | Responsabilidade |
| --- | --- | --- |
| Antonio Agricola Dorneles | A definir | A definir |
| Sheila Cristina Zanin | [@sheilazanin-png](https://github.com/sheilazanin-png) | Listagem dos chamados |
| Igor Fagundes Batista | [@IgorFagundesBatista](https://github.com/IgorFagundesBatista) | Testes e validações |
| Herica Franklin Ramalho | A definir | Documentação |
| Vitor Hugo Benatti Pedrassolli | A definir | A definir |
| Mateus Malezan Tasquetto | [@mateustasquetto](https://github.com/mateustasquetto) | Cadastro de chamados |
| Rafael Pereira Caires Pires | [@rafaelcairess](https://github.com/rafaelcairess) | HTML, CSS e GitHub |
| João Vitor Oliveira Goncalves | [@euJonh](https://github.com/euJonh) | Status, prioridade e filtros |

As responsabilidades e os perfis do GitHub serão atualizados conforme os demais integrantes enviarem suas informações.

## Contribuições do grupo

- **Igor Fagundes Batista:** compartilhou uma referência real de atendimento de TI e sugeriu a inclusão de prazo para as solicitações.
- **Herica Franklin Ramalho:** elaborou a documentação final do projeto.
- **Mateus Malezan Tasquetto:** desenvolveu o cadastro e o armazenamento dos chamados.
- **Sheila Cristina Zanin:** desenvolveu a listagem dos chamados.
- **João Vitor Oliveira Goncalves:** desenvolveu a pesquisa e os filtros por status e prioridade.
- **Rafael Pereira Caires Pires:** desenvolveu o HTML e o CSS, organizou o GitHub e realizou a integração final.

## Divisão da Etapa 2

A implementação foi dividida em áreas para facilitar o desenvolvimento em grupo.

| Área | Responsável |
| --- | --- |
| HTML e CSS | Rafael Pereira Caires Pires |
| Cadastro | Mateus Malezan Tasquetto |
| Listagem | Sheila Cristina Zanin |
| Edição e exclusão | A definir |
| Status, prioridade e filtros | João Vitor Oliveira Goncalves |
| Testes e validações | Igor Fagundes Batista |
| Documentação | Herica Franklin Ramalho |
| Organização do GitHub | Rafael Pereira Caires Pires |

A divisão poderá ser ajustada conforme o desenvolvimento e a disponibilidade dos integrantes.

As funcionalidades que permaneceram pendentes foram concluídas durante a integração final para viabilizar a entrega.

## Integração entre as partes

- O cadastro utiliza `#form-chamado` e salva os registros por meio de `js/app.js` e `js/storage.js`.
- A listagem utiliza `#lista-chamados` e `#modelo-linha-chamado` por meio de `js/listagem.js`.
- Os filtros utilizam `#busca-chamados`, `#filtro-status` e `#filtro-prioridade` por meio de `js/filtros.js`.
- Os chamados ficam salvos no `localStorage` na chave `"chamados"`, como uma lista. Os filtros (`js/filtros.js`) disparam o evento `chamados:filtrados` no `document`, com a lista filtrada em `evento.detail.chamados`, e oferecem os rótulos `ROTULOS_STATUS` e `ROTULOS_PRIORIDADE` para os badges.
- A edição utiliza `data-action="editar"`, `#cancelar-edicao` e o formulário de cadastro.
- A exclusão utiliza `data-action="excluir"` e `#confirmacao-exclusao` por meio de `js/acoes.js`.
- As validações utilizam os campos com `required`, as mensagens `.form-field__error` e `js/validation.js`.

## Andamento

### Etapa 1

- [x] Definição do tema
- [x] Definição do problema
- [x] Objetivo do sistema
- [x] Levantamento das funcionalidades
- [x] Escolha das tecnologias
- [x] Planejamento da implementação
- [x] Primeira entrega

### Etapa 2

- [x] Estrutura HTML
- [x] Interface CSS
- [x] Cadastro de chamados
- [x] Armazenamento com LocalStorage
- [x] Listagem dos chamados
- [x] Edição e exclusão
- [x] Status, prioridade e filtros
- [x] Validações
- [x] Testes
- [x] Captura das telas
- [x] Documentação final
- [x] Revisão do projeto
- [ ] Segunda entrega

## Testes

Os principais fluxos foram verificados com testes automatizados no navegador.

| Teste | Resultado esperado | Resultado |
| --- | --- | --- |
| Cadastro de chamado | O chamado deve ser salvo e exibido | Aprovado |
| Campos obrigatórios vazios | O cadastro deve ser bloqueado | Aprovado |
| Listagem | Os chamados salvos devem ser exibidos | Aprovado |
| Edição | As alterações devem permanecer salvas | Aprovado |
| Exclusão | O chamado deve ser removido | Aprovado |
| Alteração de prioridade | A nova prioridade deve permanecer salva | Aprovado |
| Alteração de status | O novo status deve permanecer salvo | Aprovado |
| Pesquisa e filtros | Apenas os chamados correspondentes devem ser exibidos | Aprovado |

Os sete testes automatizados estão em [`tests`](tests/) e foram executados com sucesso.

## Capturas de tela

### Lista de chamados

![Lista de chamados](assets/tela-chamados.png)

### Formulário em tela pequena

![Formulário de novo chamado](assets/tela-novo-chamado-mobile.png)

## Documentação

Os materiais de planejamento e desenvolvimento ficam na pasta [`docs`](docs/).

- [Etapa 1](docs/etapa-1.md)
- [Requisitos](docs/requisitos.md)
- [Planejamento](docs/planejamento.md)
- [Decisões do projeto](docs/decisoes.md)
- [Documentação final - Herica Franklin Ramalho](docs/documentacao-herica.pdf)
