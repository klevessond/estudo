import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('dashboard', '0012_rename_objetivo_campanhavendaobjetivo_objetivo_financeiro_and_more'),
    ]

    operations = [
        migrations.CreateModel(
            name='CampanhaVendaUnidade',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('unid_gestora', models.IntegerField(help_text='UnidadeGestora.UnidGestora do ERP')),
                ('nome_unidade', models.CharField(blank=True, default='', max_length=150)),
                ('campanha', models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name='unidades', to='dashboard.campanhavenda')),
            ],
            options={
                'verbose_name': 'Unidade Gestora da Campanha',
                'verbose_name_plural': 'Unidades Gestoras da Campanha',
                'db_table': 'campanha_venda_unidade',
                'unique_together': {('campanha', 'unid_gestora')},
            },
        ),
    ]
