# Conteúdo editável e pendências

Todo o texto comercial sai de arquivos em `src/config/`. Para atualizar o site, edite só esses arquivos.

| O que mudar | Arquivo |
|---|---|
| Contato, WhatsApp, Instagram, descrição | `config/site.ts` |
| Missões (Proteger, Prevenir, Salvar) | `config/missions.ts` |
| Cenas da sequência cinematográfica | `config/cinema.ts` (ver `docs/CINEMA.md`) |
| Soluções, combinações e opções do formulário | `config/solutions.ts` |
| **Treinamento em destaque, turmas e parceiros** | `config/training.ts` |
| Perguntas e respostas | `config/faq.ts` |

## Treinamento: como trocar a turma
Em `config/training.ts`, adicione uma turma em `classes` (a mais antiga primeiro):
```ts
{ id: '2027-02-10', start: '2027-02-10T13:00:00-03:00', end: '2027-02-10T19:00:00-03:00',
  dateLabel: '10 de fevereiro de 2027', timeLabel: '13h às 19h', location: 'Endereço confirmado', open: true }
```
A seção decide sozinha: turma futura mostra **contagem regressiva** (e "Quero me inscrever" se `open: true`); sem turma futura mostra "turma encerrada" e o botão "Quero ser avisado da próxima turma". Cada turma ganha o selo Encerrada, Vagas abertas ou Em breve.
O schema.org `Event` (SEO) só é gerado quando existe turma futura **com `location`** preenchido.

> A turma de 20/11/2026 do briefing já passou. O site está no estado "encerrada" até uma nova turma ser cadastrada.

## FAQ
Só aparecem perguntas com resposta. Estas aguardam resposta oficial (estão em `faq.ts` com `a: null`):
os animais vivos oferecem risco? · há certificado? · quais os valores? · quais regiões atendem?

## Rastreamento (opcional)
Defina no `.env`: `NEXT_PUBLIC_GA4_ID` e `NEXT_PUBLIC_META_PIXEL_ID`. Sem eles nada é carregado.
Eventos: `whatsapp_click` (com a seção de origem), `form_submit` (no Pixel: Lead) e `inscricao`.
**LGPD:** ao ativar, adicione um aviso de cookies/consentimento antes de publicar.

## Pendências (cliente)
- Domínio definitivo: `NEXT_PUBLIC_SITE_URL` (metadados, sitemap, robots, schema.org). Sem ele, o build avisa.
- Razão social, CNPJ, e-mail, cidade/região (rodapé e SEO local).
- Local e data da próxima turma do treinamento; respostas pendentes do FAQ.
- Depoimentos e números reais (alunos, empresas, anos) com autorização. Nenhum foi inventado, e a seção não existe até haver dados.
- Biografia do Tio Panda (seção Sobre) e logos dos parceiros (hoje só texto).
- Arquivos oficiais: logo e mascote em SVG, GLB do mascote, vídeos de cena.
- Autorizações de imagem (menores, patrocinadores, vídeo do shopping).
- Seção **Processo**: não há conteúdo no portfólio; a cena 3D dela está pronta para quando existir.
