// Funções puras: recebem o payload de /api/Indicadores/ e devolvem o que a tela mostra.
// Não dependem de React, então podem ser compartilhadas com o frontend web.

const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

function indicador(chave, rotulo, unidade, realizado, objetivo, percentualBackend) {
  const r = num(realizado);
  const o = num(objetivo);
  const p =
    percentualBackend !== undefined && percentualBackend !== null
      ? num(percentualBackend)
      : o > 0
        ? (r / o) * 100
        : 0;
  return { chave, rotulo, unidade, realizado: r, objetivo: o, percentual: p, falta: Math.max(o - r, 0) };
}

export function linhaDoVendedor(data, codFuncionario) {
  const lista = data?.vendas?.vendas_por_vendedor || [];
  return lista.find((l) => String(l.codcampo) === String(codFuncionario)) || null;
}

/**
 * visao: 'individual' usa data.minha_visao; 'equipe' usa os totais do escopo
 * (área do supervisor ou empresa, conforme o backend decidiu).
 * Com `pdv` (lib/pdv.js) soma as vendas de PDV/cupom, como o web.
 */
export function extrairResumo(data, { visao, codFuncionario, pdv }) {
  const m = data?.minha_visao;
  const com = !!pdv;

  if (visao === 'individual' && m) {
    const linha = linhaDoVendedor(data, codFuncionario ?? m.cod_funcionario);
    const meu = pdv?.minha;
    const mixPdv = num(linha?.mix_pdv?.mix);
    const mix = com && mixPdv > 0 ? mixPdv : m.mix_realizado;
    // Com PDV os percentuais são recalculados (o backend manda só os de rotas).
    const pb = (v) => (com ? undefined : v);
    return {
      escopo: 'Seus números',
      comPdv: com,
      itens: [
        indicador('financeiro', 'Faturamento', 'moeda', num(m.realizado_financeiro) + num(meu?.valor), m.objetivo_financeiro, pb(m.percentual_cobertura)),
        indicador('peso', 'Peso', 'kg', num(m.realizado_peso) + num(meu?.peso), m.objetivo_peso, pb(m.percentual_peso)),
        indicador('mix', 'Mix de itens', 'qtd', mix, m.objetivo_mix, pb(m.percentual_mix)),
        indicador('positivacao', 'Positivação', 'qtd', num(m.realizado_positivacao) + (com ? num(linha?.pos_cupons_pdv) : 0), m.objetivo_positivacao, pb(m.percentual_positivacao)),
      ],
    };
  }

  const obj = data?.objetivo || {};
  const tot = pdv?.total;
  const mixPdvGrupo =
    num(data?.realizado_mix?.mix_pdv_grupo?.mix_grupo) || num(data?.projecao_empresa?.mix_pdv_empresa?.mix);
  const mix = com && mixPdvGrupo > 0 ? mixPdvGrupo : data?.realizado_mix?.realizado;
  const pb = (v) => (com ? undefined : v);
  return {
    escopo: data?.escopo_rotas?.e_gerente ? 'Empresa' : 'Sua equipe',
    comPdv: com,
    itens: [
      indicador('financeiro', 'Faturamento', 'moeda', num(data?.realizado_financeiro?.valor) + num(tot?.valor), obj.financeiro, pb(data?.realizado_financeiro?.percentual_cobertura)),
      indicador('peso', 'Peso', 'kg', num(data?.realizado_peso?.realizado) + num(tot?.peso), obj.objetivo_peso, pb(data?.realizado_peso?.percentual)),
      indicador('mix', 'Mix de itens', 'qtd', mix, obj.objetivo_mix, pb(data?.realizado_mix?.percentual)),
      indicador('positivacao', 'Positivação', 'qtd', num(data?.positivacao?.realizado) + (com ? num(data?.positivacao?.cupons_pdv) : 0), obj.objetivo_positivacao, pb(data?.positivacao?.percentual)),
    ],
  };
}

// Compara o atingimento com o ritmo esperado para a data.
export function statusDe(percentual, esperado) {
  if (percentual >= 100) return 'ok';
  if (esperado == null) return 'neutro';
  const alvo = esperado * 100;
  if (percentual >= alvo) return 'ok';
  if (percentual >= alvo * 0.9) return 'atencao';
  return 'ruim';
}

// ============================================================================
// Cards extras: evolução, alocação, projeção e ruptura
// Mesma regra de escopo do resumo: 'individual' usa a linha do vendedor logado
// em vendas_por_vendedor; 'equipe' usa os totais do escopo.
// ============================================================================

// O backend usa "or 1.0" para evitar divisão por zero; 1,00 significa "sem dado".
const valorReal = (v) => (num(v) > 1 ? num(v) : 0);

export function extrairEvolucao(data, { visao, codFuncionario, pdv }) {
  const individual = visao === 'individual' && data?.minha_visao;
  let atual;
  let anoAnterior;
  let anoAnteriorMes;

  if (individual) {
    const linha = linhaDoVendedor(data, codFuncionario);
    atual = num(data.minha_visao.realizado_financeiro);
    anoAnterior = valorReal(linha?.Ano_anterior_ValorLiquido);
    anoAnteriorMes = valorReal(linha?.Ano_anterior_mes_ValorLiquido);
  } else {
    const v = data?.vendas || {};
    atual = num(data?.realizado_financeiro?.valor);
    anoAnterior =
      valorReal(v.ano_anterior_agregado?.ValorLiquido) ||
      valorReal(v.venda_ano_anterior_rotas?.valor_total) ||
      valorReal(data?.evolucao?.valor_ano_anterior);
    anoAnteriorMes = valorReal(v.ano_anterior_agregado_mes?.ValorLiquido);
  }

  if (pdv) {
    const p = individual ? pdv.minha : pdv.total;
    atual += num(p?.valor);
    anoAnterior += num(p?.anoAnterior);
  }

  return {
    atual,
    anoAnterior,
    anoAnteriorMes,
    percentual: anoAnterior > 0 ? ((atual - anoAnterior) / anoAnterior) * 100 : null,
  };
}

export function extrairAlocacao(data, { visao, codFuncionario, pdv }) {
  const m = data?.minha_visao;
  if (visao === 'individual' && m) {
    const linha = linhaDoVendedor(data, codFuncionario);
    const faturado = num(m.realizado_financeiro) + num(pdv?.minha?.valor);
    const preVenda = num(linha?.PreVenda_Valor);
    const objetivo = num(m.objetivo_financeiro);
    const alocado = faturado + preVenda;
    return { faturado, preVenda, alocado, objetivo, cobertura: objetivo > 0 ? (alocado / objetivo) * 100 : 0 };
  }

  const pv = data?.['pre-venda'] || {};
  const faturado = num(data?.realizado_financeiro?.valor) + num(pdv?.total?.valor);
  const preVenda = num(pv.valor_prevenda);
  const objetivo = num(data?.objetivo?.financeiro);
  const alocado = pdv ? faturado + preVenda : num(pv.valor_alocado) || faturado + preVenda;
  const cobertura =
    !pdv && pv.percentual_prevenda_alocado != null
      ? num(pv.percentual_prevenda_alocado)
      : objetivo > 0
        ? (alocado / objetivo) * 100
        : 0;
  return { faturado, preVenda, alocado, objetivo, cobertura };
}

export function extrairRuptura(data, { visao, codFuncionario }) {
  if (visao === 'individual' && data?.minha_visao) {
    const linha = linhaDoVendedor(data, codFuncionario);
    const valor = num(linha?.Ruptura_TotalValor);
    const faturado = num(data.minha_visao.realizado_financeiro);
    return { valor, percentualDoFaturado: faturado > 0 ? (valor / faturado) * 100 : 0 };
  }
  return {
    valor: num(data?.ruptura?.total_valor),
    percentualDoFaturado: num(data?.ruptura?.percentual_captado),
  };
}

// Dias úteis do período (já com feriados), como o backend usou na projeção.
// A partir da refatoração vêm explícitos em projecao_empresa.dias_uteis
// (são os mesmos para todos os vendedores). Servidores antigos não mandam o
// campo; aí os dias são deduzidos da própria projeção:
// velocidade = realizado / decorridos; projeção = velocidade * totais.
function diasUteis(data, p, realizado) {
  const d = data?.projecao_empresa?.dias_uteis;
  const totais = num(d?.totais);
  const decorridos = num(d?.decorridos);
  if (totais > 0 && decorridos > 0 && decorridos <= totais) {
    return { totais, decorridos, restantes: Math.max(totais - decorridos, 0) };
  }
  return diasDaProjecao(p, realizado);
}

function diasDaProjecao(p, realizado) {
  const v = num(p?.velocidade_diaria);
  const final = num(p?.projecao_final);
  if (v <= 0 || final <= 0) return null;
  const totais = Math.round(final / v);
  const decorridos = Math.round(num(realizado) / v);
  if (!totais || !decorridos || decorridos > totais) return null;
  return { totais, decorridos, restantes: totais - decorridos };
}

function pctProjetado(p, objetivo) {
  const o = num(objetivo);
  if (o > 0 && p?.projecao_final != null) return (num(p.projecao_final) / o) * 100;
  return p?.atingimento_projetado != null ? num(p.atingimento_projetado) : null;
}

/**
 * Projeção de fechamento do período (só faz sentido no mês corrente).
 * Sem PDV usa a projeção de ROTAS; com PDV usa a projeção do total (rotas + PDV),
 * como o web.
 */
export function extrairProjecao(data, { visao, codFuncionario, pdv }) {
  const m = data?.minha_visao;

  if (visao === 'individual' && m) {
    const linha = linhaDoVendedor(data, codFuncionario ?? m.cod_funcionario);
    return projecaoDaLinha(
      data,
      linha,
      { fin: m.objetivo_financeiro, peso: m.objetivo_peso, mix: m.objetivo_mix, pos: m.objetivo_positivacao },
      m.realizado_financeiro,
      { pdv: !!pdv }
    );
  }

  const p = data?.projecao_empresa;
  if (!p) return null;
  const o = data?.objetivo || {};
  const objetivos = { fin: o.financeiro, peso: o.objetivo_peso, mix: o.objetivo_mix, pos: o.objetivo_positivacao };

  let fin = p.financeiro_rotas;
  let realizado = num(data?.realizado_financeiro?.valor);

  if (pdv) {
    // Igual ao web: com PDV a projeção da área é a soma das projeções (rotas + PDV) de cada
    // vendedor contra a meta real de cada um, em vez de dividir o total pela meta de rotas.
    realizado += num(pdv.total?.valor);
    let somaProj = 0;
    let somaVel = 0;
    let somaMeta = 0;
    for (const l of data?.vendas?.vendas_por_vendedor || []) {
      const t = l?.projecoes_detalhadas?.financeiro_total;
      if (!t) continue;
      const proj = num(t.projecao_final);
      const ating = num(t.atingimento_projetado);
      somaProj += proj;
      somaVel += num(t.velocidade_diaria);
      if (ating > 0) somaMeta += (proj / ating) * 100;
    }
    if (somaProj > 0) {
      fin = { projecao_final: somaProj, velocidade_diaria: somaVel };
      if (somaMeta > 0) objetivos.fin = somaMeta;
    } else {
      fin = p.financeiro || fin;
    }
  }

  return montarProjecao(data, {
    fin,
    realizado,
    objetivos,
    pPeso: pdv ? p.peso : p.peso_rotas || p.peso,
    pMix: p.mix?.projecao || p.mix,
    pPos: p.positivacao,
  });
}

/** Projeção de um vendedor a partir da linha dele em vendas_por_vendedor. */
export function projecaoDaLinha(data, linha, objetivos, realizadoPadrao, { pdv = false } = {}) {
  const d = linha?.projecoes_detalhadas;
  if (!d) return null;
  const realizadoRotas = num(linha?.venda_rotas ?? linha?.ValorLiquido ?? realizadoPadrao);
  return montarProjecao(data, {
    fin: pdv ? d.financeiro_total : d.financeiro_rotas,
    realizado: pdv ? realizadoRotas + num(linha?.venda_pdv) : realizadoRotas,
    objetivos,
    pPeso: d.peso,
    pMix: d.mix,
    pPos: d.positivacao,
  });
}

function montarProjecao(data, { fin, realizado, objetivos, pPeso, pMix, pPos }) {
  if (!fin) return null;

  const objetivo = num(objetivos.fin);
  const valorFinal = num(fin.projecao_final);
  const dias = diasUteis(data, fin, realizado);
  const falta = Math.max(objetivo - realizado, 0);

  return {
    valorFinal,
    objetivo,
    percentualFinal: objetivo > 0 ? (valorFinal / objetivo) * 100 : null,
    ritmoDia: num(fin.velocidade_diaria),
    necessarioDia: dias ? (dias.restantes > 0 ? falta / dias.restantes : falta) : null,
    dias,
    outros: [
      { chave: 'peso', rotulo: 'Peso', percentual: pctProjetado(pPeso, objetivos.peso) },
      { chave: 'mix', rotulo: 'Mix', percentual: pctProjetado(pMix, objetivos.mix) },
      { chave: 'positivacao', rotulo: 'Positivação', percentual: pctProjetado(pPos, objetivos.pos) },
    ].filter((x) => x.percentual != null),
  };
}

/**
 * Fração do período que já deveria ter sido cumprida (0 a 1), para a marca dourada.
 * No mês corrente usa os dias úteis do backend (com feriados); senão, dias corridos.
 */
export function esperadoDoPeriodo(data, periodo) {
  if (periodo?.chave === 'mes_atual') {
    const p = data?.projecao_empresa;
    const dias = diasUteis(data, p?.financeiro_rotas, data?.realizado_financeiro?.valor);
    if (dias?.totais) return dias.decorridos / dias.totais;
  }
  return periodo?.esperado ?? null;
}
