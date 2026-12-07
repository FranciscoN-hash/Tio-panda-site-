# ASSETS

Todos convertidos para WebP (máx. 2400 px) e renomeados por conteúdo. Originais ficam fora do repo.

| Arquivo | Conteúdo | Uso planejado | Status |
|---|---|---|---|
| images/brand/logo-tio-panda.webp | Logo com faixa "Segurança \| Saúde \| Meio Ambiente" | Header, rodapé, OG | Pedir SVG |
| images/studio/estudio-frontal-jiboias.webp | Retrato frontal, jiboias nos ombros, fundo verde | **Hero** (desktop) | OK |
| images/studio/estudio-olhar-lateral.webp | Perfil olhando para cima, fundo verde | Ato Proteger | OK |
| images/studio/estudio-jiboia-elevada.webp | Perfil com jiboia elevada, fundo marrom | Transição / Sobre | OK |
| images/studio/estudio-costas-logo.webp | Costas com mascote da camisa, horizontal | Fechamento / CTA | OK |
| images/campo/workshop-jiboia-crianca.webp | Workshop com criança | Formatos | **Menor identificável: autorização** |
| images/campo/escola-itapetininga.webp | Palestra, plateia de costas | Prova social | Menores de costas, revisar |
| images/campo/escola-rural-sem-medo.webp | Palestra em pátio | Prova social | Marca d'água de terceiro; menores de frente |
| images/campo/costas-jiboia-plateia.webp | Costas da camisa, plateia | Formatos | Menores, revisar |
| images/campo/mascote-panda-sala.webp | Mascote e apresentador | Formatos (Personagem) | OK |
| images/campo/batalha-zoonoses-praca-1.webp | Ação pública, banner com patrocinadores | Prova social | **Fantasias de terceiros + logos** |
| images/campo/batalha-zoonoses-praca-2.webp | Ação pública, banner com patrocinadores | Prova social | Logos de patrocinadores |
| videos/campo-shopping-mascotes.mp4 | 540 px, 3,8 MB, sem áudio | Prova social (opcional) | Autorização |
| videos/campo-shopping-mascotes-poster.jpg | Poster frame | Poster do vídeo | |

Pasta `models/`, `textures/`, `fonts/`, `icons/` aguardam: GLB do mascote/jiboia, texturas de folha, fontes licenciadas e ícones SVG.


---

## Especificação do GLB do Tio Panda (para animação completa)

O 3D atual do mascote é uma solução 2.5D temporária (arte oficial em plano). Aceno, piscar e movimento de cabeça reais dependem de um **GLB rigado**. Ao colocar `public/models/panda.glb` e ativar `NEXT_PUBLIC_PANDA_GLB=true`, a cena o usa automaticamente.

- **Fidelidade:** idêntico ao mascote oficial (cabeça, olhos castanhos, manchas, focinho, orelhas, chapéu verde com folha, colete e bolsos). Não redesenhar.
- **Formato:** GLB (glTF 2.0), texturas embutidas, idealmente até ~5 MB (Draco/Meshopt opcional), pés na origem, de frente para +Z.
- **Rig:** esqueleto com osso de cabeça cujo nome contenha `Head` (ou `Cabeca`). Ossos de olhos/pálpebras opcionais para piscar.
- **Clipes (nomes):** `Idle` (respiração em loop, obrigatório) e `Wave` (aceno de uma mão, uma vez, ~1,5 s). Opcionais: `Blink`, `Hello`.
- **Materiais:** PBR simples (base color + normal), sem luzes embutidas.
- **Opcional futuro:** jiboia no pescoço como objeto separado, para a cena de "Animais".


---

## Decisão do cliente: fotos de estúdio com animais fora de uso
As quatro fotos `images/studio/*` (apresentador com jiboias) **não são mais usadas** no site (sequência cinematográfica e fundo do Contato). Os arquivos continuam em `public/images/studio/` e podem ser apagados para reduzir o tamanho do repositório. A sequência usa a arte do mascote (ver `docs/CINEMA.md`).
