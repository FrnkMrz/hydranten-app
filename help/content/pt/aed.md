---
title: Registar <em>desfibrilhadores.</em>
nav: Desfibrilhadores
eyebrow: AED
icon: i-heart
summary: Registe AED públicos com localização, acesso e horários.
description: Adicione ao OpenStreetMap a localização, o acesso, os horários, o piso e o operador dos AED públicos.
lead: Não fornece água, mas é igualmente importante. Um desfibrilhador salva vidas quando é encontrado a tempo.
order: 6
---

## Adicionar um AED {#neu}

:::steps
1. Fotografe o dispositivo ou a placa verde AED.
2. No fundo do formulário, escolha **Desfibrilhador**.
3. Os campos do hidrante dão lugar aos dados do AED.
4. Preencha o que puder confirmar e toque em **ENVIAR PARA O OSM**.
:::

Se o AED estiver dentro de um edifício, coloque o marcador no local do dispositivo, não na rua.

## Os dados {#angaben}

:::figure aed spots=where,access,hours
Dados do AED: (1) localização exata, (2) quem pode aceder, (3) quando.
:::

Tudo é opcional. *Sem informação* não é guardado.

| Campo | Exemplo | Etiqueta OSM |
| --- | --- | --- |
| **Descrição da localização** | No átrio, à esquerda do elevador. | `defibrillator:location` |
| **Acesso** | Público, clientes, privado. | `access` |
| **Horário** | 24 horas ou seg-sex 08:00-18:00. | `opening_hours` |
| **Interior / exterior** | Dentro do edifício ou na parede exterior. | `indoor` |
| **Piso** | `0` rés do chão, `-1` cave, `1` primeiro andar. | `level` |
| **Operador** | Município ou empresa. | `operator` |
| **Telefone** | Apenas um número indicado no dispositivo ou placa. | `phone` |
| **Nota** | Outras informações. | `description` |
| **Referência** | Número indicado no dispositivo. | `ref` |

## Completar um AED existente {#ergaenzen}

Toque no símbolo verde para verificar ou completar um AED já registado no OpenStreetMap.

:::note A app não elimina dados
Para AED, a app só acrescenta ou corrige informações. Um campo vazio nunca apaga dados OSM existentes. Os campos que não podem ser editados mantêm-se inalterados.
:::

## O que não deve introduzir {#nicht}

Não introduza códigos de acesso a armários, números de telefone privados ou nomes de pessoas. Não registe dispositivos em espaços privados inacessíveis a partir do exterior.

## Quem utiliza os dados? {#nutzung}

Os AED do OpenStreetMap aparecem em mapas e apps como [OpenFireMap](https://openfiremap.org/) e projetos de primeiros socorros. Uma localização e um horário precisos ajudam a encontrar o dispositivo rapidamente.
