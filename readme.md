# API de Pilotos de Fórmula 1 (`f1-drivers-api-js`)

Projeto em JavaScript que consome a API **OpenF1 (Drivers)** para exibir informações e fotos dos pilotos de Fórmula 1.

## Funcionalidades

- Card principal em destaque com botões para navegar entre os pilotos (anterior e próximo)
- Grid completo exibindo todos os pilotos da sessão com foto, nome, equipe, número e país

## API utilizada

- **OpenF1 (Drivers):** `https://api.openf1.org/v1/drivers?session_key=9158`

## Estrutura do Projeto

- `src/assets/img`: imagens dos pilotos
- `src/css`: estilos da página
- `src/js`: lógica de requisição (`fetch`) e exibição
- `index.html`: página principal

## Como rodar o projeto

1. Abra a pasta do projeto no VS Code.
2. Inicie o `index.html` utilizando um servidor local (como a extensão Live Server).

## Aprendizados

- Requisições com `fetch()` e parâmetros de consulta (*query parameters*)
- Conversão de resposta com `res.json()`
- Uso de `.then((data) => ...)` e `.catch((error) => ...)`
- Manipulação de arrays e atualização dinâmica de elementos na tela