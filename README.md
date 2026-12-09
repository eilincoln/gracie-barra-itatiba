# 🥋 SITE INSTITUCIONAL — GRACIE BARRA ITATIBA

> [!NOTE]
> **Projeto Front-end para cliente real:** site institucional da **Gracie Barra Itatiba**, escola de Jiu-Jitsu e defesa pessoal no Jardim Galetto, em Itatiba/SP. Ele substitui a página de "link na bio" que a escola usava no Instagram por um site próprio, com domínio `.com.br`, pensado para um único objetivo: levar o visitante a **agendar a aula experimental grátis pelo WhatsApp**.

Site de 7 páginas feito em **HTML, CSS e JavaScript puros**, sem framework e sem etapa de build. A identidade visual segue o padrão da rede Gracie Barra (vermelho, azul-marinho e preto), com fotos reais da escola, dos alunos e do professor. Todo o conteúdo que muda com frequência (horários, planos, contatos) fica em **um único arquivo de dados**, para a escola atualizar sem mexer no layout.

---

## 🌐 Demonstração do Projeto

- **Site no ar:** [https://graciebarraitatiba.com.br](https://graciebarraitatiba.com.br)

<div align="center">
  <table>
    <tr>
      <td align="center" width="65%">
        <b>💻 Página inicial (Desktop)</b><br><br>
        <img src="./docs/preview-desktop.jpg" alt="Página inicial do site da Gracie Barra Itatiba no desktop" width="100%">
      </td>
      <td align="center" width="35%">
        <b>📱 Grade de horários (Mobile)</b><br><br>
        <img src="./docs/preview-mobile.png" alt="Grade de horários com abas por dia no celular" width="100%">
      </td>
    </tr>
  </table>
</div>

---

## 🚀 Stack Tecnológica e Decisões de Engenharia

O projeto foi pensado para ser leve, rápido no celular (de onde vem quase todo o público do Instagram) e fácil de manter por quem não é programador:

- **HTML5 semântico, CSS3 e JavaScript puro (Vanilla JS):** zero dependências e zero build. O site é servido como arquivos estáticos e carrega rápido mesmo em 4G.
- **Dados separados da apresentação:** WhatsApp, endereço, grade semanal, planos e nota do Google ficam em `assets/js/dados.js`. A grade, os cartões de planos, os preços e os links são gerados a partir desse arquivo.
- **Menu e rodapé compartilhados via JS:** `layout.js` monta o cabeçalho e o rodapé das 7 páginas a partir de uma única lista de páginas, sem repetir HTML e marcando a página atual.
- **Design Tokens no `:root`:** cores da marca, tipografia (Barlow + Lato) e espaçamentos centralizados em `variables.css`.
- **Imagens otimizadas em WebP:** fotos convertidas e com `loading="lazy"`. Só a imagem de compartilhamento ficou em JPG, para garantir a prévia no WhatsApp.
- **SEO local:** dados estruturados **JSON-LD** (`SportsActivityLocation` / `LocalBusiness`), Open Graph para prévia em redes sociais, `canonical`, `sitemap.xml` e `robots.txt`.
- **PWA básico:** `site.webmanifest` com ícones para "Adicionar à tela inicial", além de favicon e apple-touch-icon.
- **Acessibilidade e animações responsáveis:** animações de entrada com `IntersectionObserver` que respeitam `prefers-reduced-motion`, textos alternativos descritivos nas fotos e lightbox com o elemento nativo `<dialog>`.
- **Deploy no GitHub Pages** com domínio próprio `.com.br` (registro DNS no Registro.br) e HTTPS.

---

## 📝 Funcionalidades em Destaque

### 🗓️ Horários e Planos

- **Grade semanal gerada por dados:** no desktop, tabela completa de segunda a sábado. No celular, **abas por dia**, que já abrem no dia de hoje.
- **Legenda por modalidade:** Kids, Adulto, Defesa Pessoal e BarraFit, com as mesmas cores do flyer oficial da escola.
- **Cartões de planos automáticos:** valores formatados em Real (`Intl`/`toLocaleString`), selo de "Melhor custo" e plano familiar calculados a partir do arquivo de dados.

### 📲 Conversão pelo WhatsApp

- **Botões de agendamento em todo o site,** com mensagem pronta e diferente para cada contexto (turma kids, adulto, primeira aula etc.).
- **Botão flutuante do WhatsApp** sempre visível.
- **Página "Primeira aula"** respondendo às dúvidas de quem nunca treinou: o que levar, como funciona a aula experimental e que o kimono é emprestado.

### ✨ Experiência e Prova Social

- **Nota do Google em destaque** no topo, com link para as avaliações.
- **Contadores animados** e elementos que entram suavemente ao rolar a página.
- **Galeria com foto ampliada (lightbox)** e fotos reais do tatame, das turmas e das competições.
- **Página 404 personalizada** e mapa com fallback: enquanto o mapa incorporado não está configurado, aparece um cartão com foto e botão para o Google Maps.

---

## 📁 Estrutura do Projeto

```
├── index.html            # Início
├── escola.html           # A escola (estrutura, valores, galeria)
├── aulas.html            # Modalidades
├── horarios.html         # Grade semanal e planos
├── professor.html        # Sobre o professor
├── primeira-aula.html    # Guia da aula experimental
├── contato.html          # Endereço, mapa e WhatsApp
├── 404.html
├── assets/
│   ├── css/              # variables.css (tokens) e style.css
│   ├── js/
│   │   ├── dados.js      # ✏️ único arquivo para atualizar conteúdo
│   │   ├── layout.js     # menu e rodapé de todas as páginas
│   │   └── main.js       # grade, planos, animações e lightbox
│   ├── images/           # fotos em WebP
│   └── icons/            # favicon e ícones do PWA
├── sitemap.xml · robots.txt · site.webmanifest · CNAME
```

---

## ⚙️ Como Executar o Projeto Localmente

```bash
# 1. Clone o repositório
git clone https://github.com/eilincoln/gracie-barra-itatiba.git
cd gracie-barra-itatiba

# 2. Suba um servidor local (não precisa instalar nada)
python3 -m http.server 8000

# 3. Abra no navegador
# http://localhost:8000
```

> Também funciona com a extensão **Live Server** do VS Code.

---

## 👨‍💻 Autor

Desenvolvido por **Lincoln Berto**.

- **LinkedIn:** [https://www.linkedin.com/in/lincoln-berto/](https://www.linkedin.com/in/lincoln-berto/)
- **GitHub:** [https://github.com/eilincoln](https://github.com/eilincoln)
- **Portfólio:** [https://eilincoln.com.br](https://eilincoln.com.br)
