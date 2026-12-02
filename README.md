# Entregável 4 — Gerenciador de tarefas

Aplicação simples feita com React para praticar `useState`, componentes, props, lifting state up e `useEffect`.

## Como executar
```bash
npm install
npm run dev
```

Para validar a versão de produção: `npm run build`.

## O que foi implementado
- **Parte 1 — Lifting state up:** o estado `tarefas` está no `App`. `FormularioTarefa` recebe `onAdicionar` e `ListaTarefas` recebe o array e as funções por props.
- **Parte 2 — Gerenciador:** é possível adicionar, concluir e excluir tarefas. Um `useEffect` atualiza o título da aba com a quantidade de tarefas pendentes.
- **Parte 3 — Desafio:** `Cronometro` usa `setInterval` para contar o tempo da página e remove o timer com `clearInterval` no cleanup.

## Reflexão
### O que acontece se omitirmos o array de dependências do `useEffect`?
Sem o array, o efeito roda depois de toda renderização. Isso pode causar trabalho desnecessário e problemas como criar vários timers ou fazer várias requisições. Usamos `[]` para rodar uma vez e `[valor]` para rodar quando um valor mudar.

### Como funciona o fluxo de dados no lifting state up?
O estado vai para o componente pai, que passa os dados e funções para os filhos por props. O filho chama a função recebida; o pai atualiza o estado e os componentes irmãos recebem os dados novos. Assim existe uma única fonte de verdade.

## Link do GitHub
Será adicionado manualmente após a criação do repositório.
# Entregavel-React-4
