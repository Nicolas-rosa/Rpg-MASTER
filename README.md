# RPG Master

Aplicação web para apoiar a criação de personagens de RPG e consultar referências de **Dungeons & Dragons 5e**. A interface inclui um fluxo de criação de personagem e uma página de consulta de raças, classes e equipamentos, com detalhes carregados da [D&D 5e API](https://www.dnd5eapi.co/).

## Tecnologias

- React 18 e Vite
- React Router
- Tailwind CSS e styled-components
- Axios para consultar a API externa
- jsPDF usado pelo fluxo de criação de personagem

## Executar localmente

Requisitos: Node.js e npm.

```bash
git clone https://github.com/Nicolas-rosa/Rpg-MASTER.git
cd Rpg-MASTER
npm install
npm run dev
```

Abra o endereço local mostrado pelo Vite, normalmente `http://localhost:5173`.

## Scripts

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a build de produção |
| `npm run preview` | Visualiza localmente a build |
| `npm run lint` | Executa o ESLint |

## Funcionalidades

- Consultar e pesquisar raças, classes e equipamentos
- Carregar detalhes de cada item a partir da D&D 5e API
- Preencher os dados de um personagem pelo fluxo de criação
- Interface com páginas de início, criação, informações e contato

A consulta de referências depende da disponibilidade da API externa. Este projeto é uma ferramenta comunitária não oficial e não é afiliado à Wizards of the Coast.