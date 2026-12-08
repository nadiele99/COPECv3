Campo de formulário: `label` + `.input` + ajuda (`field__hint`) + erro (`field__error`).

- Input com 16px de texto (evita zoom no iPhone) e altura `control-height`.
- Rótulo sempre visível acima do campo; placeholder é só exemplo.
- Foco: borda `ring` + anel de 3px a 25% de opacidade.
- Erro: classe `.is-invalid` no `.field`; a mensagem diz como corrigir, em `destructive`.
- Ajuda curta embaixo de campos que geram dúvida (CPF, data, senha).

- Seleção: `.select` dentro de `.field` fica com a mesma altura e texto do `.input` (48px, 16px).
- Senha: `.input-group` com botão de texto "Mostrar/Ocultar" dentro do campo.
- Aceite: `.check` (caixa de 20px + texto, alvo inteiro clicável); erro com `.is-invalid` e `.check__error`.
- Grade: `.form-grid` em 2 colunas (`.field--full` ocupa a linha; `.field--sm` para campos curtos como CEP e estado); 1 coluna no celular.
