# TEST_REPORT — Fase 1 (13/11/2026)

| Verificação | Resultado |
|---|---|
| `npm run build` | OK |
| `tsc --noEmit` | OK |
| ESLint (next/core-web-vitals + typescript) | 0 avisos/erros |
| Navegador (Chromium headless, produção) desktop com 3D | OK: canvas ativo, 0 erros de console, sem scroll horizontal |
| Mobile 390x844 | OK: sem scroll horizontal, 0 erros (tier caiu em fallback por o ambiente ter 1 núcleo) |
| prefers-reduced-motion | OK: sem canvas, conteúdo visível |
| Fallback 3D (tier low / sem núcleos suficientes) | OK: `data-mode="fallback"` |

**Não executado ainda (honestidade):** Lighthouse, testes automatizados de componentes/navegação (Vitest/Playwright), teste em dispositivo móvel real, teste em GPU real (só SwiftShader), teclado/leitor de tela completos.

## Atualização — PandaStage (14/11/2026)
- Modo GLB validado com um GLB sintético de teste (clipes Idle e Wave): carrega, anima, 0 erros de console. O GLB de teste foi removido.
- Modo cutout (sem GLB, tier baixo e mobile): OK. Reduced motion: renderiza sem movimento contínuo.
- **Não validado:** modelo real do panda (ainda não existe).


---

## Testes da evolução 3D (navegador real: Chromium headless com WebGL via SwiftShader)

Ambiente: `npm run typecheck`, `next lint` e `npm run build` sem erros (First Load JS da home: 167 kB).

| Cenário | Resultado |
|---|---|
| Desktop 1440x900 | 1 único canvas WebGL; modo 3D; sem erros nem avisos no console; sem overflow horizontal |
| Âncoras (Missões, Contato, Topo) pelo header | rolam via Lenis e param com a seção a 72 px do topo; hash atualizado; cena acompanha |
| Abrir direto em `/#missoes` | cena já inicia no estado de Missões (sem voo desde o hero) |
| Hover/clique no mascote (hero) | botão acessível recebe o evento; balão "Olá! Eu sou o Tio Panda." aparece |
| Celular 390x844 (touch) | 3D ativo, sem overflow; menu abre/fecha e navega até Missões; panda não sobrepõe o texto |
| Tablet vertical 820x1180 e desktop 1280x720 | sem erros; panda dentro da tela |
| `prefers-reduced-motion` | sem canvas, sem Lenis; mascote em imagem; âncora nativa com offset correto |
| Sem WebGL (`--disable-3d-apis`) | fallback: sem canvas, mascote em imagem, sem erros |
| `next dev` (hidratação) | sem erros de hidratação |
| GLB sintético (2 ossos, clipes Idle/Wave) | encontrado, clipes e osso Head detectados, iluminado pela cena, aceno executado, sem erros |

**Não testado:** GPU real (só SwiftShader, então FPS/desempenho em aparelhos reais), Safari/iOS e Firefox, e GLB real do mascote (não existe ainda).


---

## Testes da sequência cinematográfica (Chromium headless)
| Cenário | Resultado |
|---|---|
| Desktop 1440x900: percorrer as 5 cenas | contador 01..05, 1 título visível por cena na posição certa, ordem correta, sem erros, sem overflow |
| Celular 390x844 | as 5 cenas corretas, sem erros, sem overflow |
| Âncora `#expedicao` pelo header | chega com a seção a 72 px do topo; hash atualizado |
| `prefers-reduced-motion` | cenas empilhadas, sem sticky/scrub |
| Vídeo WebM VP9 all-intra (sintético) | `currentTime` acompanha o scroll nos dois sentidos (0.9 s, 1.8 s, 2.8 s, 3.7 s, 4 s e volta a 0.9 s); sem erros |

**Atualização:** as cenas passaram a usar a arte do mascote (sem fotos com animais); os testes de cenas, ordem dos títulos, celular e sem erros foram refeitos com essa versão.

**Não testado:** vídeo MP4/H.264 (o Chromium usado não decodifica H.264), desempenho em GPU real, Safari/iOS e Firefox. Vídeos reais de cena ainda não existem (as cenas usam as fotos de estúdio).


---

## Testes das seções comerciais (Soluções, Treinamento, FAQ, formulário)
| Cenário | Resultado |
|---|---|
| Soluções | 6 itens do portfólio; revelam ao rolar; com movimento reduzido já aparecem visíveis |
| Treinamento (hoje, 30/11/2026) | detecta turma passada: "Turma mais recente", aviso "encerrada", selo Encerrada, sem contagem, botão "Quero ser avisado da próxima turma"; parceiros listados |
| FAQ | 3 perguntas com resposta; abre e fecha |
| Formulário | vazio: 2 erros (nome, tipo); inválido: pessoas e data passada; válido: gera link do WhatsApp com a mensagem completa (nº 5515991165122, nome, tipo, pessoas, texto) |
| Rastreamento (GA4/Pixel simulados) | `whatsapp_click` com `section`, `form_submit` (+ Lead no Pixel) |
| Âncoras do menu (Soluções, Treinamento) | chegam com a seção a 72 px do topo |
| Celular | sem overflow, menu com as 6 seções |
| Acessibilidade (axe-core, WCAG 2 A/AA, página inteira) | 0 violações |
| Console | sem erros nem avisos |

**Correção de projeto inteiro:** o Tailwind 3 não gerava classes de opacidade (`bone/60`, `night/90`, `divide-bone/10`) porque as cores eram `var()` soltas. Agora as cores usam canais RGB (`tokens.css` + `tailwind.config.ts`). Isso passou a aplicar de fato o esmaecimento de textos, as divisórias sutis e os escurecimentos sobre as imagens.

**Limites:** o axe não consegue medir contraste sobre o canvas 3D (resultado "incompleto" para esses trechos); o link `wa.me` só foi verificado no HTML (sem internet no ambiente de teste); GA4/Pixel reais não foram carregados.
