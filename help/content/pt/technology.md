---
title: Como funciona <em>tecnicamente.</em>
nav: Tecnologia
eyebrow: Por dentro
icon: i-code
topnav: yes
summary: Fontes de dados, cálculo dos 3 m, OAuth, envio e segurança.
description: Como funciona a app web, de onde vêm os dados, e como são tratados autenticação, envio e privacidade.
lead: Para quem quer saber o que acontece ao tocar num botão. Tudo funciona no navegador; os dados são enviados diretamente para OpenStreetMap.
order: 9
---

## Resumo {#ueberblick}

:::diagram architecture
A app funciona no navegador e comunica diretamente com OpenStreetMap, fontes de dados e servidores de mapas. Não existe um servidor Hydranten Jäger que guarde dados de utilizadores.
:::

Não há backend próprio: hydrantenjaeger.de serve ficheiros estáticos através do GitHub Pages. O código é aberto sob licença MIT.

## A app web {#web-app}

JavaScript e Vite formam a app; Leaflet apresenta o mapa, Workbox guarda ficheiros para utilização offline, geolib calcula o desvio de 3 m e MapLibre desenha o mapa vetorial. Os mosaicos e dados de hidrantes precisam de ligação à internet.

## De onde vêm os hidrantes? {#daten-laden}

:::diagram loading
Primeiro o conjunto regional rápido, depois a atualização do Overpass. Fora da região, a app consulta diretamente o Overpass.
:::

A partir do nível de zoom 14, a app carrega pontos com `emergency=fire_hydrant`, `water_tank`, `suction_point` e `defibrillator`. Na Alemanha, Áustria, Suíça, Liechtenstein e Luxemburgo usa PMTiles regionais da [OpenFireMap](https://openfiremap.org/) e consulta no Overpass apenas pontos mais recentes. Fora da região, consulta tudo diretamente. Se um servidor estiver sobrecarregado, alterna entre quatro servidores. As áreas ficam em cache por três minutos.

## Mapa base OpenFireMap {#grundkarte}

O mapa vetorial predefinido usa PMTiles e MapLibre. Mostra números de porta, sentidos únicos, pontes e edifícios importantes. Está disponível na Alemanha, Áustria e Suíça; noutras zonas continua visível o mapa OSM padrão.

## Visível de imediato {#sofort-sichtbar}

Pontos novos, alterados ou removidos ficam temporariamente no armazenamento do navegador e são desenhados logo no mapa, antes de as fontes de dados atualizarem.

## Desvio de 3 metros {#versatz}

:::diagram offset
A partir da posição GPS, a app avança 3 m na direção para onde olha e coloca aí o marcador.
:::

Ao premir o obturador, a app obtém uma posição GPS recente (até 20 segundos, precisão até 40 m). Usa a direção do GPS ou, em alternativa, a bússola. Geolib calcula o ponto na superfície curva da Terra. Sem direção, mantém o marcador na posição GPS; depois só pode movê-lo cerca de 200 m.

## Início de sessão com OAuth 2.0 e PKCE {#anmeldung}

:::steps
1. A app cria um verificador aleatório, um desafio SHA-256 e um parâmetro state.
2. Solicita `read_prefs` e `write_api` a `openstreetmap.org/oauth2/authorize`.
3. Inicia sessão **no OpenStreetMap**; a app nunca vê a palavra-passe.
4. A app valida o state e troca o código de utilização única por um token.
5. O token fica no armazenamento local e é renovado automaticamente.
:::

## Enviar para OpenStreetMap {#hochladen}

:::diagram upload
Cada envio abre um conjunto de alterações, grava um ponto e fecha o conjunto.
:::

A app usa a API OSM 0.6 para abrir um conjunto, criar, editar ou eliminar um ponto e fechá-lo. Em caso de conflito, não sobrescreve nada. Só guarda etiquetas alteradas; um ponto pertencente a uma linha OSM não pode ser deslocado livremente.

## Etiquetas gravadas {#tags}

Hidrantes usam `emergency=fire_hydrant` e o tipo correspondente; reservatórios usam `emergency=water_tank`, pontos de aspiração `emergency=suction_point` e AED `emergency=defibrillator`. Detalhes como posição, diâmetro, fonte, número e nota só são guardados se forem preenchidos. As etiquetas AED nunca são removidas. Consulte [taginfo](/taginfo.json).

## Fotografia e EXIF {#foto}

A fotografia fica na memória como blob e nunca é enviada. Uma cópia guardada pode incluir a posição GPS no EXIF JPEG, adicionada por `piexifjs`.

## Classificação {#rang}

O Overpass conta hidrantes, pontos de aspiração e reservatórios cuja última edição foi feita com o seu nome OSM. O resultado fica guardado durante uma hora.

## Segurança {#sicherheit}

A Content Security Policy limita scripts e ligações a serviços autorizados. Não há scripts externos, rastreamento, anúncios nem cookies. O texto OSM é apresentado em segurança como texto. `npm audit` verifica dependências. Comunique problemas de segurança em privado para [info@openfiremap.org](mailto:info@openfiremap.org).

## Privacidade técnica {#datenschutz}

Os serviços de mapas e dados recebem o endereço IP e a área do mapa; o Nominatim recebe a posição do hidrante durante o envio; o OpenStreetMap recebe o token e as edições. O telemóvel guarda token, nome, idioma, estilo do mapa, posição e cache. As fotos não são guardadas nem enviadas. Consulte a [política de privacidade](/datenschutz/#pt).

## Qualidade e publicação {#qualitaet}

O GitHub Actions executa lint, verificações de segurança e tradução, testes unitários e de integração, build e testes E2E móveis. Após a aprovação, a versão é publicada no GitHub Pages.

## Esta documentação {#doku}

As páginas são geradas a partir de Markdown em `help/`. O Playwright tira capturas da app em formato de telemóvel, simulando GPS, bússola, câmara e início de sessão. Nada é enviado.

## Ligações {#links}

- [Código-fonte no GitHub](https://github.com/FrnkMrz/hydranten-app)
- [OpenFireMap](https://openfiremap.org/)
- [Wiki OSM: hidrantes](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Dfire_hydrant)
- [Wiki OSM: desfibrilhadores](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Ddefibrillator)
- [API Overpass](https://wiki.openstreetmap.org/wiki/Overpass_API)
- [OAuth 2.0 no OpenStreetMap](https://wiki.openstreetmap.org/wiki/OAuth)
