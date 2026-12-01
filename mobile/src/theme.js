// Identidade da Comercial do Trigo: vermelho e dourado da logo sobre fundo claro.
// Papéis separados para não confundir marca com alerta:
//   marca  (vermelho da logo)  -> botões, aba ativa, links, carregamento
//   dado   (dourado do "CT")   -> barras neutras (participação, segmentos, pré-venda)
//   ok / atencao / ruim        -> só status de meta, sempre ao lado do número
// Status validados para daltonismo (OKLab ΔE ≥ 9,6 entre os três sobre branco).
export const cores = {
  fundo: '#F6F3EF',
  superficie: '#FFFFFF',
  tinta: '#1F1A17',
  suave: '#6B625B',
  linha: '#E3DCD3',
  borda: '#BFB5AA',
  trilho: '#EDE7E0',
  marca: '#C61E24',
  trigo: '#936C2A',
  dado: '#936C2A',
  ok: '#00856A',
  atencao: '#D9730D',
  ruim: '#B3261E',
};

export const numeros = { fontVariant: ['tabular-nums'] };
