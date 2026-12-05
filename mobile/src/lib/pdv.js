// PDV (cupom): vendas das lojas, somadas às de rotas, igual ao web.
// Funções puras. Entradas:
//   pdv          -> resposta de GET /api/indicadores/pdv/?de&ate
//   porVendedor  -> resposta de GET /api/indicadores/pdv-por-vendedor/?de&ate&vendedores
//
// Regra do web (IndicativosDeVenda / IndicativosTabelaVendedor):
//   - visão "só eu": PDV da(s) UG(s) do próprio usuário;
//   - visão de equipe/empresa: soma de todas as UGs ("Soma da Área");
//   - tabela por vendedor: PDV das UGs de cada vendedor (pdv-por-vendedor).

const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

function somar(linhas, ug = null) {
  let valor = 0;
  let peso = 0;
  for (const r of Array.isArray(linhas) ? linhas : []) {
    const doUg = r?.UnidGestora ?? r?.unidGestora ?? r?.unid_gestora ?? null;
    if (ug !== null && String(doUg) !== String(ug)) continue;
    valor += num(r?.Valor ?? r?.ValorProdutos ?? r?.valor);
    peso += num(r?.Peso ?? r?.peso);
  }
  return { valor, peso };
}

export function montarPdv(pdv, porVendedor) {
  const ug = pdv?.unid_gestora_usuario != null ? String(pdv.unid_gestora_usuario) : null;
  const atual = pdv?.detalhado_por_unid_gestora || [];
  const anterior = pdv?.detalhado_aa_por_unid_gestora || [];

  const todas = somar(atual);
  const todasAA = somar(anterior);
  const minha = ug ? somar(atual, ug) : { valor: 0, peso: 0 };
  const minhaAA = ug ? somar(anterior, ug) : { valor: 0, peso: 0 };

  const porCod = {};
  for (const [cod, r] of Object.entries(porVendedor?.resultado || {})) {
    porCod[String(cod)] = { valor: num(r?.pdv?.valor), peso: num(r?.pdv?.peso) };
  }

  return {
    ug,
    // soma de todas as UGs (visão de equipe / empresa)
    total: { valor: todas.valor, peso: todas.peso, anoAnterior: todasAA.valor },
    // UG do usuário logado (visão "só eu")
    minha: { valor: minha.valor, peso: minha.peso, anoAnterior: minhaAA.valor },
    porVendedor: porCod,
  };
}

/** PDV de um vendedor na tabela; sem registro conta como zero. */
export function pdvDoVendedor(pdv, cod) {
  return pdv?.porVendedor?.[String(cod)] || { valor: 0, peso: 0 };
}
