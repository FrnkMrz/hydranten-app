---
title: Bilgileri <em>girin.</em>
nav: Bilgi gir
eyebrow: Adım 3 ve 4
icon: i-pencil
topnav: yes
summary: Türü, konumu, çapı ve levhayı girip yükleyin.
description: Konumu kontrol edin, tür ve yer seçin, bildiğiniz ayrıntıları girip OpenStreetMap'e yükleyin.
lead: Fotoğrafın ardından konumu kontrol edip hidrant türünü belirtin. Çok az alan zorunludur. Emin olmadıklarınızı boş bırakın.
order: 4
---

## Form {#formular}

:::figure form-top spots=back,marker,expand,photo,type,upload
Üstte harita ve fotoğraf, altında alanlar, en altta yükleme düğmesi bulunur.
:::

1. **Geri:** Fotoğrafı silip kameraya dönün.
2. **İşaretçi:** Hidrantın kaydedileceği konum; taşıyabilirsiniz.
3. **Haritayı büyüt:** Tam ekranda hassas konumlandırma.
4. **Fotoğraf:** Büyütmek veya kaydetmek için dokunun.
5. **Tür:** Gördüğünüz türü seçin.
6. **OSM'YE YÜKLE:** OpenStreetMap'e kaydedin.

## Konumu kontrol edin {#position}

Haritanın sağ üstünde GPS doğruluğu görünür. İşaretçiyi hidranta sürükleyin veya doğru yere dokunun. Sol alttaki düğme haritayı büyütür; uydu görünümü kaldırım kenarlarını gösterir. Harita yaklaşık 200 m içinde taşınabilir.

## Hangi tür? {#typ}

Gördüğünüzü seçin. Emin değilseniz yalnızca tanıdığınız türü seçin.

<div class="types">
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-pillar"/></svg><div><h3>Yer üstü</h3><p>Genelde kırmızı veya sarı, yandan çıkışları olan dikey kolon.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-underground"/></svg><div><h3>Yer altı</h3><p>Yerde bir kapak; yakında kırmızı-beyaz levha olabilir.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-wall"/></svg><div><h3>Duvar tipi</h3><p>Bina duvarında veya içinde, çoğunlukla kapak arkasında bağlantı.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-dry"/></svg><div><h3>Kuru hidrant</h3><p>Basınçsız sabit borudan itfaiye su pompalar.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-cistern"/></svg><div><h3>Sarnıç</h3><p>Yer altındaki yangın söndürme suyu deposu.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-suction"/></svg><div><h3>Emiş noktası</h3><p>İtfaiyenin gölet, göl veya nehirden su aldığı yer.</p></div></article>
</div>

En altta **AED** seçeneği de bulunur. Bu seçenek formu defibrilatör alanlarına dönüştürür. [AED'ler](../aed/) bölümüne bakın.

:::figure form-type spots=main,more,aed,sign
Tür seçimi: (1) en yaygın türler, (2) diğer su noktaları, (3) AED, (4) yalnızca yer altı hidrantı levhası.
:::

### Yer altı hidrantı levhası {#schild}

Kar, yaprak veya park edilmiş araç hidrantı gizleyebilir. Levhada kırmızı kenarlık, büyük **H**, çap ve iki mesafe bulunur. Görüyorsanız **Evet**, olmadığından eminseniz **Hayır**, göremiyorsanız **Bilinmiyor** seçin. *H 100* örneğinde **100**, boru çapının milimetre değeridir.

## Konum ve ayrıntılar {#details}

:::figure form-details spots=position,diameter,ref,source
Türün altındaki alanlar: (1) yer, (2) çap, (3) numara, (4) su kaynağı.
:::

Tüm alanlar isteğe bağlıdır; boşlar kaydedilmez.

| Alan | Girilecek bilgi | OSM etiketi |
| --- | --- | --- |
| **Yer** | Kaldırım, yol, park yeri veya yeşil alan. | `fire_hydrant:position` |
| **Çap** | Levhadan okunan boru çapı (mm). | `fire_hydrant:diameter` |
| **Hacim** | Sarnıç kapasitesi (m³). | `water_tank:volume` |
| **Numara / Ref** | Hidrantta veya levhada yazan numara. | `ref` |
| **Su kaynağı** | Şebeke, gölet, nehir vb. | `water_source` |
| **Not** | Diğer harita kullanıcılarına açık not. | `note` |

:::warn Yalnızca emin olduğunuz bilgileri girin
Yanlış çap bilgisi boş bırakmaktan kötüdür. Tahmin etmeyin; levhada veya hidrantta yazanı okuyun.
:::

## Yükleyin {#hochladen}

**OSM'YE YÜKLE**'ye dokunun. Uygulama yer adını bulur, değişiklik kümesini açar, hidrantı kaydedip kümeyi kapatır. Ardından yeni düğüm kimliğini ve değişiklik kümesi numarasını gösterir.

:::figure upload
Yükleme tamamlandı: işlem kaydı, yeni düğüm kimliği ve değişiklik kümesi numarası.
:::

:::note Diğerleri ne zaman görür?
OpenStreetMap'e hemen kaydedilir. [OpenFireMap](https://openfiremap.org/) gibi haritalar genellikle birkaç dakika ile birkaç saat içinde günceller.
:::

### Bir şey ters giderse {#fehler}

- **OSM kimlik bilgileri bulunamadı:** Ayarlardan hesabı bağlayın. [Başlarken](../getting-started/#anmelden) bölümüne bakın.
- **Yükleme başarısız:** Bağlantıyı kontrol edip tekrar deneyin. Form korunur.
- Daha fazla yardım için [SSS](../faq/#probleme) bölümüne bakın.
