---
title: O <em>mapa.</em>
nav: Mapa
eyebrow: Ecrã inicial
icon: i-map
summary: Símbolos, estado dos dados, estilos do mapa e botões.
description: Guia dos hidrantes, pontos de água, desfibrilhadores, localização, estado dos dados e estilos no ecrã inicial.
lead: O ecrã inicial mostra o que já está registado nas proximidades e revela rapidamente onde faltam dados.
order: 2
---

## Visão geral {#ueberblick}

:::figure home spots=hydrant,aed,me,fullscreen,locate,start,language,account,info
Ecrã inicial: mapa da zona em cima, quatro passos e botão Iniciar abaixo.
:::

1. **Hidrante:** ponto vermelho. Toque para consultar ou editar os dados.
2. **Desfibrilhador:** símbolo verde com coração.
3. **A sua localização:** marcador azul com a posição GPS.
4. **Ampliar mapa:** abre o mapa em ecrã inteiro.
5. **A minha localização:** obtém uma nova posição e centra o mapa.
6. **Iniciar:** abre a câmara para adicionar um hidrante.
7. **Idioma:** escolha entre 15 idiomas; a seleção fica guardada.
8. **Conta:** abre as definições e mostra OSM Login ou o seu nome.
9. **Informações:** versão, documentação, ficha técnica e privacidade.

## Símbolos {#symbole}

| Símbolo | Significado | Etiqueta OSM |
| --- | --- | --- |
| Ponto vermelho | Hidrante de coluna, subterrâneo, de parede ou seco | `emergency=fire_hydrant` |
| Ponto azul | Reservatório ou ponto de aspiração | `emergency=water_tank`, `emergency=suction_point` |
| Quadrado verde com coração | Desfibrilhador (AED) | `emergency=defibrillator` |
| Marcador azul | A sua localização | – |

Os pontos adicionados ou removidos aparecem imediatamente no mapa. Consulte [Tecnologia](../technology/#sofort-sichtbar).

## Área do mapa {#ausschnitt}

O mapa começa perto da sua posição. Pode deslocá-lo cerca de **200 m** em cada direção e ampliar com dois dedos. Assim só regista o que consegue verificar no local. Para outras zonas, consulte [OpenFireMap](https://openfiremap.org/).

:::figure map-full spots=close,locate
Mapa em ecrã inteiro: (1) voltar à vista normal, (2) obter novamente a localização.
:::

## Estado dos dados {#datenstand}

As mensagens no topo indicam se os dados estão a carregar, se o servidor está lento, se a atualização terminou ou se só há dados anteriores. Se houver problemas, verifique a ligação e toque no botão de localização.

Na Alemanha, Áustria, Suíça, Liechtenstein e Luxemburgo, a app usa primeiro os dados regionais OpenFireMap e depois procura alterações recentes do OSM. Noutras regiões, consulta diretamente o Overpass.

## Estilo do mapa {#kartenstil}

Nas definições pode escolher OpenFireMap, Padrão, Satélite ou Topográfico. OpenFireMap foi concebido para os bombeiros e mostra hidrantes, moradas, sentidos únicos, pontes e edifícios importantes. Está disponível na Alemanha, Áustria e Suíça; noutras zonas usa-se o mapa OSM padrão. A vista de satélite ajuda a colocar pontos com precisão e OpenTopoMap mostra o relevo.

## Informações e questões legais {#info}

:::figure info
Janela de informações: versão da app, guia, avisos, ficha técnica, privacidade e licença.
:::

O botão **ⓘ**, no canto inferior direito, abre a documentação, ficha técnica e política de privacidade. **Hydranten Jäger não é uma ferramenta de emergência.** Os dados podem estar incompletos ou desatualizados.
