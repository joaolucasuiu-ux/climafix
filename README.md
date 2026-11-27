# 🌍 ClimaPlay | Entendendo o Fenômeno El Niño

O **ClimaPlay** é uma plataforma web educacional interativa desenvolvida para apresentar videoaulas de climatologia com **transcrição sincronizada em tempo real**, permitindo que o estudante acompanhe a explicação e navegue diretamente para trechos específicos do vídeo.

---

## ✨ Funcionalidades

- **Player de Vídeo Customizado:** Controles construídos do zero em HTML, CSS e JavaScript (sem depender da interface nativa do navegador), incluindo botão de Play/Pause/Recomeçar, contador de tempo com precisão em centésimos (`MM:SS:CC`) e barra de progresso interativa com suporte a clique, arrasto (*Pointer Events*) e navegação via teclado (`Setas Esquerda/Direita`).
- **Transcrição Interativa e Sincronizada:** Painel lateral com a transcrição completa da aula dividida por blocos de tempo (`data-time`). Conforme o vídeo avança, a fala correspondente recebe destaque visual e o painel rola automaticamente.
- **Navegação por Fala:** Ao clicar em qualquer parágrafo da transcrição, o vídeo salta instantaneamente para o segundo exato daquela explicação.
- **Design Responsivo:** Layout em CSS Grid que se adapta tanto a telas desktop quanto a dispositivos móveis.

---

## 🚀 Como Rodar o Projeto

1. **Clone ou baixe este repositório:**
   ```bash
   git clone [https://github.com/joaolucasuiu-ux/climafix.git](https://github.com/joaolucasuiu-ux/climafix.git)
