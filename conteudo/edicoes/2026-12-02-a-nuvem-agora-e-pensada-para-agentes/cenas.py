"""A nuvem agora é pensada para agentes — post leve, 09:30."""
import os
import sys

PASTA = os.path.dirname(os.path.abspath(__file__))
SKILL = os.environ.get("ESTUDIO_SKILL", os.path.normpath(os.path.join(PASTA, "../../../.agents/skills/estudio-de-posts")))
sys.path.insert(0, os.path.join(SKILL, "scripts"))
from estudio import *  # noqa: E402,F403

TOTAL = 4


def bloco(texto, top, t, destaque=False, h=150):
    fundo = DESTAQUE if destaque else CARD
    cor = SOBRE_DESTAQUE if destaque else TEXTO
    return card(80, top, 920, h, f'<div class="semi" style="position:absolute;left:40px;top:36px;width:840px;font-size:32px;line-height:1.35;color:{cor};">{texto}</div>', t, fundo=fundo)


def citacao(texto, top, t, h=300):
    return card(80, top, 920, h,
                f'<div class="serif accent" style="position:absolute;left:36px;top:6px;font-size:150px;line-height:1;">“</div>'
                f'<div class="serif" style="position:absolute;left:60px;top:90px;width:810px;font-size:50px;line-height:1.15;">{texto}</div>', t)


cenas = [
    cena(2.2, capa_reel("AWS re:Invent 2026", "Na nuvem, o novo usuário", "não é uma pessoa.",
                        chips=("IA", "Cloud"), destaque="Arraste para entender")),

    cena(6.8, topo("A frase da semana", 1, TOTAL)
         + citacao("Precisamos redesenhar as bases do software para a era dos agentes de IA.", 330, 0.8, h=230)
         + legenda('Matt Garman, CEO da AWS, na abertura do re:Invent. Até aqui, disse ele, a tecnologia foi pensada <b>em torno de como pessoas usam software</b>.', 610, 2.2)),

    cena(7.0, topo("Os números", 2, TOTAL)
         + numero(300, sufixo=" mil", tamanho=200, top=300)
         + f'<div {fade(1.2)} class="bold" style="position:absolute;left:80px;top:520px;width:920px;font-size:38px;line-height:1.25;">organizações já rodam modelos de IA no Amazon Bedrock.</div>'
         + bloco('No serviço de agentes da AWS, o 3º trimestre teve <b>o dobro de agentes</b> criados dos três trimestres anteriores somados.', 680, 2.0, h=170)
         + legenda('E a AWS diz instalar um chip de IA a cada 14 segundos.', 890, 2.8)),

    cena(6.4, topo("Por que importa", 3, TOTAL)
         + titulo('Agente não clica. <span class="accent">Chama API.</span>')
         + bloco('Ele faz milhares de pedidos, sem pausa, com as permissões que alguém deu a ele. A nuvem precisa medir, limitar e auditar isso <b>como se fosse um usuário</b>.', 340, 0.9, h=210)
         + legenda('Por isso boa parte dos anúncios foi sobre controle: limites de gasto, identidade e regras para agentes.', 610, 2.2)),

    cena(5.6, topo("Na prática", 4, TOTAL)
         + titulo('O que isso muda <span class="accent">para quem usa.</span>')
         + lista_check(["Agente precisa de identidade própria, não da sua senha",
                        "Permissão mínima para cada tarefa",
                        "Limite de gasto antes de ligar"],
                       top=440, passo=150, t0=0.8, dt=1.0)),

    cena(5.0, fechamento('Quantos agentes já usam <span class="accent">a sua conta hoje?</span>',
                         fontes="Amazon (re:Invent 2026, 01/12) · Calcalist · Seoul Economic Daily")),
]
build(cenas, os.path.join(PASTA, "post.html"), "A nuvem agora é pensada para agentes")
