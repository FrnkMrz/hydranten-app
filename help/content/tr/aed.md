---
title: Defibrilatör <em>kaydedin.</em>
nav: Defibrilatörler
eyebrow: AED
icon: i-heart
summary: Halka açık AED'leri konum, erişim ve saatleriyle kaydedin.
description: Halka açık AED'lerin konumunu, erişimini, saatlerini, katını ve işletmecisini OpenStreetMap'e ekleyin.
lead: Su sağlamaz ama aynı derecede önemlidir. Defibrilatör zamanında bulunursa hayat kurtarır.
order: 6
---

## Yeni AED ekleyin {#neu}

:::steps
1. Cihazın veya yeşil AED levhasının fotoğrafını çekin.
2. Formun altından **Defibrilatör** türünü seçin.
3. Hidrant alanları yerine AED bilgileri görünür.
4. Doğrulayabildiğiniz bilgileri girip **OSM'YE YÜKLE**'ye dokunun.
:::

AED bina içindeyse işaretçiyi sokağa değil cihazın bulunduğu noktaya yerleştirin.

## Bilgiler {#angaben}

:::figure aed spots=where,access,hours
AED bilgileri: (1) tam konum, (2) kimlerin erişebildiği, (3) ne zaman.
:::

Tüm alanlar isteğe bağlıdır. *Bilgi yok* seçeneği kaydedilmez.

| Alan | Örnek | OSM etiketi |
| --- | --- | --- |
| **Konum açıklaması** | Asansörün solundaki giriş holü. | `defibrillator:location` |
| **Erişim** | Herkese açık, müşterilere, özel. | `access` |
| **Saatler** | 7/24 veya Pzt-Cum 08:00-18:00. | `opening_hours` |
| **İç / dış** | Bina içinde veya dış duvarda. | `indoor` |
| **Kat** | `0` zemin kat, `-1` bodrum, `1` birinci kat. | `level` |
| **İşletmeci** | Belediye veya şirket. | `operator` |
| **Telefon** | Yalnızca cihazda veya levhada yazan numara. | `phone` |
| **Not** | Diğer bilgiler. | `description` |
| **Referans** | Cihaz üzerindeki numara. | `ref` |

## Mevcut AED'yi tamamlayın {#ergaenzen}

Haritadaki yeşil simgeye dokunarak OpenStreetMap'te bulunan AED'yi kontrol edip tamamlayın.

:::note Uygulama hiçbir şeyi silmez
AED bilgileri yalnızca eklenir veya düzeltilir. Boş alan mevcut OSM verisini silmez. Düzenlenemeyen bilgiler değişmeden kalır.
:::

## Girmemeniz gerekenler {#nicht}

Dolap erişim kodlarını, özel telefon numaralarını veya kişi adlarını girmeyin. Dışarıdan erişilemeyen özel odalardaki cihazları eklemeyin.

## Verileri kim kullanıyor? {#nutzung}

OpenStreetMap AED'leri [OpenFireMap](https://openfiremap.org/) ve ilk yardım projelerinin harita ve uygulamalarında görünür. Doğru konum ve saat bilgisi acil durumda bulunmalarını kolaylaştırır.
