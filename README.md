# Elemental Dungeon Survivors 3D — versão PC

Roguelike 3D em HTML, configurado para PC: 1920x1080 em tela cheia, render interno em 720p
com qualidade adaptativa e limite de 60 FPS. O three.js vem junto na pasta `lib/`,
então o jogo roda sem depender de CDN.

## Jogar no navegador (GitHub Pages)
1. Envie todos os arquivos deste zip para um repositório novo (branch `main`).
2. Em **Settings → Pages**, em *Source*, escolha **GitHub Actions**.
3. A action **Publicar no GitHub Pages** roda sozinha; o link aparece na aba **Actions**.

## Gerar o .exe para Windows
A cada envio para `main`, a action **Gerar .exe para Windows** cria o instalador do jogo para Windows.
Baixe em **Actions → (última execução) → Artifacts → Instalador-Elemental-Dungeon-Survivors**.

Para gerar no seu próprio PC (precisa do Node.js 20):
```
npm install
npm start       # testa o jogo numa janela
npm run dist    # cria os .exe na pasta dist/
```

## Controles da janela
- **F11**: alterna tela cheia
- **Esc**: sai da tela cheia
