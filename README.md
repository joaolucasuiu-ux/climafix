# 🌍 ClimaPlay | Entendendo o Fenômeno El Niño

O **ClimaPlay** é uma plataforma web educacional interativa desenvolvida para apresentar videoaulas de climatologia com **transcrição sincronizada em tempo real**, permitindo que o estudante acompanhe a explicação e navegue diretamente para trechos específicos do vídeo.

---

## ✨ Funcionalidades

- **Player de Vídeo Customizado:** Controles construídos do zero em HTML, CSS e JavaScript, incluindo botão de Play/Pause/Recomeçar, contador de tempo no formato `MM:SS:CC` e barra de progresso interativa com suporte a clique, arrasto e navegação por teclado.
- **Transcrição Interativa e Sincronizada:** Painel lateral com a transcrição completa da aula dividida por blocos de tempo (`data-time`). Conforme o vídeo avança, a fala correspondente recebe destaque visual e o painel rola automaticamente.
- **Navegação por Fala:** Ao clicar em qualquer trecho da transcrição, o vídeo salta diretamente para o ponto correspondente da explicação.
- **Design Responsivo:** Layout que se adapta tanto a telas desktop quanto a dispositivos móveis.
  
- ## 🧩 Principais Desafios

1. **Converter segundos em `MM:SS:CC`:** Transformar o tempo contínuo do vídeo em minutos, segundos e centésimos de segundo com formatação fixa (`00:00:00`) para que o cronômetro avance de forma legível e estável sem ficar "tremendo" na tela.
2. **Sincronizar a fala com o vídeo sem pesar a máquina:** Manter a transcrição acompanhando o vídeo em tempo real e destacar o trecho ativo sem sobrecarregar o navegador com loops pesados ou atualizações desnecessárias quando o vídeo está parado.
3. **Rolar só o painel:** Fazer a rolagem automática acontecer apenas dentro do painel da transcrição, sem arrastar a página inteira junto e mantendo o player visível na tela.

---

## 🚀 Como Rodar o Projeto

1. **Clone ou baixe este repositório:**
   ```bash
   git clone [https://github.com/joaolucasuiu-ux/climafix.git](https://github.com/joaolucasuiu-ux/climafix.git)
