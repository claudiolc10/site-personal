# Plano: Adicionar comentários explicando o que cada parte do código faz

## Informações coletadas
- `index.html`: contém CSS grande dentro de `<style>`, estrutura do site em HTML, e um `<script>` com lógica de UI:
  - adiciona/retira classe `scrolled` no `header` ao rolar;
  - usa `IntersectionObserver` para adicionar a classe `ativo` em elementos com `.reveal` e `.lift`.
- `agendamento.html`: contém CSS grande dentro de `<style>`, um formulário `#agendamento-form` e um `<script>` que:
  - intercepta `submit` com `preventDefault()`;
  - mostra `#success-message` e reseta o form.

## Plan (por arquivo)

### 1) `index.html`
- Inserir comentários em blocos (CSS):
  - separar por seções (variáveis `:root`, layout base, header/efeitos, seções do hero, cartões, animações, responsividade).
- Inserir comentários no HTML:
  - explicar o papel de `header/nav`, `hero`, `stats`, `servicos`, `resultados`, `contato` e `footer`.
- Inserir comentários no `<script>`:
  - explicar cada etapa: seleção de elementos, criação do `IntersectionObserver`, callback e lógica de classes, e listener de scroll.

### 2) `agendamento.html`
- Inserir comentários em blocos (CSS):
  - separar por `:root`, base do body, layout (page/topbar/layout/cards), estilos do formulário e responsividade.
- Inserir comentários no HTML:
  - explicar `topbar`, `layout` (cartão de infos + cartão de formulário), e a função dos campos do form.
- Inserir comentários no `<script>`:
  - explicar a interceptação do submit, exibição de sucesso e reset.

## Arquivos dependentes a editar
- `c:/vscode/academia/index.html`
- `c:/vscode/academia/agendamento.html`

## Followup steps
- [ ] Abrir `index.html` e verificar se animações e scroll continuam funcionando.
- [ ] Abrir `agendamento.html` e verificar o submit: mensagem de sucesso aparece e o form reseta.
- [ ] Revisar para garantir que comentários não alterem strings/markup.

