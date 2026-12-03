"""O Gemini já está no seu Gmail — post leve, 09:30."""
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


def caminho(passos, top, t0=0.8):
    s = ""
    for i, p in enumerate(passos):
        y, t = top + i * 100, t0 + i * 0.5
        s += card(80, y, 920, 84, f'<div class="serif accent" style="position:absolute;left:28px;top:12px;font-size:52px;line-height:1;">{i + 1}</div><div class="semi" style="position:absolute;left:90px;top:24px;width:800px;font-size:30px;">{p}</div>', t)
    return s


cenas = [
    cena(2.2, capa_reel("Gmail", "A IA do Google já vem ligada", "no seu Gmail.",
                        chips=("IA", "Privacidade"), destaque="Arraste para entender")),

    cena(6.4, topo("Desde 10/11", 1, TOTAL)
         + titulo('Ligado <span class="accent">por padrão.</span>')
         + bloco('<b>Resumo com IA</b> no topo das conversas longas e <b>“Me ajude a escrever”</b> para redigir e-mails.', 340, 0.8, h=170)
         + bloco('Vale para contas Google pessoais e do Workspace, de maiores de 18 anos, com os recursos inteligentes ativos.', 540, 1.6, h=170)
         + legenda('Na Europa, no Reino Unido, na Suíça e no Japão, esses recursos começam desligados.', 760, 2.4)),

    cena(6.4, topo("O que isso significa", 2, TOTAL)
         + titulo('A IA lê a conversa <span class="accent">para resumir.</span>')
         + bloco('Na página de ajuda, o Google diz: com os recursos inteligentes ligados, seus dados <b>“podem ser usados para melhorar esses recursos”</b>.', 340, 0.9, h=210)
         + legenda('Não é bom nem ruim por si só. É uma escolha, e vale saber que ela existe.', 600, 2.2)),

    cena(7.2, topo("Onde fica", 3, TOTAL)
         + titulo('Para desligar <span class="accent">no computador.</span>')
         + caminho(["Engrenagem › Ver todas as configurações",
                    "Aba Geral › Recursos inteligentes",
                    "Desmarque a opção do Gmail, Chat e Meet",
                    "Salve as alterações no fim da página"], 340)
         + legenda('Atenção: isso desliga também outras ajudas, como revisão e escrita assistida.', 760, 2.6)),

    cena(5.8, topo("Na empresa", 4, TOTAL)
         + titulo('Quem decide é <span class="accent">o administrador.</span>')
         + bloco('No Workspace, o admin pode ligar ou desligar o Gemini no Gmail por unidade ou grupo, no Admin Console.', 440, 0.9, h=170)
         + legenda('Se a empresa tem regra sobre IA e e-mail, vale conferir essa configuração agora.', 660, 2.0)),

    cena(5.0, fechamento('Você deixa a IA <span class="accent">ler sua caixa de entrada?</span>',
                         fontes="Google Workspace Updates (10/11/2026) · Ajuda do Gmail")),
]
build(cenas, os.path.join(PASTA, "post.html"), "O Gemini já está no seu Gmail")
