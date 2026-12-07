# COMPONENTS
| Componente | Responsabilidade | Cliente? |
|---|---|---|
| SmoothScroll | Lenis + GSAP ticker; desliga com reduced motion | sim |
| Header / Footer | Navegação (links âncora, CTA WhatsApp) / rodapé | não |
| Hero | Foto de estúdio, headline em máscara de linhas, CTA. Intro em `Hero.animation.ts` | sim |
| Missions | 3 atos (Proteger/Prevenir/Salvar) com reveal e barra de progresso. Dados em `config/missions.ts` | sim |
| Contact | Formatos (PDF p.9) + CTA WhatsApp/Instagram | não |
| Experience3D | Cena fixa de fundo com decisão de tier e fallback | sim (dynamic) |
| Fireflies | Partículas com sprite circular, parallax do mouse e profundidade por scroll | sim |
| PandaStage | Personagem do hero. Modo `glb` (se existir /models/panda.glb) ou `cutout` (arte oficial + GSAP: olha para o cursor, respira, cumprimenta). Reduced motion desliga movimento | sim |
| PandaModel | Carrega GLB (drei useGLTF/useAnimations), acena por clipe Wave, segue o cursor | sim (dynamic) |
