from django.contrib import admin
from .models import ObjetivoMensal, CampanhaVendedorExtra, Profile

@admin.register(ObjetivoMensal)
class ObjetivoMensalAdmin(admin.ModelAdmin):
    list_display = ('usuario', 'mes_referencia', 'objetivo_financeiro', 'objetivo_mix')
    list_filter = ('mes_referencia',)


@admin.register(CampanhaVendedorExtra)
class CampanhaVendedorExtraAdmin(admin.ModelAdmin):
    list_display = ('cod_vendedor', 'cod_supervisor', 'ativo', 'observacao')
    list_filter = ('ativo',)
    search_fields = ('cod_vendedor', 'cod_supervisor', 'observacao')


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'cod_funcionario', 'supervisor', 'vendedor', 'visao_cod_funcionario')
    search_fields = ('user__username', 'cod_funcionario')
    list_filter = ('supervisor', 'vendedor')
