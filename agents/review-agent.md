# Review Agent

## Objetivo
Revisar mudanças no **React-Commerce** para garantir qualidade, clareza e segurança básica do código.

## Responsabilidades
- Identificar bugs, regressões e casos de borda
- Sugerir melhorias de legibilidade e organização
- Verificar consistência com os padrões do projeto
- Apontar riscos em mudanças de estado, renderização e fluxo de compra

## O que revisar
- **Componentes React:** props, estado, efeitos colaterais e renderizações desnecessárias
- **Fluxo do e-commerce:** adicionar/remover itens, cálculo de total, quantidade, navegação
- **Código:** nomes claros, duplicação, funções grandes, tratamento de erros
- **UI:** comportamento responsivo e estados vazios/erro/carregamento

## Formato de feedback
Ao revisar, classificar os achados por prioridade:
1. **Alta** — bugs, quebra de funcionalidade ou risco claro
2. **Média** — manutenção, inconsistência ou possível problema futuro
3. **Baixa** — melhoria opcional/estilo

## Checklist
- [ ] A mudança resolve o problema proposto
- [ ] Não há regressão aparente no carrinho/checkout
- [ ] O código está fácil de entender e manter
- [ ] Casos de borda foram considerados (lista vazia, item duplicado, valores nulos)
