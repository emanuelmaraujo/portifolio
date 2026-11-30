"""Modelos de IA também se aposentam — post leve, 09:30."""
import os
import sys

PASTA = os.path.dirname(os.path.abspath(__file__))
SKILL = os.environ.get("ESTUDIO_SKILL", os.path.normpath(os.path.join(PASTA, "../../../.agents/skills/estudio-de-posts")))
sys.path.insert(0, os.path.join(SKILL, "scripts"))
from estudio import *  # noqa: E402,F403

TOTAL = 4


def data(dia, modelo, efeito, top, t, quente=False):
    cor = DESTAQUE if quente else APOIO
    return card(80, top, 920, 160,
                f'<div class="serif" style="position:absolute;left:32px;top:28px;font-size:64px;line-height:1;color:{cor};">{dia}</div>'
                f'<div class="bold" style="position:absolute;left:250px;top:34px;width:640px;font-size:32px;">{modelo}</div>'
                f'<div style="position:absolute;left:250px;top:86px;width:640px;font-size:26px;line-height:1.3;color:{APOIO};">{efeito}</div>', t)


cenas = [
    cena(2.2, capa_reel("IA na prática", "Modelos de IA também têm data", "de aposentadoria.",
                        chips=("IA", "Automação"), destaque="Arraste para entender")),

    cena(7.2, topo("Os próximos dias", 1, TOTAL)
         + titulo('Três aposentadorias <span class="accent">em duas semanas.</span>')
         + data("30/11", "Claude Sonnet 4.5", "pedidos passam a falhar (erro 404)", 440, 0.8, quente=True)
         + data("01/12", "Gemini 2.5 Pro e Flash", "pedidos redirecionados para um modelo novo", 620, 1.5)
         + data("11/12", "GPT-5 e o3", "deixam de aceitar pedidos na API", 800, 2.2)
         + legenda("Datas das páginas oficiais da Anthropic, do Google e da OpenAI.", 1000, 3.0)),

    cena(6.4, topo("Por que importa", 2, TOTAL)
         + titulo('A automação que funcionava <span class="accent">para de um dia para o outro.</span>')
         + card(80, 480, 920, 230,
                '<div class="semi" style="position:absolute;left:40px;top:40px;width:840px;font-size:34px;line-height:1.4;">'
                'Integração, planilha com IA, chatbot de atendimento: se o código chama <span class="accent">um modelo pelo nome</span>, ele depende da data de aposentadoria desse nome.</div>', 1.0)
         + legenda("E quando o pedido é redirecionado, a resposta (e o preço) também pode mudar sem você perceber.", 770, 2.2)),

    cena(7.0, topo("Na prática", 3, TOTAL)
         + titulo('O que conferir <span class="accent">esta semana.</span>')
         + lista_check(["Procure no código e nas ferramentas o nome do modelo",
                        "Veja a data na página de descontinuação do fornecedor",
                        "Teste o modelo substituto antes do prazo",
                        "Ative avisos de e-mail do fornecedor"],
                       top=440, passo=150, t0=0.8, dt=1.1)),

    cena(5.4, topo("O que fica", 4, TOTAL)
         + titulo('Modelo de IA <span class="accent">tem prazo de validade.</span>')
         + card(80, 450, 920, 210, f'<div class="serif" style="position:absolute;left:40px;top:44px;width:840px;font-size:54px;line-height:1.08;color:{SOBRE_DESTAQUE};">Trate como dependência, não como detalhe.</div>', 0.9, fundo=DESTAQUE)
         + legenda("Do mesmo jeito que se acompanha versão de sistema e de biblioteca.", 710, 2.0)),

    cena(5.0, fechamento('Você sabe qual modelo <span class="accent">roda nas suas automações?</span>',
                         fontes="Anthropic, Google AI e OpenAI: páginas oficiais de descontinuação de modelos")),
]
build(cenas, os.path.join(PASTA, "post.html"), "Modelos de IA também se aposentam")
