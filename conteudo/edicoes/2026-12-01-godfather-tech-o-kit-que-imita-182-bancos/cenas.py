"""Godfather Tech: o kit que imita 182 bancos — post aprofundado, 14:30."""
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


def tres_numeros(itens, top=340, t0=0.6):
    s = ""
    for i, (n, rot) in enumerate(itens):
        y, t = top + i * 190, t0 + i * 0.6
        s += (f'<div {fade(t)} class="serif accent" style="position:absolute;left:80px;top:{y}px;font-size:150px;line-height:1;"><span {conta(t, 1.2, 0, n)}>{n}</span></div>'
              f'<div {fade(t + 0.3, 0)} class="bold" style="position:absolute;left:400px;top:{y + 50}px;width:600px;font-size:36px;line-height:1.2;">{rot}</div>')
    return s


def capacidades(itens, top=330, t0=0.7):
    s = ""
    for i, (nome, ex) in enumerate(itens):
        y, t = top + i * 120, t0 + i * 0.5
        s += card(80, y, 920, 104,
                  f'<div class="bold" style="position:absolute;left:32px;top:18px;width:850px;font-size:30px;">{nome}</div>'
                  f'<div style="position:absolute;left:32px;top:60px;width:850px;font-size:23px;color:{APOIO};">{ex}</div>', t)
    return s


cenas = [
    cena(2.2, capa_reel("Golpes no Android", "Um só kit de golpe consegue imitar", "182 bancos.",
                        chips=("Cibersegurança", "Android"), destaque="Arraste para entender")),

    cena(7.0, topo("O achado", 1, TOTAL)
         + tres_numeros([(182, "bancos imitados"), (56, "países e territórios"), (38, "plataformas de cripto e pagamento")])
         + legenda('A CloudSEK encontrou uma pasta exposta com os arquivos de desenvolvimento do kit (relatório de 26/11).', 930, 2.6)),

    cena(6.4, topo("Antes de tudo", 2, TOTAL)
         + titulo('Catálogo <span class="accent">não é vítima.</span>')
         + bloco('Os 182 bancos são as telas que o kit <b>consegue imitar</b>. O próprio relatório diz que isso não significa que esses bancos ou clientes foram atacados.', 340, 0.9, h=210)
         + legenda('O Brasil não aparece no texto do relatório. A lista completa está só em imagens.', 600, 2.2)),

    cena(6.6, topo("Como chega", 3, TOTAL)
         + titulo('Não vem da loja. <span class="accent">Vem de um link.</span>')
         + bloco('Páginas falsas com tema de vídeo adulto, namoro, streaming ou apostas, ou se passando por Chrome e Google Play.', 440, 0.9, h=170)
         + bloco('Algumas pedem para <b>ignorar o aviso de segurança</b> e instalar com o celular <b>em modo avião</b>.', 640, 1.7, destaque=True, h=170)),

    cena(7.4, topo("O que ele faz", 4, TOTAL)
         + titulo("Controle total do aparelho")
         + capacidades([("Tela falsa por cima do app do banco", "captura login, senha, código e frase de recuperação"),
                        ("Leitura de SMS e notificações", "intercepta o código de verificação"),
                        ("Captura do PIN e do padrão de desbloqueio", "e da senha de pagamento"),
                        ("Controle remoto com tela preta", "o golpista opera enquanto você vê “atualização”"),
                        ("Busca na galeria", "lê fotos de cartão e documento")])),

    cena(6.2, topo("A chave de tudo", 5, TOTAL)
         + titulo('A permissão de <span class="accent">Acessibilidade.</span>')
         + bloco('Ela existe para ajudar quem precisa de leitor de tela. Nas mãos de um app malicioso, ela <b>lê e toca tudo</b> no lugar do usuário.', 340, 0.9, h=210)
         + legenda('Por isso o relatório recomenda dar Acessibilidade só quando o app claramente precisa.', 600, 2.2)),

    cena(7.0, topo("O que dá para fazer", 6, TOTAL)
         + titulo('No seu celular <span class="accent">e no da família.</span>')
         + lista_check(["Instalar app só pela loja oficial",
                        "Nunca ignorar aviso de segurança para instalar",
                        "Revisar quem tem permissão de Acessibilidade",
                        "Desconfiar de “atualização” com tela preta"],
                       top=340, passo=150, t0=0.8, dt=1.1)),

    cena(5.6, topo("Para quem defende", 7, TOTAL)
         + titulo('O sinal está <span class="accent">no comportamento.</span>')
         + bloco('A recomendação aos bancos: cruzar sinais de controle remoto, compartilhamento de tela e uso estranho de Acessibilidade com o risco da transação.', 440, 0.9, h=210)),

    cena(5.0, fechamento('Você sabe quais apps têm Acessibilidade <span class="accent">no seu celular?</span>',
                         fontes="CloudSEK, “182 Banks, 38 Crypto Platforms, One Toolkit” (26/11/2026) · The Hacker News")),
]
build(cenas, os.path.join(PASTA, "post.html"), "Godfather Tech: o kit que imita 182 bancos")
