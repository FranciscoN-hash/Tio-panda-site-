# Sequência cinematográfica (`#expedicao`)

Cenas em tela cheia, título gigante e **a rolagem controla tudo**: troca de cena (fusão + zoom lento), entrada/saída dos títulos linha a linha e, se houver, o frame do vídeo. Referência: sites "cinematográficos" em que imagem, transição e texto andam junto com o scroll.

## Como funciona
- `src/components/sections/Cinematic/Cinematic.tsx`: uma seção alta (85 svh por cena + 1 tela) com um palco `sticky`. Nada de pin do GSAP: o palco simplesmente fica fixo enquanto a seção rola.
- `Cinematic.animation.ts`: **uma timeline** (1 unidade por cena) ligada ao scroll com `scrub`. Usa o mesmo Lenis/ScrollTrigger do site (sem segunda instância).
- `src/config/cinema.ts`: **fonte única das cenas** (textos, imagem, foco da imagem no desktop/celular, cor, vídeo opcional, CTA). Para mudar o filme, edite só esse arquivo.
- Cena 3D global: a seção tem estado próprio (`cinema` em `scene/sceneStates.ts`): o panda sai de cena e as partículas esmaecem enquanto as cenas cobrem a tela.
- Acessibilidade: com `prefers-reduced-motion`, as cenas aparecem empilhadas, sem pin e sem scrub. O título de cada cena é um `h2`.

## Trocar foto por vídeo (scrub pelo scroll)
Em `cinema.ts`, na cena desejada:
```ts
video: { mp4: '/videos/cena-proteger.mp4', webm: '/videos/cena-proteger.webm' },
```
A foto vira *poster* (aparece até o vídeo carregar). O scroll define o frame: rolar para baixo avança, para cima volta.

Para manter um vídeo em loop enquanto a cena está ativa, use:
```ts
video: { mp4: '/videos/hero-panda.mp4', loop: true },
```
O vídeo pausa ao sair da cena e volta a tocar ao retornar. Com movimento reduzido, permanece a arte estática da cena.

Para reunir vários personagens em uma cena, use `videoGroup` com o caminho do vídeo, poster e texto alternativo de cada personagem. Os vídeos são exibidos lado a lado, pausam fora da cena e os posters continuam disponíveis com movimento reduzido.

**Codificação (importante):** para o scrub ficar suave, **todo frame precisa ser keyframe** (`-g 1`). Mantenha 3 a 6 s por cena.
```bash
# MP4 (H.264)
ffmpeg -i entrada.mp4 -an -vf "scale=1920:-2,fps=24" -c:v libx264 -g 1 -crf 23 -pix_fmt yuv420p -movflags +faststart public/videos/cena-proteger.mp4
# WebM (VP9)
ffmpeg -i entrada.mp4 -an -vf "scale=1920:-2,fps=24" -c:v libvpx-vp9 -g 1 -b:v 2M -pix_fmt yuv420p public/videos/cena-proteger.webm
```
Para celular, considere uma versão 720p. Vídeo all-intra é pesado: se um arquivo passar de ~6 MB, encurte a cena ou reduza a resolução.

## Imagem das cenas
A abertura **Projeto Tio Panda** usa a imagem fornecida pelo cliente (`images/characters/panda-expedicao.jpg`) em tela cheia. A missão **Proteger** usa `/videos/hero-panda.mp4` em loop, com a arte oficial do mascote (`images/brand/panda-mascote.webp`) como poster/fallback. As missões **Prevenir** e **Salvar** usam seus respectivos posters enquanto os vídeos carregam e quando o movimento reduzido está ativo.

Para usar outra arte recortada com fundo transparente, troque `art.src`; para uma imagem em tela cheia, use `image` com `src`, `alt` e `position` em `config/cinema.ts`.
Fotos com crianças só com autorização (de costas ou de longe); fotos com marca d'água de terceiros ou logos de patrocinadores precisam de liberação.

## Roteiro de cenas para gerar com IA (image-to-video)
Gere a partir da **arte do mascote** (ou de outra imagem autorizada). Peça movimento de câmera lento, sem texto na imagem, 16:9 (e 9:16 para celular), 24 fps. Mantenha o mascote fiel à arte oficial.

| Cena | Prompt-base |
|---|---|
| 1. O conhecimento certo muda a forma de agir | "Dolly-in lento no panda explorador de chapéu verde e colete, em uma clareira de mata, luz dourada entre as folhas, partículas flutuando, profundidade de campo rasa, cinematográfico" |
| 2. Proteger | "Câmera deslizando entre folhagem verde, o panda observando a natureza, névoa leve ao amanhecer, tons verdes" |
| 3. Prevenir | "Câmera orbitando devagar o panda com a prancheta de checklist, ambiente azulado e calmo, luz lateral suave" |
| 4. Salvar | "Close lento no panda com um kit de primeiros socorros, tom vermelho sutil, foco suave, sem imagens chocantes" |
| 5. Educação que protege | "Plano aberto do panda de frente, luz de fim de tarde, partículas douradas no ar, câmera recuando devagar" |

Cuidados: o tom da marca é educativo e **nunca alarmista**; sem promessas de certificação.
