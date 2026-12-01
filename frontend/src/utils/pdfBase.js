// Utilitários comuns para PDFs (jsPDF): logo da empresa, cabeçalho e rodapé.
// A logo é a mesma da tela de login (/logo.png, servida de public/). Se o arquivo
// não existir ou não carregar, o PDF é gerado normalmente, só que sem a logo.

import jsPDF from 'jspdf';

let _logoCache; // undefined = ainda não tentou; null = indisponível; objeto = pronto

export const carregarLogo = async (url = '/logo.png') => {
  if (_logoCache !== undefined) return _logoCache;
  try {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const blob = await resp.blob();
    const dataUrl = await new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => resolve(fr.result);
      fr.onerror = reject;
      fr.readAsDataURL(blob);
    });
    const { w, h } = await new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve({ w: img.naturalWidth, h: img.naturalHeight });
      img.onerror = reject;
      img.src = dataUrl;
    });
    const fmt = /^data:image\/jpe?g/i.test(dataUrl) ? 'JPEG' : 'PNG';
    _logoCache = { dataUrl, w, h, fmt };
  } catch {
    _logoCache = null;
  }
  return _logoCache;
};

// Desenha a logo no canto superior esquerdo (altura em mm, proporção preservada).
// Retorna a largura ocupada (0 se não há logo), para alinhar o título ao lado.
export const desenharLogo = (doc, logo, { x = 14, y = 10, altura = 14, larguraMax = 45, alinhar = 'esquerda' } = {}) => {
  if (!logo) return 0;
  let h = altura;
  let w = (logo.w / logo.h) * h;
  if (w > larguraMax) { w = larguraMax; h = (logo.h / logo.w) * w; }
  // 'direita': x passa a ser a margem direita (distância da borda)
  const xFinal = alinhar === 'direita' ? doc.internal.pageSize.getWidth() - x - w : x;
  doc.addImage(logo.dataUrl, logo.fmt, xFinal, y, w, h);
  return w;
};

// Cria o jsPDF já com a logo no canto superior direito da 1ª página, sem ocupar
// o espaço do título (que fica à esquerda). Sem logo disponível, devolve o PDF normal.
export const criarPdfComLogo = async (opcoes) => {
  const doc = new jsPDF(opcoes);
  const logo = await carregarLogo();
  desenharLogo(doc, logo, { x: 14, y: 6, altura: 12, larguraMax: 40, alinhar: 'direita' });
  return doc;
};

// Rodapé "Gerado em ... | Página X de Y" em todas as páginas. Chamar ao final.
export const desenharRodape = (doc) => {
  const total = doc.getNumberOfPages();
  const largura = doc.internal.pageSize.getWidth();
  const altura = doc.internal.pageSize.getHeight();
  const geradoEm = new Date().toLocaleString('pt-BR');
  doc.setFontSize(8);
  doc.setTextColor(130);
  for (let i = 1; i <= total; i += 1) {
    doc.setPage(i);
    doc.text(`Gerado em ${geradoEm}`, 14, altura - 8);
    doc.text(`Página ${i} de ${total}`, largura - 14, altura - 8, { align: 'right' });
  }
};
