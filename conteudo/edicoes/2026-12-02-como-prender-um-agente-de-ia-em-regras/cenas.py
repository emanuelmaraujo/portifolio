"""Como prender um agente de IA em regras — post aprofundado, 14:30."""
import os
import sys

PASTA = os.path.dirname(os.path.abspath(__file__))
SKILL = os.environ.get("ESTUDIO_SKILL", os.path.normpath(os.path.join(PASTA, "../../../.agents/skills/estudio-de-posts")))
sys.path.insert(0, os.path.join(SKILL, "scripts"))
from estudio import *  # noqa: E402,F403

TOTAL = 7


def bloco(texto, top, t, destaque=False, h=150):
    fundo = DESTAQUE if destaque else CARD
    cor = SOBRE_DESTAQUE if destaque else TEXTO
    return card(80, top, 920, h, f'<div class="semi" style="position:absolute;left:40px;top:36px;width:840px;font-size:32px;line-height:1.35;color:{cor};">{texto}</div>', t, fundo=fundo)


def lado(titulo_a, texto_a, titulo_b, texto_b, top, t):
    s = card(80, top, 445, 300, f'<div class="small-caps" style="position:absolute;left:30px;top:30px;color:{APOIO};">{titulo_a}</div><div class="semi" style="position:absolute;left:30px;top:80px;width:385px;font-size:30px;line-height:1.35;">{texto_a}</div>', t)
    s += card(555, top, 445, 300, f'<div class="small-caps" style="position:absolute;left:30px;top:30px;color:{SOBRE_DESTAQUE};">{titulo_b}</div><div class="semi" style="position:absolute;left:30px;top:80px;width:385px;font-size:30px;line-height:1.35;color:{SOBRE_DESTAQUE};">{texto_b}</div>', t + 0.8, fundo=DESTAQUE)
    return s


cenas = [
    cena(2.2, capa_reel("Agentes de IA", "Pedir com educação ao agente", "não é controle.",
                        chips=("IA", "Segurança"), destaque="Arraste para entender")),

    cena(5.6, capa("Como garantir que um agente de IA siga as regras", "e não só que ele tente.", selo="AWS re:Invent 2026")),

    cena(6.8, topo("O problema", 2, TOTAL)
         + titulo('Instrução no prompt <span class="accent">é sugestão.</span>')
         + lado("No prompt", "“Não aprove reembolso acima de R$ 500.” O modelo costuma obedecer. Costuma.",
                "Numa regra", "O pedido acima de R$ 500 é barrado antes de executar. Sempre.", 340, 0.9)
         + legenda('Modelo de linguagem é probabilístico. Regra de negócio não pode ser.', 690, 2.6)),

    cena(6.6, topo("A aposta da AWS", 3, TOTAL)
         + titulo('AWS Greenlight <span class="accent">(em prévia).</span>')
         + bloco('Um serviço de <b>raciocínio automatizado</b> para manter agentes “dentro dos limites e na tarefa”.', 340, 0.9, h=170)
         + bloco('Você escreve a regra em linguagem natural; ela vira uma <b>regra determinística</b>, verificada a cada ação.', 540, 1.7, destaque=True, h=170)),

    cena(6.6, topo("O outro limite", 4, TOTAL)
         + titulo('Agente também <span class="accent">gasta dinheiro.</span>')
         + bloco('O Bedrock Gateway (prévia fechada) permite definir <b>limite de gasto em dólar</b> por usuário, grupo ou papel de acesso.', 340, 0.9, h=170)
         + legenda('Um agente em loop chamando modelo caro vira fatura antes de virar alerta.', 570, 2.0)),

    cena(6.2, topo("A ideia por trás", 5, TOTAL)
         + titulo('Confiança <span class="accent">em camadas.</span>')
         + bloco('A AWS chama de “trust in depth”: várias barreiras independentes, como em defesa em profundidade. Nenhuma confia só no bom comportamento do modelo.', 340, 0.9, h=210)
         + legenda('“Para usar bem, você precisa confiar neles sem apreensão.” Matt Garman, CEO da AWS.', 610, 2.2)),

    cena(7.4, topo("Sem esperar produto novo", 6, TOTAL)
         + titulo('O que dá para aplicar <span class="accent">hoje.</span>')
         + lista_check(["Regra crítica no código, não só no prompt",
                        "Aprovação humana para ações de escrita",
                        "Identidade e permissão mínima por agente",
                        "Limite de gasto e registro de cada ação"],
                       top=440, passo=150, t0=0.8, dt=1.1)),

    cena(5.6, topo("O que fica", 7, TOTAL)
         + titulo('O modelo decide. <span class="accent">A regra limita.</span>')
         + card(80, 450, 920, 150, f'<div class="serif" style="position:absolute;left:40px;top:44px;width:840px;font-size:54px;line-height:1.08;color:{SOBRE_DESTAQUE};">A segurança sai do prompt.</div>', 0.9, fundo=DESTAQUE)
         + legenda('Quanto mais autonomia o agente ganha, mais as barreiras precisam ficar fora dele.', 650, 2.0)),

    cena(5.0, fechamento('Seus agentes seguem regras <span class="accent">ou sugestões?</span>',
                         fontes="Amazon (re:Invent 2026, 01/12) · Calcalist")),
]
build(cenas, os.path.join(PASTA, "post.html"), "Como prender um agente de IA em regras")
