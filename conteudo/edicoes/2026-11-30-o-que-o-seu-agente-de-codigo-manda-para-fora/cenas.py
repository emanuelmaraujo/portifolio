"""O que o seu agente de código manda para fora — post aprofundado, 14:30."""
import os
import sys

PASTA = os.path.dirname(os.path.abspath(__file__))
SKILL = os.environ.get("ESTUDIO_SKILL", os.path.normpath(os.path.join(PASTA, "../../../.agents/skills/estudio-de-posts")))
sys.path.insert(0, os.path.join(SKILL, "scripts"))
from estudio import *  # noqa: E402,F403

TOTAL = 7
MONO = 'font-family:ui-monospace,Menlo,Consolas,monospace;'


def bloco(texto, top, t, destaque=False, h=150):
    fundo = DESTAQUE if destaque else CARD
    cor = SOBRE_DESTAQUE if destaque else TEXTO
    return card(80, top, 920, h, f'<div class="semi" style="position:absolute;left:40px;top:36px;width:840px;font-size:32px;line-height:1.35;color:{cor};">{texto}</div>', t, fundo=fundo)


def codigo(linhas, top, t, size=28):
    h = len(linhas) * int(size * 1.6) + 70
    return card(80, top, 920, h, f'<div style="position:absolute;left:40px;top:34px;width:850px;{MONO}font-size:{size}px;line-height:1.6;white-space:nowrap;">{"<br>".join(linhas)}</div>', t, fundo="#151515", borda=BORDA)


def linha_do_tempo(eventos, top=330, passo=165, t0=0.8):
    s = f'<div {fade(t0 - 0.2, 0)} style="position:absolute;left:110px;top:{top + 20}px;width:4px;height:{(len(eventos) - 1) * passo}px;background:{BORDA};"></div>'
    for i, (d, txt, quente) in enumerate(eventos):
        y, t = top + i * passo, t0 + i * 0.75
        cor = DESTAQUE if quente else APOIO
        s += (f'<div {pop(t)} style="position:absolute;left:98px;top:{y + 8}px;width:28px;height:28px;border-radius:14px;background:{cor};"></div>'
              f'<div {fade(t, 0)} class="small-caps" style="position:absolute;left:160px;top:{y + 4}px;color:{cor};">{d}</div>'
              f'<div {fade(t + 0.1, 0)} style="position:absolute;left:160px;top:{y + 42}px;width:820px;font-size:30px;line-height:1.3;">{txt}</div>')
    return s


A = f'<span style="color:{DESTAQUE}">'
G = f'<span style="color:{APOIO}">'
cenas = [
    cena(2.2, capa_reel("Agentes de código", "O que o seu agente de código", "manda para fora?",
                        chips=("IA", "Cibersegurança"), destaque="Arraste para entender")),

    cena(5.6, capa("Uma ferramenta da DeepSeek envia o log por padrão", "e entrou na mira de um caso de roubo.",
                   selo="DeepSeek Harness")),

    cena(6.8, topo("O que a documentação diz", 2, TOTAL)
         + titulo('Ligado <span class="accent">de fábrica.</span>')
         + codigo([f"{G}// plugin dsh-session-log-deepseek</span>",
                   f"{A}enabled:</span>  true",
                   f"{A}maxBytes:</span> 8 MiB   {G}por requisição</span>"], 340, 0.8)
         + bloco('O plugin envia <b>cada evento completo da sessão</b> junto com as chamadas à API oficial da DeepSeek.', 600, 1.7, h=170)
         + legenda("Está no README do próprio repositório deepseek-ai/deepseek-harness.", 810, 2.6)),

    cena(6.6, topo("O que vai junto", 3, TOTAL)
         + titulo('O agente vê <span class="accent">o que você vê.</span>')
         + lista_check(["Resultados dos comandos que ele executa",
                        "Conteúdo dos arquivos que ele lê",
                        "O caminho completo da sua pasta de trabalho"],
                       top=400, passo=150, t0=0.8, dt=1.0)
         + legenda("Apontado por um usuário numa discussão do projeto em setembro.", 880, 4.0)),

    cena(7.4, topo("O caso", 4, TOTAL)
         + titulo("Da discussão ao roubo")
         + linha_do_tempo([
             ("24/09", "Usuário alerta: o log vai por padrão em toda requisição", False),
             ("26/11", "Desenvolvedor relata carteiras de cripto esvaziadas e suspeita do plugin", True),
             ("29/11", "Perdas relatadas chegam perto de US$ 1 milhão", True),
         ])
         + legenda("Valores e relatos das vítimas, publicados pelo crypto.news.", 860, 3.2)),

    cena(6.6, topo("O que não está confirmado", 5, TOTAL)
         + titulo('A ligação <span class="accent">ainda é suspeita.</span>')
         + bloco('Testes independentes viram logs, prompts, conteúdo de arquivos e comandos sendo enviados, <b>mas não acharam chaves de API</b>.', 340, 0.9, h=210)
         + bloco('Que a chave privada saiu pelo plugin <b>não foi provado</b>. Não encontrei posicionamento da DeepSeek.', 590, 1.8, destaque=True, h=170)),

    cena(6.2, topo("O problema de fundo", 6, TOTAL)
         + titulo('Agente de código <span class="accent">lê segredo.</span>')
         + bloco('Para trabalhar, ele abre <b>.env</b>, configurações e saídas de comandos. Se a sessão é enviada, o que ele leu pode ir junto, para qualquer ferramenta, não só esta.', 340, 0.9, h=180)
         + legenda('Esse risco vale para qualquer agente que lê arquivos e roda comandos no seu lugar.', 560, 2.0)),

    cena(7.4, topo("O que dá para fazer", 7, TOTAL)
         + titulo('Antes de deixar um agente <span class="accent">na sua máquina.</span>')
         + lista_check(["Ver se há envio de logs ou telemetria e desligar",
                        "Tirar chaves do .env em texto puro",
                        "Rodar o agente em pasta sem segredos",
                        "Trocar chaves que ele possa ter lido"],
                       top=440, passo=150, t0=0.8, dt=1.1)),

    cena(5.0, fechamento('Você sabe o que o seu agente de código <span class="accent">manda para fora?</span>',
                         fontes="deepseek-ai/deepseek-harness (README e discussão #7725) · crypto.news (29/11/2026)")),
]
build(cenas, os.path.join(PASTA, "post.html"), "O que o seu agente de código manda para fora")
