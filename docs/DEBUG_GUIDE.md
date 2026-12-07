# DEBUG_GUIDE
**Rodar:** `npm i && npm run dev` (http://localhost:3000). Build: `npm run build && npm start`. Checks: `npm run typecheck`, `npm run lint`.

| Sintoma | Causa provável | Onde olhar |
|---|---|---|
| Sem partículas | Tier `low`, sem WebGL ou reduced motion. Console mostra `[tio-panda:gfx]` em dev | `useGraphicsTier.ts`; atributo `data-mode` em `[data-testid=experience3d]` |
| Quadrados em vez de pontos | Sprite não aplicado | `createGlowTexture` em `Fireflies.tsx` |
| Animação dispara 2x / seções "pulam" | ScrollTrigger sem revert | `ctx.revert()` no cleanup dos `useEffect` |
| Scroll travado ou duplicado | Dois loops (Lenis com rAF próprio) | `SmoothScroll.tsx` usa só `gsap.ticker` |
| Logo/imagem antiga após trocar arquivo | Cache do otimizador | apagar `.next/cache/images` |
| Layout estoura no mobile | Elemento largo sem overflow | testar `document.documentElement.scrollWidth > innerWidth` |
