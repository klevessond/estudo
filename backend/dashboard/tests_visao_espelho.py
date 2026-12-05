from django.contrib.auth import get_user_model
from django.test import TestCase

from dashboard.permissions import eh_supervisor
from dashboard.roles import get_role_context

User = get_user_model()


def _user(username, cod, **flags):
    u = User.objects.create_user(username, password="x")
    p = u.profile
    p.cod_funcionario = cod
    p.cod_unid_gestora = flags.pop("ug", None)
    for k, v in flags.items():
        setattr(p, k, v)
    p.save()
    return User.objects.get(pk=u.pk)


class VisaoEspelhoTests(TestCase):
    def setUp(self):
        self.gerente = _user("gerente4", 4, supervisor=True, ug=1)

    def test_sem_espelho_mantem_proprio_vinculo(self):
        u = _user("novo0", 900)
        ctx = get_role_context(u)
        self.assertEqual(ctx.cod_funcionario, 900)
        self.assertFalse(ctx.is_supervisor)
        self.assertFalse(eh_supervisor(u))

    def test_espelho_assume_codigo_e_papeis_do_gerente_4(self):
        u = _user("novo1", 901)
        u.profile.visao_cod_funcionario = 4
        u.profile.save()
        u = User.objects.get(pk=u.pk)
        ctx = get_role_context(u)
        self.assertEqual(ctx.cod_funcionario, 4)
        self.assertTrue(ctx.is_supervisor)
        self.assertEqual(ctx.cod_unid_gestora, 1)
        self.assertTrue(eh_supervisor(u))
        self.assertIn("supervisor", ctx.roles)

    def test_dois_usuarios_espelhando_o_mesmo_codigo(self):
        for nome, cod in (("novoA", 902), ("novoB", 903)):
            u = _user(nome, cod)
            u.profile.visao_cod_funcionario = 4
            u.profile.save()
        for nome in ("novoA", "novoB"):
            ctx = get_role_context(User.objects.get(username=nome))
            self.assertEqual(ctx.cod_funcionario, 4)

    def test_espelho_sem_perfil_alvo_so_troca_o_codigo(self):
        u = _user("novo2", 904)
        u.profile.visao_cod_funcionario = 777
        u.profile.save()
        ctx = get_role_context(User.objects.get(pk=u.pk))
        self.assertEqual(ctx.cod_funcionario, 777)
        self.assertFalse(ctx.is_supervisor)
