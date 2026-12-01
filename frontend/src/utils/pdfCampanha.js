// PDF da campanha: cabeçalho com logo, resumo da equipe e objetivo x realizado por vendedor.
// Usado pela tela de gestão e pelo modal do card do dashboard.
//   camp:     { nome, nome_fabricante, tipo, tipo_display, data_inicio, data_fim, unidades[], itens[] }
//   progresso:{ medidas_ativas[], detalhado_por_vendedor[], totais_equipe }
//   opcoes:   { escopo } texto opcional ("Sua supervisão", "Toda a equipe"...) impresso no cabeçalho
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { fmtNum, fmtMoeda, fmtDataBR } from './formatters.js';
import { carregarLogo, desenharLogo, desenharRodape } from './pdfBase.js';

const MEDIDAS = [
  { key: 'peso',       label: 'Peso',       unidade: 'kg', fmt: (v) => `${fmtNum(v)} kg` },
  { key: 'financeiro', label: 'Financeiro', unidade: 'R$', fmt: fmtMoeda },
  { key: 'quantidade', label: 'Quantidade', unidade: 'un', fmt: (v) => `${fmtNum(v)} un` },
];

const COR_PCT_PDF = (p) => (p >= 100 ? [22, 163, 74] : p >= 50 ? [217, 119, 6] : [220, 38, 38]);

export const gerarPdfCampanha = async (camp, progresso, { escopo } = {}) => {
  const logo = await carregarLogo();
  const medidas = MEDIDAS.filter((m) => progresso?.medidas_ativas?.includes(m.key));
  const linhas = progresso?.detalhado_por_vendedor || [];
  const totais = progresso?.totais_equipe || {};

  // 3 medidas => 10 colunas: paisagem. Até 2 medidas cabe em retrato.
  const doc = new jsPDF({ orientation: medidas.length >= 3 ? 'landscape' : 'portrait' });
  const largura = doc.internal.pageSize.getWidth();

  const wLogo = desenharLogo(doc, logo, { x: 14, y: 8, altura: 14 });
  const xTexto = wLogo ? 14 + wLogo + 6 : 14;
  doc.setTextColor(30);
  doc.setFontSize(15);
  doc.text(`Campanha — ${camp.nome}`, xTexto, 15);
  doc.setFontSize(9);
  doc.setTextColor(100);
  doc.text(`${camp.nome_fabricante || ''} | ${camp.tipo_display || ''}`, xTexto, 21);

  const ugs = (camp.unidades || []).length
    ? camp.unidades.map((u) => `${u.unid_gestora} - ${u.nome_unidade || ''}`.trim()).join(', ')
    : 'todas as UGs';
  const escopoItens = (camp.itens || []).map((i) => i.nome_referencia || i.cod_referencia).join(', ') || '—';
  const info = [
    `Período: ${fmtDataBR(camp.data_inicio)} a ${fmtDataBR(camp.data_fim)}`,
    `Unidade(s) gestora(s): ${ugs}`,
    `${camp.tipo === 'GRUPO' ? 'Grupos' : 'Materiais'}: ${escopoItens}`,
  ];
  if (escopo) info.push(`Visão: ${escopo}`);
  let y = 30;
  doc.setFontSize(9);
  info.forEach((t) => {
    const partes = doc.splitTextToSize(t, largura - 28);
    doc.text(partes, 14, y);
    y += partes.length * 4.5;
  });
  y += 2;

  if (medidas.length === 0 || linhas.length === 0) {
    doc.setTextColor(120);
    doc.text('Nenhum objetivo cadastrado nesta campanha.', 14, y + 4);
    desenharRodape(doc);
    doc.save(`campanha_${camp.nome.replace(/\s+/g, '_')}.pdf`);
    return;
  }

  // Resumo da equipe (uma linha por medida)
  autoTable(doc, {
    head: [['Total da equipe', 'Realizado', 'Objetivo', '%']],
    body: medidas.map((m) => {
      const t = totais[m.key] || {};
      return [m.label, m.fmt(t.realizado), m.fmt(t.objetivo), t.percentual != null ? `${t.percentual}%` : '—'];
    }),
    startY: y,
    styles: { fontSize: 9, cellPadding: 2 },
    headStyles: { fillColor: [22, 163, 74] },
    alternateRowStyles: { fillColor: [240, 253, 244] },
    columnStyles: { 1: { halign: 'right' }, 2: { halign: 'right' }, 3: { halign: 'right', fontStyle: 'bold' } },
    didParseCell: (d) => {
      if (d.section === 'head' && d.column.index > 0) d.cell.styles.halign = 'right';
      if (d.section === 'body' && d.column.index === 3) {
        const t = totais[medidas[d.row.index].key] || {};
        if (t.percentual != null) d.cell.styles.textColor = COR_PCT_PDF(t.percentual);
      }
    },
  });

  // Detalhe por vendedor: para cada medida ativa, Realizado | Objetivo | %
  const cabecalho1 = [{ content: 'Vendedor', rowSpan: 2, styles: { valign: 'middle' } }];
  const cabecalho2 = [];
  medidas.forEach((m) => {
    cabecalho1.push({ content: `${m.label} (${m.unidade})`, colSpan: 3, styles: { halign: 'center' } });
    cabecalho2.push('Realizado', 'Objetivo', '%');
  });
  const corpo = linhas.map((l) => [
    l.nome_vendedor || `Vendedor ${l.cod_vendedor}`,
    ...medidas.flatMap((m) => {
      const d = l[m.key];
      if (!d || !d.objetivo) return ['—', '—', '—'];
      return [fmtNum(d.realizado), fmtNum(d.objetivo), d.percentual != null ? `${d.percentual}%` : '—'];
    }),
  ]);
  const colunasEstilo = {};
  medidas.forEach((_, i) => {
    colunasEstilo[1 + i * 3] = { halign: 'right' };
    colunasEstilo[2 + i * 3] = { halign: 'right' };
    colunasEstilo[3 + i * 3] = { halign: 'right', fontStyle: 'bold' };
  });

  autoTable(doc, {
    head: [cabecalho1, cabecalho2],
    body: corpo,
    startY: doc.lastAutoTable.finalY + 8,
    margin: { bottom: 16 },
    styles: { fontSize: 8, cellPadding: 2 },
    headStyles: { fillColor: [124, 58, 237] },
    alternateRowStyles: { fillColor: [250, 245, 255] },
    columnStyles: colunasEstilo,
    didParseCell: (d) => {
      // sub-cabeçalho (2ª linha) alinhado aos números; o grupo da medida fica centralizado
      if (d.section === 'head' && d.row.index === 1) d.cell.styles.halign = 'right';
      if (d.section !== 'body' || d.column.index === 0) return;
      if ((d.column.index - 3) % 3 !== 0) return; // só a coluna de %
      const m = medidas[(d.column.index - 3) / 3];
      const dados = linhas[d.row.index][m.key];
      if (dados && dados.objetivo && dados.percentual != null) d.cell.styles.textColor = COR_PCT_PDF(dados.percentual);
    },
  });

  desenharRodape(doc);
  doc.save(`campanha_${camp.nome.replace(/\s+/g, '_')}.pdf`);
};
