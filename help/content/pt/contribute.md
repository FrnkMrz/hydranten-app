---
title: Participe <em>no projeto.</em>
nav: Contribuir
eyebrow: Comunidade
icon: i-people
summary: Verifique, reporte, traduza, programe e utilize os dados.
description: Como ajudar Hydranten Jäger: verificar hidrantes, comunicar erros, traduzir, programar e utilizar os dados.
lead: Cada hidrante registado ajuda. Pode contribuir durante um passeio ou através de um pull request.
order: 10
---

## No terreno {#unterwegs}

- **Preencha lacunas:** encontre ruas sem pontos vermelhos e verifique-as no próximo passeio.
- **Verifique dados existentes:** tipo, posição e diâmetro estão corretos? Consulte [Verificar e corrigir](../edit/).
- **Leia as placas:** o diâmetro dos hidrantes subterrâneos costuma estar indicado.
- **Adicione AED:** registe a localização e os horários de acesso. Consulte [Desfibrilhadores](../aed/).

## Para os bombeiros {#feuerwehren}

Uma verificação conjunta com Hydranten Jäger ajuda a conhecer a zona e atualiza os dados do OpenStreetMap. Em [OpenFireMap](https://openfiremap.org/) pode consultar hidrantes e imprimir planos PDF. Consulte a [ajuda OpenFireMap para bombeiros](https://openfiremap.org/help/fire-brigades/).

:::warn Dados oficiais
Só pode copiar planos dos fornecedores de água ou municípios para o OpenStreetMap com autorização explícita. Os dados que verificar pessoalmente no local podem ser registados.
:::

## Erros e ideias {#feedback}

Abra uma [issue no GitHub](https://github.com/FrnkMrz/hydranten-app/issues) ou escreva para [info@openfiremap.org](mailto:info@openfiremap.org). Indique modelo do telemóvel, navegador, passos e captura de ecrã.

## Traduzir {#uebersetzen}

A app está disponível em 15 idiomas. A documentação existe em alemão, inglês, árabe, checo, espanhol, francês, croata, italiano, japonês, coreano, neerlandês, polaco e português e turco. Mais idiomas virão. O guia está em `help/TRANSLATING.md`.

## Programar {#code}

Hydranten Jäger é software de código aberto sob licença MIT.

```bash
git clone https://github.com/FrnkMrz/hydranten-app.git
cd hydranten-app
npm install
npm run dev
```

Antes de um pull request, execute `npm test` e `npm run lint`. Os textos estão em `src/locales/` e a documentação em `help/content/`. `npm run help:shots` atualiza as capturas de ecrã.

## Utilizar os dados {#daten}

Tudo o que regista fica no OpenStreetMap, sob a [Open Database License](https://www.openstreetmap.org/copyright). Pode usar os dados livremente, indicando *© colaboradores do OpenStreetMap* e partilhando alterações sob a mesma licença.

Com [Overpass Turbo](https://overpass-turbo.eu/) pode consultar, por exemplo, todos os hidrantes do município. Mapas e exportações estão em [OpenFireMap](https://openfiremap.org/).
