"""Novembro dos apagões: quase nada foi ataque — post leve, 09:30."""
import os
import sys

PASTA = os.path.dirname(os.path.abspath(__file__))
SKILL = os.environ.get("ESTUDIO_SKILL", os.path.normpath(os.path.join(PASTA, "../../../.agents/skills/estudio-de-posts")))
sys.path.insert(0, os.path.join(SKILL, "scripts"))
from estudio import *  # noqa: E402,F403

TOTAL = 4


def linha(data, quem, causa, top, t):
    return card(80, top, 920, 112,
                f'<div class="small-caps" style="position:absolute;left:32px;top:22px;color:{APOIO};">{data}</div>'
                f'<div class="bold" style="position:absolute;left:32px;top:54px;width:330px;font-size:30px;">{quem}</div>'
                f'<div style="position:absolute;left:380px;top:40px;width:510px;font-size:28px;line-height:1.25;color:{TEXTO};">{causa}</div>', t)


cenas = [
    cena(2.2, capa_reel("Quedas de novembro", "Novembro teve queda atrás de queda.", "Quase nunca ataque.",
                        chips=("Infraestrutura", "Cloud"), destaque="Arraste para entender")),

    cena(7.4, topo("Novembro", 1, TOTAL)
         + titulo('Uma queda <span class="accent">atrás da outra.</span>')
         + linha("12/11", "Microsoft 365", "defeito numa atualização + carga", 340, 0.7)
         + linha("16/11", "Chase", "bug de software, “não é cibernético”", 470, 1.2)
         + linha("17/11", "Apple", "“uma atualização interna”", 600, 1.7)
         + linha("25/11", "GitHub", "carga alta no banco de dados", 730, 2.2)
         + linha("26/11", "Cloudflare", "painel e API fora por ~2 h", 860, 2.7)
         + legenda("Causas como as empresas explicaram, a maioria relatada pela imprensa.", 1010, 3.4)),

    cena(6.2, topo("O padrão", 2, TOTAL)
         + titulo('O vilão costuma ser <span class="accent">a própria mudança.</span>')
         + card(80, 450, 920, 230,
                '<div class="semi" style="position:absolute;left:40px;top:40px;width:840px;font-size:34px;line-height:1.4;">'
                'Atualização, configuração, banco sobrecarregado. <span class="accent">Sistemas grandes caem mais por mexida interna do que por invasão.</span></div>', 1.0)
         + legenda("Por isso a primeira reação a uma queda não deveria ser “fomos hackeados”.", 740, 2.2)),

    cena(7.0, topo("Na prática", 3, TOTAL)
         + titulo('Quando o serviço <span class="accent">que você usa cair.</span>')
         + lista_check(["Olhe a página de status oficial antes do boato",
                        "Não reinstale nem resete nada no impulso",
                        "Tenha um plano B para o que é essencial",
                        "Desconfie de “suporte” oferecendo ajuda na hora"],
                       top=400, passo=150, t0=0.8, dt=1.1)),

    cena(5.4, topo("O que fica", 4, TOTAL)
         + titulo('Disponibilidade <span class="accent">também é segurança.</span>')
         + card(80, 450, 920, 150, f'<div class="serif" style="position:absolute;left:40px;top:44px;width:840px;font-size:54px;line-height:1.08;color:{SOBRE_DESTAQUE};">Não precisa de invasor para o dia parar.</div>', 0.9, fundo=DESTAQUE)
         + legenda('Basta depender de um só serviço sem saída alternativa.', 650, 2.0)),

    cena(5.0, fechamento('Qual dessas quedas <span class="accent">te pegou este mês?</span>',
                         fontes="Cloudflare Status · Apple via Bloomberg · Chase · Microsoft (relatório preliminar) · GitHub Status (via imprensa)")),
]
build(cenas, os.path.join(PASTA, "post.html"), "Novembro dos apagões: quase nada foi ataque")
