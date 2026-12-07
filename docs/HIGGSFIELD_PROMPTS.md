# HIGGSFIELD_PROMPTS

> Estes prompts são **textos para você rodar no Higgsfield** (https://higgsfield.ai/). Eu não gero vídeo daqui.
> Consistência: sempre enviar como imagem de referência as fotos de estúdio (`studio/estudio-frontal-jiboias.webp`) e o logo, para manter rosto, chapéu com dentes de jacaré e camisa. Confirmar com o cliente o uso da imagem dele em IA generativa.
> Negativos em todos: sem texto, sem logos inventados, sem crianças identificáveis, sem violência ou cobra em ataque.

| ID | Cena | Prompt | Câmera | Dur. | Prop. | Res. | Uso | Arquivo |
|---|---|---|---|---|---|---|---|---|
| H1 | Hero loop | Cinematic portrait of the man in the reference photo, explorer hat with crocodile teeth, calm boa constrictor resting on his shoulders, dark rainforest at dusk, warm amber rim light, floating fireflies, shallow depth of field, subtle breathing and slow head turn toward camera, photoreal, 35mm film | Dolly-in lento, 6% | 6 s, loop | 16:9 (e 9:16 alternativo) | 1080p | Fundo do Hero (substitui a foto estática em desktop bom) | `hero-loop.mp4` + `hero-loop.webm` + `hero-poster.jpg` |
| H2 | Transição floresta | Slow push-through dense rainforest canopy toward a warm clearing, volumetric light shafts, drifting leaves and fireflies, deep green palette, no people | Push-in contínuo | 5 s | 16:9 | 1080p | Transição Hero → Missões | `trans-floresta.mp4` |
| H3 | Ato Proteger | Macro of a boa constrictor scales and eye catching amber light, dark green background, extremely calm, educational wildlife documentary look | Macro, rack focus | 4 s, loop | 16:9 | 1080p | Fundo do ato Proteger | `ato-proteger.mp4` |
| H4 | Ato Prevenir | Yellow safety helmet on a wooden table under warm light, a hand places it, soft dust particles, blue accent rim light, cinematic still-life | Slider lateral | 4 s, loop | 16:9 | 1080p | Fundo do ato Prevenir | `ato-prevenir.mp4` |
| H5 | Ato Salvar | Red first-aid kit opening on a table, soft red accent light, shallow depth of field, hands wearing blue gloves, calm and professional, no injured person | Push-in curto | 4 s, loop | 16:9 | 1080p | Fundo do ato Salvar | `ato-salvar.mp4` |
| H6 | Fundo ambiente | Abstract dark green bokeh with drifting amber fireflies, seamless loop | Estática | 8 s, loop | 16:9 | 1080p | Fallback leve do fundo 3D | `ambient-loop.mp4` |

Pós-produção: exportar H.264 (CRF 28) + WebM, sem áudio, ≤ 2,5 MB cada, e gerar poster frame. Verificar licença/termos de uso comercial do plano usado no Higgsfield antes de publicar.

---
## Panda 3D animado (hero) — pipeline para trocar o modo "cutout" pelo modelo real

O hero já está pronto para receber `public/models/panda.glb`. Quando `NEXT_PUBLIC_PANDA_GLB=true` e o arquivo existe, o site carrega sozinho o modelo, toca o clipe **Idle** em loop, **acena ao carregar, ao passar o mouse e ao clicar**, e vira o corpo para o cursor. Sem o arquivo, usa a arte do mascote (cutout) com inclinação 3D e cumprimento.

**Requisitos do GLB:** clipes nomeados `Idle` e `Wave` (aceita também `tchau`, `aceno`, `greet`, `hello`); ≤ 3 MB (Draco + texturas WebP 1024); pés no chão; origem no centro.

**Passo a passo**
1. **Arte-base limpa (obrigatório para manter a estrutura exata):** gerar a partir da referência aprovada um *turnaround* do panda, corpo inteiro, pose neutra com braços levemente afastados, fundo cinza liso, vistas frontal, 3/4, lateral e costas, mesma face, chapéu verde com folha, colete oliva. Prompt: *"Character turnaround sheet of the same panda mascot from the reference, full body, neutral A-pose, front, three-quarter, side and back views, plain flat gray background, identical face, hat, vest and proportions, consistent lighting, no text"*.
2. **Imagem → 3D:** Meshy, Tripo ou Hunyuan3D 2 (usar frontal + costas), exportar GLB com textura.
3. **Rig + animações:** auto-rig do próprio Meshy/Tripo, ou Mixamo (humanoide) com "Idle" e "Waving". Exportar GLB com as animações.
4. **Otimizar:** `npx @gltf-transform/cli optimize panda.glb panda.glb --compress draco --texture-compress webp`.
5. Colocar em `public/models/panda.glb`, criar `.env.local` com `NEXT_PUBLIC_PANDA_GLB=true` (há `.env.example`) e rodar. O console (dev) mostra `[tio-panda:panda] clips [...]` para conferir os nomes.

**Alternativa em vídeo (aceno 100% fiel à arte):** Higgsfield image-to-video com o panda sobre fundo verde chroma, *"the panda waves goodbye with its right paw, friendly, subtle head tilt, static camera, solid green background"*, 4 s. Exige shader de chroma key (não implementado).
