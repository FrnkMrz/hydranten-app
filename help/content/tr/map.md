---
title: <em>Harita.</em>
nav: Harita
eyebrow: Ana ekran
icon: i-map
summary: Simgeler, veri durumu, harita stilleri ve düğmeler.
description: Ana ekrandaki hidrantlar, su noktaları, AED'ler, konum, veri durumu ve harita stilleri hakkında bilgi.
lead: Ana ekran çevrede kayıtlı olanları gösterir ve veri eksiği bulunan yerleri kolayca fark ettirir.
order: 2
---

## Genel bakış {#ueberblick}

:::figure home spots=hydrant,aed,me,fullscreen,locate,start,language,account,info
Ana ekran: üstte çevre haritası, altta dört adım ve Başlat düğmesi.
:::

1. **Hidrant:** kırmızı nokta. Verileri kontrol etmek veya düzenlemek için dokunun.
2. **AED:** kalpli yeşil simge.
3. **Konumunuz:** mavi iğne GPS konumunu gösterir.
4. **Haritayı büyüt:** tam ekran harita açar.
5. **Konumumu bul:** güncel GPS konumunu alıp haritayı ortalar.
6. **Başlat:** yeni hidrant eklemek için kamerayı açar.
7. **Dil:** 15 dilden birini seçin; seçim kaydedilir.
8. **Hesap:** ayarları açar ve OSM Login ya da adınızı gösterir.
9. **Bilgi:** sürüm, belgeler, künye ve gizlilik bildirimi.

## Simgeler {#symbole}

| Simge | Anlamı | OSM etiketi |
| --- | --- | --- |
| Kırmızı nokta | Yer üstü, yer altı, duvar veya kuru hidrant | `emergency=fire_hydrant` |
| Mavi nokta | Su deposu veya emiş noktası | `emergency=water_tank`, `emergency=suction_point` |
| Kalpli yeşil kare | AED | `emergency=defibrillator` |
| Mavi iğne | Konumunuz | – |

Eklenen veya silinen noktalar veri kaynağı yenilenmeden de hemen görünür. [Teknoloji](../technology/#sofort-sichtbar) bölümüne bakın.

## Harita alanı {#ausschnitt}

Harita konumunuzun yakınında açılır. Her yöne yaklaşık **200 m** hareket edebilir, iki parmakla yakınlaştırabilirsiniz. Böylece yalnızca sahada kontrol edebildiklerinizi kaydedersiniz. Başka bölgeler için [OpenFireMap](https://openfiremap.org/) kullanılabilir.

:::figure map-full spots=close,locate
Tam ekran harita: (1) normal görünüme dön, (2) konumu yeniden al.
:::

## Veri durumu {#datenstand}

Üstteki mesajlar verilerin yüklendiğini, sunucunun yavaş olduğunu, güncellemenin tamamlandığını veya yalnızca eski verilerin bulunduğunu bildirir. Sorun varsa bağlantıyı kontrol edip konum düğmesine dokunun.

Almanya, Avusturya, İsviçre, Lihtenştayn ve Lüksemburg'da önce OpenFireMap bölgesel verileri kullanılır, sonra OSM güncellemeleri kontrol edilir. Diğer yerlerde Overpass doğrudan sorgulanır.

## Harita stili {#kartenstil}

Ayarlardan OpenFireMap, Standart, Uydu veya Topografik seçebilirsiniz. OpenFireMap itfaiye çalışmaları için tasarlanmıştır; hidrantları, adresleri, tek yönleri, köprüleri ve önemli yapıları gösterir. DE, AT ve CH'de kullanılabilir; başka yerlerde standart OSM haritası açılır. Uydu görünümü konumlandırmaya, OpenTopoMap ise araziyi görmeye yardımcı olur.

## Bilgi ve yasal konular {#info}

:::figure info
Bilgi penceresi: uygulama sürümü, kılavuz, bildirimler, künye, gizlilik ve lisans.
:::

Sağ alttaki **ⓘ** düğmesinden belgelere, künye ve gizlilik bildirimine ulaşabilirsiniz. **Hydranten Jäger acil durum aracı değildir.** Veriler eksik veya güncel olmayabilir.
