# ARCHITECTURE

## Stack (versões fixadas)
Next 15.1.6 (App Router) · React 19 · TypeScript 5.7 · Tailwind 3.4 · three 0.171 · @react-three/fiber 9.0.4 · drei 10.0 · GSAP 3.12 (+ScrollTrigger) · Framer Motion 11 · Lenis 1.1 · lucide-react.
Drei e Framer Motion estão instalados mas ainda não usados; remover se não entrarem na fase 2 (regra "sem dependências desnecessárias").

## Princípios
1. **Um único loop de animação:** Lenis é movido pelo `gsap.ticker` (SmoothScroll.tsx). ScrollTrigger recebe `lenis.on('scroll')`.
2. **Divisão de responsabilidades entre bibliotecas:** GSAP/ScrollTrigger = coreografia de seções e scroll; R3F = cena 3D; Framer Motion = microinterações de UI (fase 2). Nunca duas bibliotecas animando a mesma propriedade.
3. **Limpeza:** cada seção cria um `gsap.context` e chama `ctx.revert()` no unmount.
4. **Degradação progressiva do 3D** (`useGraphicsTier`): sem WebGL, < 4 núcleos, < 4 GB ou `prefers-reduced-motion` → só gradiente CSS. Tela < 768 px → 220 partículas; desktop → 600.
5. **Code splitting:** `components/3d/index.tsx` carrega Experience3D com `dynamic(..., { ssr: false })`. Three/R3F fora do bundle inicial (First Load JS da home: 163 kB).
6. **Conteúdo em `config/`:** textos do portfólio ficam em dados tipados, não espalhados em JSX.

## Estrutura
```
src/app            layout (metadata/OG), page, sitemap, robots, globals.css
src/components/layout     SmoothScroll, Header, Footer
src/components/sections   Hero/, Missions/, Contact/ (cada um com .tsx, .module.css quando aplicável, .animation.ts)
src/components/3d         Experience3D (+css), Fireflies, index (dynamic)
src/config         site.ts (marca/contato), missions.ts (conteúdo do PDF)
src/hooks          useReducedMotion, useGraphicsTier
src/lib            logger.ts
src/styles         tokens.css (design tokens)
```

## Roadmap por fases
- **Fase 1 (feita):** fundação, hero, 3 atos de texto, formatos/contato, 3D de partículas com fallback.
- **Fase 2:** imagem por ato (fotos de estúdio), seção NRs (lista das 13 NRs), seção Soluções/SIPAT/DDS, cursor e microinterações, jiboia 3D procedural como fio condutor.
- **Fase 3:** vídeos Higgsfield (hero loop + transições), prova social com autorizações, formulário, schema.org, testes automatizados (Vitest + Playwright), Lighthouse.


---

## Cena 3D global (evolução)

Um único `<Canvas>` persistente (`components/3d/SceneCanvas.tsx`), fixo atrás do HTML, guiado pelo scroll. O HTML (textos, links, formulário) continua sendo HTML acessível.

```
scene/
  sceneStates.ts   estado visual por seção (câmera, luzes, partículas, pose do panda desktop/mobile)  <- editar aqui para dirigir a cena
  sceneScroll.ts   scroll -> alvo da cena (ScrollTrigger, sem 2o Lenis); luz de contorno acompanha a missão em foco
  sceneStore.ts    estado mutável lido por frame (target/current/pointer) + modo (webgl/fallback) + saudação
  sceneMath.ts     blend, damping, smootherstep (sem three)
components/3d/
  Experience3D     decide o modo UMA vez (WebGL, tier, reduced motion) e carrega o Canvas sob demanda
  SceneCanvas      Canvas único + SceneErrorBoundary (falha 3D => fallback, site segue funcionando)
  SceneRig         câmera com damping + parallax do cursor
  SceneLights      luz quente, luz de contorno e ambiente (cores por seção)
  Fireflies        partículas (cor/brilho/velocidade/dispersão por seção)
  SceneCharacter   escolhe PandaPlane (2.5D) ou PandaModel (GLB) + boas-vindas
  CharacterRig     posição/escala/respiração/olhar do personagem (vale para as duas versões)
  PandaHitArea     botão acessível no hero (clique/hover/teclado) + balão em HTML
  PandaStage       mascote em imagem: somente fallback (sem WebGL, tier low, movimento reduzido)
```

- **Seções:** o scroll mistura o estado da seção atual com o da próxima (transição no fim de cada seção). Ids mapeados em `SECTION_SCENE`: `topo/home`, `missoes`, `formatos` (usa o estado "servicos"), `contato`; `sobre`, `servicos` e `processo` já têm estado e passam a valer assim que a seção existir na página.
- **Lenis:** continua uma única instância (`SmoothScroll`). Âncoras (`#missoes`...) rolam pelo Lenis com offset do header; abrir direto em `/#missoes` já inicia a cena no estado certo.
- **Modos:** `webgl` (cena completa), `fallback` (gradiente CSS + mascote em imagem). Mobile usa menos partículas e DPR menor.
- **Personagem:** sem GLB, arte oficial em plano 2.5D (respira, flutua, inclina para o cursor, cumprimenta com o corpo todo). Com GLB (`NEXT_PUBLIC_PANDA_GLB=true`), usa o modelo rigado: Idle, aceno e cabeça seguindo o cursor.


---

## Sequência cinematográfica
Seção `#expedicao` (entre o Hero e as Missões): palco `sticky` com cenas em tela cheia controladas por uma timeline GSAP (scrub). Cenas em `config/cinema.ts`; vídeo opcional por cena. Detalhes e roteiro de geração por IA em `docs/CINEMA.md`.
