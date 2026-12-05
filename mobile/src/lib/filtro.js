// Filtro por supervisor (só gerente), igual ao Select de supervisão do web.
// Recebe o payload de /api/Indicadores/ e devolve outro payload com o mesmo formato,
// só com os vendedores das áreas escolhidas. Assim todas as telas e funções de
// lib/indicadores.js funcionam sem saber que existe filtro.

const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};
const div = (a, b) => (b ? a / b : 0);

/** Áreas de supervisão do gerente: [{ cod, rotulo, vendedores }] */
export function areasDeSupervisao(data) {
  const escopo = data?.escopo_rotas;
  if (!escopo?.e_gerente || !Array.isArray(escopo.areas_supervisao)) return [];
  return escopo.areas_supervisao.map((a) => ({
    cod: a.cod_area_supervisao,
    area: a.area_supervisao,
    supervisor: a.nome_supervisor,
    vendedores: (a.vendedores || []).map(Number),
  }));
}

const somar = (lista, chave) => lista.reduce((acc, it) => acc + num(it?.[chave]), 0);

function somaProjecoes(lista) {
  const acc = { fin: 0, finRotas: 0, vel: 0, velRotas: 0, peso: 0, mix: 0, pos: 0 };
  for (const l of lista) {
    const d = l?.projecoes_detalhadas || {};
    acc.fin += num(d.financeiro_total?.projecao_final);
    acc.vel += num(d.financeiro_total?.velocidade_diaria);
    acc.finRotas += num(d.financeiro_rotas?.projecao_final);
    acc.velRotas += num(d.financeiro_rotas?.velocidade_diaria);
    acc.peso += num(d.peso?.projecao_final);
    acc.mix += num(d.mix?.projecao_final);
    acc.pos += num(d.positivacao?.projecao_final);
  }
  return acc;
}

/**
 * @param data     payload completo do backend
 * @param escolhidas  códigos de área (cod_area_supervisao) selecionados; vazio = sem filtro
 * @param pdv      PDV montado por lib/pdv.js (ou null)
 * @returns { dados, pdv }  payload filtrado e PDV ajustado ao filtro
 */
export function filtrarPorSupervisores(data, escolhidas, pdv) {
  const sel = (escolhidas || []).map(String);
  const todas = data?.escopo_rotas?.areas_supervisao;
  if (!data || !sel.length || !data?.escopo_rotas?.e_gerente || !Array.isArray(todas)) {
    return { dados: data, pdv };
  }

  const areas = todas.filter((a) => sel.includes(String(a.cod_area_supervisao)));
  const cods = new Set();
  areas.forEach((a) => (a.vendedores || []).forEach((v) => cods.add(String(v))));

  const lista = (data?.vendas?.vendas_por_vendedor || []).filter((l) => cods.has(String(l.codcampo)));

  // Objetivos: soma das áreas escolhidas (o backend já calcula por área).
  const objArea = (chave, alternativa) =>
    areas.some((a) => a?.[chave] != null) ? somar(areas, chave) : alternativa;
  const objetivosDosVendedores = (data?.objetivos_vendedores || []).filter((o) => cods.has(String(o.vendedor_id)));
  const objetivo = {
    ...(data.objetivo || {}),
    financeiro: objArea('objetivo_financeiro_area', somar(objetivosDosVendedores, 'objetivo_financeiro')),
    objetivo_peso: objArea('objetivo_peso_area', somar(objetivosDosVendedores, 'objetivo_peso')),
    objetivo_mix: objArea('objetivo_mix_area', somar(objetivosDosVendedores, 'objetivo_mix')),
    objetivo_positivacao: objArea('objetivo_positivacao_area', somar(objetivosDosVendedores, 'objetivo_positivacao')),
  };

  const venda = somar(lista, 'ValorLiquido');
  const pesoReal = somar(lista, 'PesoTotal');
  const mixReal = somar(lista, 'Mix');
  const pos = lista.reduce((acc, l) => acc + num(l?.Positivacao_Realizado ?? l?.pos_rotas ?? l?.QtdClientes), 0);
  const cupons = somar(lista, 'pos_cupons_pdv');
  const preVenda = areas.some((a) => a?.pre_venda_area != null) ? somar(areas, 'pre_venda_area') : somar(lista, 'PreVenda_Valor');
  const ruptura = somar(lista, 'Ruptura_TotalValor');

  const aaAgregado = somar(lista, 'Ano_anterior_ValorLiquido');
  const aaMes = somar(lista, 'Ano_anterior_mes_ValorLiquido');
  const aaRotas = (data?.vendas?.venda_ano_anterior_rotas?.por_vendedor || [])
    .filter((i) => cods.has(String(i.CodVendedor)))
    .reduce((acc, i) => acc + num(i.Valor_liquido_total), 0);

  // O mix de PDV só é confiável para uma área (não dá para somar mix de áreas diferentes).
  const mixPdvArea = areas.length === 1 ? areas[0]?.mix_pdv_grupo : null;

  const proj = somaProjecoes(lista);
  const p = data.projecao_empresa || {};
  const alocado = venda + preVenda;

  const dados = {
    ...data,
    objetivo,
    objetivos_vendedores: objetivosDosVendedores,
    evolucao: { ...(data.evolucao || {}), valor_ano_anterior: aaRotas || aaAgregado },
    'pre-venda': {
      ...(data['pre-venda'] || {}),
      valor_prevenda: preVenda,
      valor_alocado: alocado,
      percentual_prevenda_alocado: div(alocado, objetivo.financeiro) * 100,
    },
    vendas: {
      ...(data.vendas || {}),
      vendas_por_vendedor: lista,
      ano_anterior_agregado: { ...(data.vendas?.ano_anterior_agregado || {}), ValorLiquido: aaAgregado },
      ano_anterior_agregado_mes: { ...(data.vendas?.ano_anterior_agregado_mes || {}), ValorLiquido: aaMes },
      venda_ano_anterior_rotas: { ...(data.vendas?.venda_ano_anterior_rotas || {}), valor_total: aaRotas },
    },
    realizado_financeiro: {
      ...(data.realizado_financeiro || {}),
      valor: venda,
      percentual_cobertura: div(venda, objetivo.financeiro) * 100,
    },
    realizado_peso: {
      ...(data.realizado_peso || {}),
      realizado: pesoReal,
      percentual: div(pesoReal, objetivo.objetivo_peso) * 100,
    },
    realizado_mix: {
      ...(data.realizado_mix || {}),
      realizado: mixReal,
      percentual: div(mixReal, objetivo.objetivo_mix) * 100,
      mix_pdv_grupo: mixPdvArea ? { mix_grupo: num(mixPdvArea.mix) } : null,
    },
    positivacao: {
      ...(data.positivacao || {}),
      realizado: pos,
      cupons_pdv: cupons,
      percentual: div(pos, objetivo.objetivo_positivacao) * 100,
    },
    ruptura: {
      ...(data.ruptura || {}),
      total_valor: ruptura,
      percentual_captado: div(ruptura, venda) * 100,
    },
    escopo_rotas: {
      ...data.escopo_rotas,
      vendedores_escopo: lista.map((l) => Number(l.codcampo)),
    },
    projecao_empresa: {
      ...p,
      financeiro: { ...(p.financeiro || {}), projecao_final: proj.fin, velocidade_diaria: proj.vel },
      financeiro_rotas: { ...(p.financeiro_rotas || {}), projecao_final: proj.finRotas, velocidade_diaria: proj.velRotas },
      peso: { ...(p.peso || {}), projecao_final: proj.peso },
      peso_rotas: { ...(p.peso_rotas || {}), projecao_final: proj.peso },
      mix: { ...(p.mix || {}), projecao: { ...(p.mix?.projecao || {}), projecao_final: proj.mix } },
      positivacao: { ...(p.positivacao || {}), projecao_final: proj.pos },
    },
  };

  // PDV: só o dos vendedores filtrados (zera se não tiverem). O ano anterior de PDV não é
  // separado por supervisor no backend; como no web, zera se não há PDV no filtro e, se há,
  // mantém o total da empresa.
  const valorPdv = somar(lista, 'venda_pdv');
  const pdvFiltrado = pdv
    ? {
        ...pdv,
        total: {
          valor: valorPdv,
          peso: somar(lista, 'peso_pdv'),
          anoAnterior: valorPdv > 0 ? num(pdv.total?.anoAnterior) : 0,
        },
      }
    : pdv;

  return { dados, pdv: pdvFiltrado };
}
