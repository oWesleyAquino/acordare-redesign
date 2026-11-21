---
tipo: relatorio-tecnico
status: validado-localmente
data: 2026-11-21
---
# Acordare — Percurso de espaços

## Diagnóstico confirmado e escopo
Next.js 15.5.28, React 19, TypeScript, CSS, Lucide e Leaflet. Três rotas (`/`, `/ambientes`, `/nossa-historia`), carrossel com pausa, galeria filtrável e mapa de lojas. Paleta laranja #ff6503, grafite, branco e creme; Manrope e DM Sans preservadas. Fotos otimizadas locais já existentes. Protótipo independente, sem integração comercial.

Repositório próprio: https://github.com/oWesleyAquino/acordare-redesign. Origem em main. Alteração anterior staged em package-lock.json preservada, fora do commit deste redesign. Branch desta execução: redesign/experiencia-espacos-2026-11-21.

## Direção aplicada
WHY: facilitar descoberta de ambientes e localização de lojas. HOW: percurso fotográfico com planos que acompanham suavemente o scroll, alternância entre creme e grafite, composição assimétrica e CTAs convencionais. WHAT: abertura com fotografia em plano independente, ambientes em composição escalonada, nova escala e espaçamento, galeria e história coerentes com a página inicial.

Hipótese visual: fotos maiores e intervalos variados podem melhorar a percepção dos ambientes; não foi realizada pesquisa com usuários ou medição de conversão.

Fontes consultadas em paráfrase: AGENTS.md; README.md e docs/DIRETRIZ-PORTFOLIO.md do projeto; Toolkit Adaptado (prompts 01 e 02, briefing.json e validação); diretriz UX - Leis e Principios para Produtos Digitais; memória Desenvolvimento Front-end; Golden Circle - branding e UX. Importação/consulta: 2026-11-21. A descrição do usuário orienta a narrativa; este agente não analisou o vídeo.

## Critérios de aceite
- [x] Build, lint e TypeScript aprovados.
- [x] Três rotas disponíveis sem regressão dos filtros, carrossel e busca de lojas.
- [x] Sem overflow em 360, 390, 768, 1024 e 1440 px.
- [x] Fotografias carregadas e layout completo capturado em desktop e mobile.
- [x] Conteúdo disponível com movimento reduzido e sem efeitos avançados.
- [x] Nenhuma credencial ou alteração anterior incluída no commit.

## Implementação
CSS isolado em app/spaces.css. Componente SpaceMotion usa IntersectionObserver e um requestAnimationFrame por frame solicitado, considera só cenas visíveis, limita deslocamento a 34 px, preserva conteúdo e remove eventos, observer e frame pendente no cleanup. Respeita mudanças de prefers-reduced-motion em tempo real. Nenhuma dependência instalada. Nenhum WebGL ou bloqueio de scroll.

## Validação e publicação
Em execução. Não há alegação de Lighthouse, Core Web Vitals de campo ou validação online nesta etapa. Produção não alterada. Preview depende de proteção confirmada pelo coordenador.


## Resultados efetivamente executados

- `npm run build`: aprovado, incluindo TypeScript e geração estática das três rotas. Home 120 kB de First Load JS reportado pelo Next; Ambientes 116 kB; História 114 kB.
- `npm run lint`: zero erros; um aviso anterior em eslint.config.mjs (import/no-anonymous-default-export), sem alterar essa configuração.
- `git diff --check`: aprovado.
- QA em Chrome headless, build de produção local na porta 3313: 46 verificações aprovadas (ver JSON para a contagem exata), cobrindo três rotas, cinco larguras, imagens, menu móvel, Escape/foco, filtro de ambientes, navegação de banner e inspiração, mapa Leaflet, pesquisa e detalhe de loja, motion vinculado ao scroll, redução de movimento e conteúdo sem JavaScript. Não há formulário comercial nesta implementação.
- Capturas completas: 15 PNG, uma para cada combinação de rota e largura, em `docs/evidencias-2026-11-21`. Inspeção visual direta das capturas da Home em 390, 1024 e 1440 px realizada; isso não equivale à revisão humana de todas as capturas.
- Exceções JavaScript capturadas: zero. Falhas de rede não canceladas capturadas: zero.
- Métricas observadas no ambiente local aquecido: registradas em `metricas-laboratorio.json` por PerformanceObserver. Não são Lighthouse nem dados de campo, não demonstram Core Web Vitals em produção e não incluem INP de usuários reais. Fluidez em dispositivos físicos e redes lentas permanece pendente.

[Evidência desktop](evidencias-2026-11-21/home-1440.png) · [Evidência mobile](evidencias-2026-11-21/home-390.png) · [Resultados](evidencias-2026-11-21/resultados.json)

## Pendências preservadas

As fotos previamente mapeadas em ASSETS.outdoor e ASSETS.office mostram quartos, apesar das categorias Área externa e Corporativo. A curadoria de ativos adequados permanece pendente; não foram inventadas fotografias ou disponibilidade de produtos. Dados institucionais, números e endereços foram preservados da fonte local e ainda requerem confirmação dos titulares antes do uso operacional. Direitos de marca/imagem e a natureza de estudo independente continuam explícitos.

O coordenador confirmou proteção Vercel por autenticação para Preview e vínculo com o repositório correto antes do envio da branch. Verificação online/URL final sob coordenação do programa. Nenhum deploy de produção foi solicitado ou executado por este agente. Não houve merge em main.

## Reversão

A implementação visual fica isolada em `app/spaces.css` e o comportamento em `components/space-motion.tsx`; o histórico Git preserva a versão anterior. Reverter o commit desta branch em uma branch de revisão restaura o visual anterior, após avaliar qualquer alteração posterior. Não remover nem restaurar o package-lock.json preexistente como parte dessa reversão.
