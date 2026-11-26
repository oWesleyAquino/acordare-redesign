---
tipo: case-publicacao
data: 2026-11-26
status: publicado-e-validado
---
# Acordare — Publicação e evidências

Aprovação visual informada pelo usuário na Fase 04. Direção: Revista de interiores: fotografia ampla, respiro e curadoria.

## Experiência implementada

Galeria com abertura editorial, primeiro ambiente em destaque, fólios e contagem sincronizada ao filtro; reveal de imagens e respostas de hover/foco.

## Estado observado

- Commit de código validado: `338543f1a60db275408d6fab6355657c03e115b0`.
- Branch de produção configurada: `main`; histórico e branch local de modernização preservados.
- URL pública testada: https://acordare-redesign.vercel.app.
- Deployment preparado: `dpl_AWXnmmGKbYSb35Zbnx83DbCmev6V`.
- Smoke de produção: 3 rota(s), sem achados axe, imagens quebradas, erros HTTP da origem ou exceções de página no escopo executado.
- Reflow na primeira rota: 390, 768, 1024 e 1440 px. As quatro larguras não foram executadas em todas as rotas por esse smoke.
- Três cenários de interação: desktop normal, mobile normal e mobile com movimento reduzido; cenário de jornada composto. Testes desta fase em Chromium/Chrome. Resultados anteriores em Firefox/WebKit permanecem históricos; WebKit não equivale a Safari real.
- Métricas exploratórias sem throttling não são Core Web Vitals de campo.

## Capturas

![Acordare — publico, 390 px](case-fase04/publico-390.png)

![Acordare — publico, 1440 px](case-fase04/publico-1440.png)

## Execução independente

Consultar o comando do README e o script local existente. No Second Brain, também é possível usar:

```powershell
node "C:/Users/weles.AVELL_W/Documents/Second Brain/Dev/Referências/QA-Fase03/iniciar.mjs" acordare
```

URL local: http://127.0.0.1:4301/ambientes . Next exige dependências e build.

## Limites e pendências

Fotografia pendente de ambiente corporativo permanece identificada. Sem novos textos comerciais ou imagens inventadas.

Safari real, dispositivos físicos, leitores de tela, métricas reais de usuários e direitos/licenças de ativos permanecem pendentes. Os testes não certificam conformidade completa ou operação comercial real.

## Rollback

Conferir o commit anterior e o deployment anterior READY no relatório consolidado da Fase 04. Usar rollback apenas no projeto/equipe conferidos e validar novamente a URL. Reverter código com commit, sem force push. Não há garantia de rollback instantâneo onde não existia produção anterior READY.

Fonte: pedido do usuário, código e ensaios registrados em 26/11/2026; síntese do Codex. Evidências completas, vídeos e tentativas anteriores permanecem no Second Brain, no painel local da Fase 04.
