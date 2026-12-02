---
title: Wprowadź <em>dane.</em>
nav: Wprowadź dane
eyebrow: Kroki 3 i 4
icon: i-pencil
topnav: yes
summary: Wybierz typ i położenie, wpisz średnicę i tabliczkę, a potem wyślij.
description: Sprawdź pozycję, typ i położenie, uzupełnij znane szczegóły i wyślij dane do OpenStreetMap.
lead: Po zdjęciu sprawdź pozycję i wybierz rodzaj hydrantu. Prawie nic nie jest obowiązkowe. Nie wpisuj niepewnych informacji.
order: 4
---

## Formularz {#formular}

:::figure form-top spots=back,marker,expand,photo,type,upload
U góry mapa i zdjęcie, poniżej pola, a na dole przycisk wysyłania.
:::

1. **Wstecz:** odrzuć zdjęcie i wróć do aparatu.
2. **Znacznik:** miejsce hydrantu; można je przesunąć.
3. **Powiększ mapę:** precyzyjnie ustaw pozycję na pełnym ekranie.
4. **Zdjęcie:** stuknij, aby powiększyć lub zapisać.
5. **Typ:** wybierz widoczny rodzaj hydrantu.
6. **WYŚLIJ DO OSM:** zapisz hydrant w OpenStreetMap.

## Sprawdź pozycję {#position}

W prawym górnym rogu mapy widać dokładność GPS. Przeciągnij znacznik na hydrant lub stuknij właściwe miejsce na mapie. Przyciskiem w lewym dolnym rogu powiększ widok. Mapa pozwala przesuwać się w promieniu około 200 m.

## Jaki to typ? {#typ}

Wybierz to, co widzisz. W razie wątpliwości wybierz tylko rozpoznany typ.

<div class="types">
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-pillar"/></svg><div><h3>Nadziemny</h3><p>Stoi nad ziemią jak słupek, zwykle czerwony lub żółty, z bocznymi przyłączami.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-underground"/></svg><div><h3>Podziemny</h3><p>Pokrywa w ziemi; w pobliżu często znajduje się czerwono-biała tabliczka.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-wall"/></svg><div><h3>Ścienny</h3><p>Przyłącze w ścianie budynku lub na niej, często za klapką.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-dry"/></svg><div><h3>Suchy</h3><p>Stała rura bez ciśnienia wody, z której straż pożarna ją pompuje.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-cistern"/></svg><div><h3>Wodny zbiornik</h3><p>Podziemny zbiornik wody do gaszenia pożarów.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-suction"/></svg><div><h3>Punkt ssawny</h3><p>Miejsce nad stawem, jeziorem lub rzeką, skąd straż pobiera wodę.</p></div></article>
</div>

Na dole znajduje się też **AED**. Formularz zmieni się wtedy na pola defibrylatora. Zobacz [AED](../aed/).

:::figure form-type spots=main,more,aed,sign
Wybór typu: (1) najczęstsze typy, (2) inne źródła wody, (3) AED, (4) tabliczka tylko dla hydrantu podziemnego.
:::

### Tabliczka hydrantu podziemnego {#schild}

Śnieg, liście lub samochód mogą zasłonić hydrant podziemny. Czerwono obramowana tabliczka ma duże **H**, średnicę i dwie odległości. Wybierz **Tak**, **Nie** tylko jeśli masz pewność albo **Nie wiadomo**, gdy jej nie widzisz. Na przykład w oznaczeniu *H 100* liczba **100** to średnica rury w milimetrach.

## Położenie i szczegóły {#details}

:::figure form-details spots=position,diameter,ref,source
Pola pod typem: (1) położenie, (2) średnica, (3) numer, (4) źródło wody.
:::

Wszystkie pola są opcjonalne, a puste nie są zapisywane.

| Pole | Co wpisać | Tag OSM |
| --- | --- | --- |
| **Położenie** | Chodnik, jezdnia, parking lub zieleń. | `fire_hydrant:position` |
| **Średnica** | Średnica w mm odczytana z tabliczki. | `fire_hydrant:diameter` |
| **Objętość** | Pojemność zbiornika w m³. | `water_tank:volume` |
| **Numer / Ref** | Numer na hydrancie lub tabliczce. | `ref` |
| **Źródło wody** | Sieć wodociągowa, staw, rzeka itp. | `water_source` |
| **Notatka** | Publiczna wskazówka dla innych mapujących. | `note` |

:::warn Wpisuj tylko pewne dane
Błędna średnica jest gorsza niż brak danych. Nie zgaduj — odczytaj wartość z tabliczki lub hydrantu.
:::

## Wyślij {#hochladen}

Stuknij **WYŚLIJ DO OSM**. Aplikacja ustali nazwę miejsca, otworzy zestaw zmian, zapisze hydrant i zamknie zestaw. Następnie pokaże identyfikator nowego węzła i numer zestawu.

:::figure upload
Udane przesłanie: dziennik, identyfikator węzła i numer zestawu zmian.
:::

:::note Kiedy zobaczą to inni?
OpenStreetMap zapisuje dane od razu. [OpenFireMap](https://openfiremap.org/) zwykle aktualizuje je w ciągu kilku minut lub godzin.
:::

### Gdy coś pójdzie nie tak {#fehler}

- **Nie znaleziono danych logowania OSM:** połącz konto w ustawieniach. Zobacz [Pierwsze kroki](../getting-started/#anmelden).
- **Przesyłanie nie powiodło się:** sprawdź połączenie i spróbuj ponownie. Formularz zostanie zachowany.
- Więcej pomocy znajdziesz w [FAQ](../faq/#probleme).
