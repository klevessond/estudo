from django.db import migrations, models


def semear_vinculo_inicial(apps, schema_editor):
    """Demanda de 01/12/2026: vendedor 4 entra nas campanhas do supervisor 228."""
    Extra = apps.get_model('dashboard', 'CampanhaVendedorExtra')
    Extra.objects.get_or_create(
        cod_vendedor=4, cod_supervisor=228,
        defaults={'observacao': 'Entra nos cálculos de campanha do supervisor 228'},
    )


class Migration(migrations.Migration):

    dependencies = [
        ('dashboard', '0013_campanhavendaunidade'),
    ]

    operations = [
        migrations.CreateModel(
            name='CampanhaVendedorExtra',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('cod_vendedor', models.IntegerField(help_text='CodFuncionario do vendedor')),
                ('cod_supervisor', models.IntegerField(help_text='CodFuncionario do supervisor que passa a enxergá-lo')),
                ('ativo', models.BooleanField(default=True)),
                ('observacao', models.CharField(blank=True, default='', max_length=200)),
            ],
            options={
                'verbose_name': 'Vendedor extra em campanhas',
                'verbose_name_plural': 'Vendedores extras em campanhas',
                'db_table': 'campanha_vendedor_extra',
                'unique_together': {('cod_vendedor', 'cod_supervisor')},
            },
        ),
        migrations.RunPython(semear_vinculo_inicial, migrations.RunPython.noop),
    ]
