---
title: Introduzir <em>dados.</em>
nav: Introduzir dados
eyebrow: Passos 3 e 4
icon: i-pencil
topnav: yes
summary: Escolha tipo e posição, introduza diâmetro e placa e envie.
description: Verifique a posição, escolha o tipo e o local, preencha os detalhes conhecidos e envie para OpenStreetMap.
lead: Depois da fotografia, confirme a posição e indique que tipo de hidrante é. Quase nada é obrigatório. Deixe em branco o que não sabe ao certo.
order: 4
---

## O formulário {#formular}

:::figure form-top spots=back,marker,expand,photo,type,upload
No topo estão o mapa e a foto; abaixo, os campos; no fundo, o botão de envio.
:::

1. **Voltar:** descarta a fotografia e abre novamente a câmara.
2. **Marcador:** posição do hidrante, que pode mover.
3. **Ampliar mapa:** ecrã inteiro para colocar com precisão.
4. **Foto:** toque para ampliar ou guardar.
5. **Tipo:** escolha o que vê.
6. **ENVIAR PARA O OSM:** guarda o hidrante no OpenStreetMap.

## Verificar a posição {#position}

No canto superior direito aparece a precisão do GPS. Arraste o marcador para o hidrante ou toque no ponto correto do mapa. O botão inferior esquerdo amplia a vista; a imagem de satélite ajuda a ver os limites do passeio. O mapa pode ser deslocado cerca de 200 m.

## Que tipo? {#typ}

Escolha o que vê. Em caso de dúvida, selecione apenas o tipo que reconhece.

<div class="types">
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-pillar"/></svg><div><h3>De coluna</h3><p>Coluna acima do solo, geralmente vermelha ou amarela, com saídas laterais.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-underground"/></svg><div><h3>Subterrâneo</h3><p>Tampa no chão, muitas vezes com uma placa vermelha e branca nas proximidades.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-wall"/></svg><div><h3>De parede</h3><p>Ligação na parede de um edifício, frequentemente atrás de uma tampa.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-dry"/></svg><div><h3>Seco</h3><p>Tubo fixo sem pressão, usado pelos bombeiros para bombear água.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-cistern"/></svg><div><h3>Reservatório</h3><p>Depósito subterrâneo de água para combate a incêndios.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-suction"/></svg><div><h3>Ponto de aspiração</h3><p>Ponto junto a lago, lagoa ou rio onde os bombeiros captam água.</p></div></article>
</div>

No fundo também pode escolher **Desfibrilhador**. O formulário muda para os campos AED. Consulte [Desfibrilhadores](../aed/).

:::figure form-type spots=main,more,aed,sign
Seleção do tipo: (1) tipos mais comuns, (2) outros pontos de água, (3) desfibrilhador, (4) placa apenas para hidrante subterrâneo.
:::

### Placa do hidrante subterrâneo {#schild}

Neve, folhas ou um carro podem esconder o hidrante. A placa tem contorno vermelho, um **H** grande, o diâmetro e duas distâncias. Escolha **Sim** se a vir, **Não** se tiver a certeza de que não existe ou **Desconhecido** se não conseguir avaliar. Em *H 100*, **100** é o diâmetro do tubo em milímetros.

## Local e detalhes {#details}

:::figure form-details spots=position,diameter,ref,source
Campos abaixo do tipo: (1) local, (2) diâmetro, (3) número, (4) fonte de água.
:::

Todos os campos são opcionais e os vazios não são guardados.

| Campo | O que introduzir | Etiqueta OSM |
| --- | --- | --- |
| **Local** | Passeio, estrada, estacionamento ou zona verde. | `fire_hydrant:position` |
| **Diâmetro** | Diâmetro do tubo em mm, lido na placa. | `fire_hydrant:diameter` |
| **Volume** | Capacidade do reservatório em m³. | `water_tank:volume` |
| **Número / Ref** | Número no hidrante ou na placa. | `ref` |
| **Fonte de água** | Rede, lagoa, rio, etc. | `water_source` |
| **Nota** | Nota pública para outros mapeadores. | `note` |

:::warn Registe apenas o que sabe
Um diâmetro incorreto é pior do que nenhum. Não estime; leia o valor na placa ou no hidrante.
:::

## Enviar {#hochladen}

Toque em **ENVIAR PARA O OSM**. A app identifica o local, abre um conjunto de alterações, guarda o hidrante e fecha o conjunto. Depois mostra o ID do novo nó e o número do conjunto.

:::figure upload
Envio concluído: registo, ID do novo nó e número do conjunto de alterações.
:::

:::note Quando é que os outros veem?
O OpenStreetMap guarda os dados imediatamente. Mapas como [OpenFireMap](https://openfiremap.org/) costumam atualizá-los em minutos ou horas.
:::

### Se algo correr mal {#fehler}

- **Não foram encontradas credenciais OSM:** ligue a conta nas definições. Consulte [Primeiros passos](../getting-started/#anmelden).
- **Falha no envio:** verifique a ligação e tente novamente. O formulário fica guardado.
- Mais ajuda nas [FAQ](../faq/#probleme).
