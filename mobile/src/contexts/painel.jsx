import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import api, { mensagemDeErro } from '../api';
import { useAuth } from './auth';
import { criarPeriodo } from '../lib/periodos';
import { esperadoDoPeriodo } from '../lib/indicadores';
import { linhasDeVendedores } from '../lib/vendedores';
import { montarPdv } from '../lib/pdv';
import { areasDeSupervisao, filtrarPorSupervisores } from '../lib/filtro';

// Período escolhido + o /api/Indicadores/ dele, compartilhados pela tela inicial,
// pela lista de vendedores e pelo detalhe de cada vendedor (um só carregamento).
const PainelCtx = createContext(null);
export const usePainel = () => useContext(PainelCtx);

export function PainelProvider({ children }) {
  const { logado, ehGerente, ehSupervisor, codFuncionario } = useAuth();
  const lidera = ehGerente || ehSupervisor;

  const [chavePeriodo, setChavePeriodo] = useState('mes_atual');
  const [visao, setVisao] = useState(lidera ? 'equipe' : 'individual');
  const [dadosBrutos, setDados] = useState(null);
  // Gerente: códigos das áreas de supervisão escolhidas (vazio = empresa toda).
  const [supervisoresSel, setSupervisoresSel] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState(null);
  const pedidoAtual = useRef(0);

  // PDV (cupom): só quem tem UG de loja (ou é gerente) tem; começa ligado, como no web.
  const [temPdv, setTemPdv] = useState(false);
  const [usarPdv, setUsarPdv] = useState(true);
  const [pdvDados, setPdvDados] = useState(null);
  const [erroPdv, setErroPdv] = useState(null);
  const pedidoPdv = useRef(0);

  const periodo = useMemo(() => criarPeriodo(chavePeriodo), [chavePeriodo]);

  // Troca de usuário: volta ao padrão do novo perfil e descarta os dados do anterior.
  useEffect(() => {
    setVisao(lidera ? 'equipe' : 'individual');
    setDados(null);
    setSupervisoresSel([]);
  }, [codFuncionario, lidera]);

  useEffect(() => {
    setTemPdv(false);
    setPdvDados(null);
    if (!logado) return;
    let ativo = true;
    api
      .get('/indicadores/minha-ug/')
      .then(({ data }) => ativo && setTemPdv(!!data?.tem_pdv))
      .catch(() => {});
    return () => {
      ativo = false;
    };
  }, [logado, codFuncionario]);

  const buscar = useCallback(
    async (puxou = false) => {
      if (!logado) return;
      const meuPedido = ++pedidoAtual.current; // ignora respostas de um período antigo
      puxou ? setAtualizando(true) : setCarregando(true);
      setErro(null);
      try {
        const { data } = await api.get('/Indicadores/', { params: { de: periodo.de, ate: periodo.ate } });
        if (meuPedido === pedidoAtual.current) setDados(data);
      } catch (err) {
        if (meuPedido === pedidoAtual.current) setErro(mensagemDeErro(err));
      } finally {
        if (meuPedido === pedidoAtual.current) {
          setCarregando(false);
          setAtualizando(false);
        }
      }
    },
    [periodo, logado]
  );

  useEffect(() => {
    buscar();
  }, [buscar]);

  // Busca o PDV do período depois que as rotas chegaram (precisa da lista de vendedores).
  useEffect(() => {
    if (!logado || !temPdv || !dadosBrutos) {
      setPdvDados(null);
      return;
    }
    const meuPedido = ++pedidoPdv.current;
    const cods = new Set();
    for (const l of dadosBrutos?.vendas?.vendas_por_vendedor || []) cods.add(Number(l.codcampo));
    for (const o of dadosBrutos?.objetivos_vendedores || []) cods.add(Number(o.vendedor_id));
    if (codFuncionario) cods.add(Number(codFuncionario));
    const lista = [...cods].filter((n) => Number.isFinite(n) && n > 0);
    const params = { de: periodo.de, ate: periodo.ate };

    setErroPdv(null);
    setPdvDados(null);
    Promise.all([
      api.get('/indicadores/pdv/', { params }),
      lista.length
        ? api.get('/indicadores/pdv-por-vendedor/', { params: { ...params, vendedores: lista.join(',') } })
        : Promise.resolve({ data: {} }),
    ])
      .then(([a, b]) => {
        if (meuPedido === pedidoPdv.current) setPdvDados(montarPdv(a.data, b.data));
      })
      .catch((err) => {
        if (meuPedido !== pedidoPdv.current) return;
        setPdvDados(null);
        setErroPdv(mensagemDeErro(err));
      });
  }, [logado, temPdv, dadosBrutos, periodo, codFuncionario]);

  const pdvBruto = temPdv && usarPdv ? pdvDados : null;
  const pdvCarregando = temPdv && usarPdv && !pdvDados && !erroPdv && !!dadosBrutos;

  // Filtro por supervisor: todas as telas passam a enxergar só os vendedores escolhidos.
  const areas = useMemo(() => areasDeSupervisao(dadosBrutos), [dadosBrutos]);
  const { dados, pdv } = useMemo(
    () => filtrarPorSupervisores(dadosBrutos, supervisoresSel, pdvBruto),
    [dadosBrutos, supervisoresSel, pdvBruto]
  );
  const filtrando = areas.length > 0 && supervisoresSel.length > 0;

  const derivados = useMemo(() => {
    const vendedores = dados ? linhasDeVendedores(dados, { pdv }) : [];
    // Vendedores do escopo do usuário (o backend já limitou quem vem no payload).
    const escopo = dados?.escopo_rotas?.vendedores_escopo;
    const codsEquipe =
      Array.isArray(escopo) && escopo.length ? escopo.map(Number) : vendedores.map((v) => v.cod);
    const codsDaVisao =
      visao === 'individual' && codFuncionario ? [Number(codFuncionario)] : codsEquipe;
    return {
      vendedores,
      codsDaVisao,
      esperado: dados ? esperadoDoPeriodo(dados, periodo) : periodo.esperado,
    };
  }, [dados, visao, codFuncionario, periodo, pdv]);

  const valor = useMemo(
    () => ({
      periodo,
      chavePeriodo,
      setChavePeriodo,
      visao,
      setVisao,
      lidera,
      dados,
      areas,
      supervisoresSel,
      setSupervisoresSel,
      filtrando,
      carregando,
      atualizando,
      erro,
      buscar,
      temPdv,
      usarPdv,
      setUsarPdv,
      pdv,
      pdvCarregando,
      erroPdv,
      ...derivados,
    }),
    [periodo, chavePeriodo, visao, lidera, dados, areas, supervisoresSel, filtrando, carregando, atualizando, erro, buscar, temPdv, usarPdv, pdv, pdvCarregando, erroPdv, derivados]
  );

  return <PainelCtx.Provider value={valor}>{children}</PainelCtx.Provider>;
}
