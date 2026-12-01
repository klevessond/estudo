"""
Escopo de vendedores para CAMPANHAS: vínculo oficial (area/rota) + vínculos extras.

Os extras (tabela campanha_vendedor_extra) valem só para campanhas; nenhum outro
indicador usa esta função.
"""
from __future__ import annotations

from typing import Optional, Set

from dashboard.models import CampanhaVendedorExtra


def vendedores_extras_campanha(ctx, rotas_info) -> Set[int]:
    """
    Vendedores que o usuário passa a enxergar nas campanhas além do escopo normal.
      - admin / sem filtro (vendedores=None) -> vazio (já vê todos)
      - gerente                               -> todos os vínculos extras ativos
      - supervisor                            -> os extras do próprio cod_funcionario
      - demais                                -> vazio
    """
    rotas_info = rotas_info or {}
    if getattr(ctx, 'is_admin', False) or rotas_info.get('vendedores') is None:
        return set()

    qs = CampanhaVendedorExtra.objects.filter(ativo=True)
    if rotas_info.get('e_gerente'):
        return {int(v) for v in qs.values_list('cod_vendedor', flat=True)}

    cod = getattr(ctx, 'cod_funcionario', None)
    if getattr(ctx, 'is_supervisor', False) and cod is not None:
        return {int(v) for v in qs.filter(cod_supervisor=int(cod)).values_list('cod_vendedor', flat=True)}
    return set()


def escopo_campanha(ctx, rotas_info) -> Optional[Set[int]]:
    """None = sem filtro; senão, conjunto de vendedores do escopo + extras."""
    vend = (rotas_info or {}).get('vendedores')
    if getattr(ctx, 'is_admin', False) or vend is None:
        return None
    base = {int(v) for v in vend if v is not None}
    return base | vendedores_extras_campanha(ctx, rotas_info)
