# Graph Report - dash-dev  (2026-11-28)

## Corpus Check
- 119 files · ~115,631 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 35 file(s) not represented in the graph (top: .css 30, (none) 4, .example 1)
- WARNING: 35 of 156 files seen (22%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 1587 nodes · 3265 edges · 96 communities (59 shown, 37 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 62 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2454d1b9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- models.py
- dbo.Cliente
- .get
- comparar_indicadores.py
- campanhas_views.py
- db_conn.py
- IndicativosDeVenda.jsx
- dbo.Funcionario
- cache_mes.py
- APIView
- ref_react
- get_cached_data
- views/__init__.py
- teste_db.py
- pre_venda_status_service.py
- buscar_rotas_usuario
- CacheAdminSection.jsx
- ._ano_anterior
- auth.jsx
- TelegramLinkCode
- GerenciarCampanhas.jsx
- dbo.PedidoVenda
- models.py
- get_cache_mes
- campanhas_service.py
- query_all
- indicadoresApi.js
- GerenciarCampanhas.jsx
- Pivot/PivotVendas.jsx
- telegram_views.py
- CampanhaVendaObjetivoSerializer
- CampanhaVenda
- index.js
- django_core_management_base
- query_all
- CampanhaVendaProgressoView
- ref_react
- campanhas_service.py
- Command
- venda_hoje_service.py
- buscar_ruptura
- serializers.py
- venda_hoje_service.py
- buscar_dump_vendas
- manage.py
- Pivot/PivotVendas.jsx
- indicadores_views.py
- cache_aa.py
- indicadores/__init__.py
- cadastrosApi.js
- CardsCampanhas.jsx
- RupturaNotificada
- backend/management/__init__.py
- RegisterMix.jsx
- pdfCampanha.js
- TelegramPollState
- IsAdminGerenteOrSupervisor
- tests.py
- apps.py
- VendedorTelegram
- PieChart.jsx
- index.js
- dbo.CartaoProcess
- dbo.NFe
- dbo.NFeDest
- dbo.SyncDataBaseItens
- dbo.Banco
- dbo.LoginUsuario
- dbo.DocumentoConferencia
- dbo.IndiceComissao
- dbo.IntegracaoMovimento
- dbo.PDVECF
- TelegramConfig.jsx
- RupturaNotificacaoGerente
- dbo.Formato
- dbo.Grupo
- dbo.IntegracaoContabilConfigDocumento
- dbo.IntegracaoContabilConfigNotaFiscal
- dbo.MapaExpedicaoConferencia
- dbo.MapaProducaoSubTipo
- dbo.PocketDocProcess
- dbo.PocketDocPropostaItem
- dbo.PocketPedidoVenda
- dbo.ReciboTipo
- dbo.Sequencia
- dbo.UsuarioWeb
- dbo.Widget
- objetivos_service.py

## God Nodes (most connected - your core abstractions)
1. `query_all()` - 57 edges
2. `dbo.Material` - 46 edges
3. `dbo.Cliente` - 43 edges
4. `get_role_context()` - 33 edges
5. `IndicadoresCards()` - 26 edges
6. `buscar_rotas_usuario()` - 22 edges
7. `dbo.Funcionario` - 22 edges
8. `get_cache_mes()` - 18 edges
9. `set_cache_mes()` - 18 edges
10. `useAuth()` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Command` --uses--> `RupturaNotificada`  [INFERRED]
  backend/dashboard/management/commands/notificar_ruptura.py → backend/dashboard/models.py
- `Command` --uses--> `TelegramLinkCode`  [INFERRED]
  backend/dashboard/management/commands/notificar_ruptura.py → backend/dashboard/models.py
- `Command` --uses--> `TelegramPollState`  [INFERRED]
  backend/dashboard/management/commands/notificar_ruptura.py → backend/dashboard/models.py
- `Command` --uses--> `VendedorTelegram`  [INFERRED]
  backend/dashboard/management/commands/notificar_ruptura.py → backend/dashboard/models.py
- `cod_supervisor_de()` --calls--> `obter_cod_supervisor()`  [EXTRACTED]
  backend/dashboard/management/commands/notificar_ruptura.py → backend/dashboard/services/indicadores/info_service.py

## Import Cycles
- 2-file cycle: `frontend/src/components/metricard/IndicativosDeVenda.jsx -> frontend/src/components/metricard/indicativos/CardDiarioNecessario.jsx -> frontend/src/components/metricard/IndicativosDeVenda.jsx`
- 2-file cycle: `frontend/src/components/metricard/IndicativosDeVenda.jsx -> frontend/src/components/metricard/indicativos/Card.jsx -> frontend/src/components/metricard/IndicativosDeVenda.jsx`
- 2-file cycle: `frontend/src/components/metricard/IndicativosDeVenda.jsx -> frontend/src/components/metricard/indicativos/ProjectionModal.jsx -> frontend/src/components/metricard/IndicativosDeVenda.jsx`
- 2-file cycle: `frontend/src/components/metricard/CardDiarioNecessarioVendedor.jsx -> frontend/src/components/metricard/CardsColaborador.jsx -> frontend/src/components/metricard/CardDiarioNecessarioVendedor.jsx`

## Communities (96 total, 37 thin omitted)

### Community 0 - "models.py"
Cohesion: 0.01
Nodes (346): dbo.ApuracaoTipo, dbo.AtivosTI, dbo.Auditoria, dbo.Autorizacao, dbo.BancoEstabelecimento, dbo.BancoExtrato, dbo.BancoHora, dbo.BancoSaldo (+338 more)

### Community 1 - "dbo.Cliente"
Cohesion: 0.05
Nodes (49): dbo.Almoxarifado, dbo.Anotacao, dbo.Bairro, dbo.Boleto, dbo.BoletoFormato, dbo.BoletoTipo, dbo.Caixa, dbo.CaixaParcelas (+41 more)

### Community 2 - ".get"
Cohesion: 0.05
Nodes (48): dbo.ClienteMaterialEmbalagem, dbo.DocumentoProcesso, dbo.DocumentoProcessoFunc, dbo.Embalagem, dbo.EmbalagemTipo, dbo.MapaProducao, dbo.MapaProducaoApoio, dbo.MapaProducaoDocumento (+40 more)

### Community 3 - "comparar_indicadores.py"
Cohesion: 0.16
Nodes (6): main(), diff(), http_json(), login(), main(), nomes()

### Community 4 - "campanhas_views.py"
Cohesion: 0.09
Nodes (9): RoleContextMixin, eh_gerente(), eh_supervisor(), get_role_context(), RoleContext, buscar_rotas_usuario(), buscar_vendedores_mesma_supervisao(), listar_funcionarios() (+1 more)

### Community 5 - "db_conn.py"
Cohesion: 0.15
Nodes (5): conn_str(), _connect(), _drop_cn(), _ensure_nocount(), _get_cn()

### Community 6 - "IndicativosDeVenda.jsx"
Cohesion: 0.15
Nodes (22): Card(), Gauge(), ProjectionModal(), calcGerenteObjetivosFromEscopo(), calcGerenteVendaFromEscopo(), dlog(), filtrarPorSupervisao(), getMinhaLinha() (+14 more)

### Community 7 - "dbo.Funcionario"
Cohesion: 0.08
Nodes (30): dbo.Assinatura, dbo.Cargo, dbo.ClienteComentario, dbo.ContaSetor, dbo.DocumentoAssinatura, dbo.Equipe, dbo.EquipeFuncionario, dbo.FormaReceb (+22 more)

### Community 8 - "cache_mes.py"
Cohesion: 0.07
Nodes (23): _get_conn(), _init_db(), invalidar_cache_mes(), invalidar_por_periodo(), invalidar_por_tipo_e_periodo(), listar_periodos_cacheados(), _mem_get(), _mem_set() (+15 more)

### Community 9 - "APIView"
Cohesion: 0.14
Nodes (15): buscar_clientes_positivacao_lista(), buscar_clientes_positivacao_por_vendedor(), buscar_comissoes_vendedor(), buscar_itens_mix_por_vendedor(), buscar_itens_nao_vendidos_por_vendedor(), buscar_mix_agregado(), buscar_positivacao_por_rota(), buscar_pre_venda() (+7 more)

### Community 10 - "ref_react"
Cohesion: 0.15
Nodes (13): BarChartsColaboradoresKPIs(), toPct(), CardsDetalhadosVendedor(), dlog(), IndicativosTabelaVendedor(), TabelaClientesvendedor(), TabelaMixProdutosVendedor(), Dashboard() (+5 more)

### Community 12 - "views/__init__.py"
Cohesion: 0.10
Nodes (19): ClientesPositivacaoAreaView, ClientesPositivacaoView, ComissoesVendedorView, MixItensAreaView, MixItensPorVendedorView, IndicadoresPDV, MinhaUnidGestoraView, PDVPorVendedorAPIView (+11 more)

### Community 14 - "pre_venda_status_service.py"
Cohesion: 0.09
Nodes (23): dbo.Complemento, dbo.Documento, dbo.DocumentoFornecedorMult, dbo.DocumentoImagem, dbo.DocumentoIntegracaoCampos, dbo.DocumentoIntegracaoTIpo, dbo.DocumentoItens, dbo.Evento (+15 more)

### Community 15 - "buscar_rotas_usuario"
Cohesion: 0.21
Nodes (15): App(), Login(), EditarUsuario(), formatPhone(), RegisterUser(), PrivateRoute(), ToastContext, ToastProvider() (+7 more)

### Community 16 - "CacheAdminSection.jsx"
Cohesion: 0.10
Nodes (22): dbo.Classificador, dbo.ClassificadorTipo, dbo.Contrato, dbo.ContratoPatrimonio, dbo.Corretora, dbo.Depreciacao, dbo.MapaAbastecimento, dbo.MapaAbastecimentoMovimentacao (+14 more)

### Community 17 - "._ano_anterior"
Cohesion: 0.20
Nodes (5): _num(), safe_divide(), _to_float(), _to_int(), IndicadoresView

### Community 18 - "auth.jsx"
Cohesion: 0.25
Nodes (5): api, AuthCtx, AuthProvider(), getVisibleRoles(), getMe()

### Community 20 - "GerenciarCampanhas.jsx"
Cohesion: 0.19
Nodes (7): _as_date(), buscar_pdv_comparativo(), buscar_pdv_por_unid_gestora(), buscar_pdv_por_unid_gestora_ano_anterior(), _intervalo_ano_anterior(), _intervalo_exclusivo(), somar_linhas_pdv()

### Community 21 - "dbo.PedidoVenda"
Cohesion: 0.11
Nodes (20): dbo.EficienciaSeparacaoPedido, dbo.MapaExpedicao, dbo.MapaExpedicaoDespesa, dbo.MapaExpedicaoPedido, dbo.MapaExpedicaoPreVenda, dbo.MaterialIntegracaoContabil, dbo.NaturezaOp, dbo.NaturezaOpCliente (+12 more)

### Community 22 - "models.py"
Cohesion: 0.07
Nodes (21): ObjetivoMensalAdmin, create_user_profile(), ObjetivoMensal, Meta, ObjetivoMensalVendedor, Meta, ObjetivoMixNivel, Meta (+13 more)

### Community 23 - "get_cache_mes"
Cohesion: 0.14
Nodes (7): _chave(), get_cache_mes(), periodo_cacheavel(), set_cache_mes(), buscar_vendas_pdv(), obter_unid_gestoras_por_vendedores(), _calcular_media_mix_pos_por_mes()

### Community 24 - "campanhas_service.py"
Cohesion: 0.22
Nodes (6): buscar_fabricantes(), buscar_grupos(), buscar_materiais(), buscar_realizado_campanha(), buscar_unidades_gestoras(), _clamp_limit()

### Community 25 - "query_all"
Cohesion: 0.14
Nodes (17): dbo.Analise, dbo.AnaliseCertificado, dbo.AnaliseCertificadoItem, dbo.AnaliseEmitente, dbo.AnaliseGrupo, dbo.AnaliseItem, dbo.AnaliseItemFaixa, dbo.AnaliseMaterial (+9 more)

### Community 26 - "indicadoresApi.js"
Cohesion: 0.22
Nodes (15): CardDiarioNecessarioVendedor(), CardsColaborador(), CardDiarioNecessario(), PALETTE, ResumoSegmentoPies(), getClientesPositivacao(), getComissoesVendedor(), getMixItens() (+7 more)

### Community 27 - "GerenciarCampanhas.jsx"
Cohesion: 0.18
Nodes (23): BuscaAutocomplete(), cardStyle, CelulaMedida(), corPct(), DetalheCampanha(), EditarDadosCampanha(), extrairErro(), FormNovaCampanha() (+15 more)

### Community 29 - "telegram_views.py"
Cohesion: 0.15
Nodes (3): TelegramDesvincularView, TelegramGerarCodigoView, TelegramStatusView

### Community 31 - "CampanhaVenda"
Cohesion: 0.12
Nodes (7): CampanhaVenda, Meta, CampanhaVendaObjetivo, Meta, campanhas_visiveis(), CampanhaVendaObjetivoViewSet, CampanhaVendaViewSet

### Community 32 - "index.js"
Cohesion: 0.20
Nodes (14): dbo.BICubo, dbo.BILayout, dbo.BIMenuLayout, dbo.UserGrupoUsuario, dbo.UserGrupoUsuarioOp, dbo.UserGrupoUsuarioOpAdicional, dbo.UserGrupoUsuarioOpWeb, dbo.UserModulo (+6 more)

### Community 33 - "django_core_management_base"
Cohesion: 0.27
Nodes (11): CacheAdminSection(), chevronStyle(), feedbackStyle(), fmtData(), fmtDataHora(), S, tagStyle(), TIPO_CORES (+3 more)

### Community 34 - "query_all"
Cohesion: 0.17
Nodes (8): query_all(), query_one(), obter_cod_supervisor(), Todos_Vendedores(), get_funcionario_por_codigo(), obter_funcionario_por_codigo(), obter_unid_gestora(), obter_unid_gestora_por_funcionario_id()

### Community 35 - "CampanhaVendaProgressoView"
Cohesion: 0.08
Nodes (11): CampanhasPainelView, CampanhaVendaProgressoView, _consolidar(), FabricanteSearchView, GrupoSearchView, _mapa_realizado(), MaterialSearchView, _pct() (+3 more)

### Community 36 - "ref_react"
Cohesion: 0.18
Nodes (5): Footer(), Header(), Layout(), Sidebar(), useAuth()

### Community 37 - "campanhas_service.py"
Cohesion: 0.36
Nodes (4): buscar_itens_pre_venda(), buscar_status_pre_vendas(), _dt_bounds(), _validar_data()

### Community 38 - "Command"
Cohesion: 0.17
Nodes (12): dbo.AreaSupervisao, dbo.AreaVenda, dbo.AreaVendaFabricante, dbo.AreaVendaMetaPositivacao, dbo.Fabricante, dbo.ObjetivoFinanceiro, dbo.ObjetivoFinanceiroFabricante, dbo.Rota (+4 more)

### Community 39 - "venda_hoje_service.py"
Cohesion: 0.28
Nodes (3): _build_in_filter(), buscar_venda_hoje(), _hoje_brasil()

### Community 41 - "serializers.py"
Cohesion: 0.07
Nodes (19): CampanhaVendaItem, Meta, CampanhaVendaUnidade, Meta, Feriado, Meta, Profile, CampanhaVendaItemSerializer (+11 more)

### Community 42 - "venda_hoje_service.py"
Cohesion: 0.19
Nodes (6): buscar_ruptura(), buscar_ruptura_itens_detalhado(), _to_int_list(), _validar_data(), RupturaItensView, RupturaView

### Community 43 - "buscar_dump_vendas"
Cohesion: 0.20
Nodes (10): dbo.Estacao, dbo.EstacaoStone, dbo.Mensagem, dbo.Pocket, dbo.PocketDiaSemana, dbo.PocketMensagem, dbo.StoneEstabelecimento, dbo.StoneMaquina (+2 more)

### Community 45 - "Pivot/PivotVendas.jsx"
Cohesion: 0.32
Nodes (4): MODOS, PivotVendas(), TabelaComSubtotal(), getPivotVendas()

### Community 46 - "indicadores_views.py"
Cohesion: 0.14
Nodes (8): calcular_matematica_projecao(), get_dias_uteis_info(), _hoje_brasil(), buscar_cupons_por_vendedor(), _to_float_safe(), _calc_liquido_por_vendedor_por_rotas(), _media_ponderada_gerente(), _media_ponderada_supervisor()

### Community 47 - "cache_aa.py"
Cohesion: 0.25
Nodes (6): _chave(), get_cache_aa(), _get_conn(), _init_db(), invalidar_cache_aa(), set_cache_aa()

### Community 48 - "indicadores/__init__.py"
Cohesion: 0.27
Nodes (4): _bot_token(), buscar_updates(), enviar_mensagem(), formatar_moeda_brl()

### Community 49 - "cadastrosApi.js"
Cohesion: 0.31
Nodes (12): Feriados(), addMonthsYYYYMM(), RegisterObjetivosVendedores(), toYYYYMM(), criarFeriado(), excluirFeriado(), getObjetivosMixNivel(), getObjetivosVendedores() (+4 more)

### Community 50 - "CardsCampanhas.jsx"
Cohesion: 0.31
Nodes (13): BlocoMedida(), CardResumo(), CardsCampanhas(), classePct(), MEDIDAS, ModalCampanha(), ritmoDe(), ROTULO_ESCOPO (+5 more)

### Community 53 - "RegisterMix.jsx"
Cohesion: 0.40
Nodes (6): dbo.PDVCartaCredito, dbo.PDVCupom, dbo.PDVCupomItens, dbo.PDVCupomParcelas, dbo.PDVDevolucao, dbo.PDVDevolucaoItens

### Community 54 - "pdfCampanha.js"
Cohesion: 0.31
Nodes (9): fmtDataBR(), fmtNum(), carregarLogo(), criarPdfComLogo(), desenharLogo(), desenharRodape(), COR_PCT_PDF(), gerarPdfCampanha() (+1 more)

### Community 56 - "IsAdminGerenteOrSupervisor"
Cohesion: 0.13
Nodes (7): HasAnyRole, IsAdminGerenteOrSupervisor, IsAdminOrGerente, _logado(), CustomUserSerializer, Meta, UsuarioDetailView

### Community 57 - "tests.py"
Cohesion: 0.05
Nodes (13): FeriadoSerializer, Meta, FeriadosAceitaSupervisor, GerenteNaoEditaContaDeAdmin, MatrizDePermissoes, _permite(), _req(), _rotas() (+5 more)

### Community 62 - "dbo.CartaoProcess"
Cohesion: 0.50
Nodes (4): dbo.CartaoFormato, dbo.CartaoProcess, dbo.CartaoProcessItens, dbo.CartaoStatus

### Community 63 - "dbo.NFe"
Cohesion: 0.50
Nodes (4): dbo.NFe, dbo.NFeDup, dbo.NFeItem, dbo.NFeRastro

### Community 64 - "dbo.NFeDest"
Cohesion: 0.50
Nodes (4): dbo.NFeDest, dbo.NFeDestConfRec, dbo.NFeDestImport, dbo.NFeDestImportItens

### Community 65 - "dbo.SyncDataBaseItens"
Cohesion: 0.50
Nodes (4): dbo.SyncDataBase, dbo.SyncDataBaseCampo, dbo.SyncDataBaseData, dbo.SyncDataBaseItens

### Community 66 - "dbo.Banco"
Cohesion: 0.67
Nodes (3): dbo.Banco, dbo.BancoBloqueio, dbo.BancoExtratoConciliacao

### Community 67 - "dbo.LoginUsuario"
Cohesion: 0.67
Nodes (3): dbo.ClienteSistema, dbo.LoginGrupoUsuario, dbo.LoginUsuario

### Community 68 - "dbo.DocumentoConferencia"
Cohesion: 0.67
Nodes (3): dbo.DocumentoConferencia, dbo.DocumentoConferenciaTipo, dbo.DocumentoItensConferencia

### Community 69 - "dbo.IndiceComissao"
Cohesion: 0.67
Nodes (3): dbo.IndiceComissao, dbo.IndiceComissaoFaixa, dbo.IndiceModelo

### Community 70 - "dbo.IntegracaoMovimento"
Cohesion: 0.67
Nodes (3): dbo.Integracao, dbo.IntegracaoLancamento, dbo.IntegracaoMovimento

### Community 71 - "dbo.PDVECF"
Cohesion: 1.00
Nodes (3): dbo.PDVECF, dbo.PDVReducaoZ, dbo.PDVReducaoZItens

### Community 72 - "TelegramConfig.jsx"
Cohesion: 0.73
Nodes (4): TelegramVincular(), desvincularTelegram(), gerarCodigoTelegram(), getStatusTelegram()

## Knowledge Gaps
- **37 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `query_all()` connect `query_all` to `campanhas_views.py`, `db_conn.py`, `campanhas_service.py`, `venda_hoje_service.py`, `cache_mes.py`, `APIView`, `venda_hoje_service.py`, `indicadores_views.py`, `GerenciarCampanhas.jsx`, `get_cache_mes`, `campanhas_service.py`, `Pivot/PivotVendas.jsx`, `objetivos_service.py`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `models.py` be split into smaller, more focused modules?**
  _Cohesion score 0.005763688760806916 - nodes in this community are weakly interconnected._
- **Why does `get_role_context()` connect `campanhas_views.py` to `CampanhaVendaProgressoView`, `cache_mes.py`, `APIView`, `views/__init__.py`, `indicadores_views.py`, `models.py`, `get_cache_mes`, `telegram_views.py`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `dbo.Cliente` be split into smaller, more focused modules?**
  _Cohesion score 0.0467687074829932 - nodes in this community are weakly interconnected._
- **Why does `ObjetivoMixNivel` connect `models.py` to `serializers.py`, `indicadores_views.py`, `._ano_anterior`?**
  _High betweenness centrality (0.010) - this node is a cross-community bridge._
- **Should `.get` be split into smaller, more focused modules?**
  _Cohesion score 0.047872340425531915 - nodes in this community are weakly interconnected._
- **Should `campanhas_views.py` be split into smaller, more focused modules?**
  _Cohesion score 0.08853410740203194 - nodes in this community are weakly interconnected._