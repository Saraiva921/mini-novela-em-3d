# mini-novela-em-3d

Novelinhas de frutas em 3D (vertical 9:16) feitas no navegador com Three.js.

## Égua, Mana! — Ep. 2: O Segredo da Rede

- `egua-mana-ep2/index.html` — o episódio em 3D: abra no navegador e aperte play (8 cenas, legendas, textos na tela, música, efeitos e vozes do navegador).
- `egua-mana-ep2/Egua Mana Ep2 - O Segredo da Rede (3D).mp4` — vídeo 720×1280, 58 s, com textos na tela, música e efeitos (sem vozes nem legendas de fala).
- `egua-mana-ep2/Egua Mana Ep2 - falas.srt` — legendas das 12 falas para importar no CapCut e gerar as vozes.

## Gravar o vídeo de novo

Precisa de Node e ffmpeg.

```bash
cd ferramentas && npm install && npx playwright install chromium
```

```bash
npm run quadros
```

```bash
npm run video
```
