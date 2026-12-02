---
title: Kontrol edin ve <em>düzeltin.</em>
nav: Kontrol et ve düzenle
eyebrow: Mevcut hidrantlar
icon: i-check-circle
summary: Mevcut hidrantları kontrol edin, yalnızca gerçekten yok olmuşları silin.
description: Hidrantı sahada doğrulayın, türünü, yerini veya konumunu düzeltin.
lead: Birçok hidrant kayıtlı olsa da bilgiler her zaman doğru değildir. Sahada kontrol etmek yeni kayıt eklemek kadar değerlidir.
order: 5
---

## Hidrantı açın {#oeffnen}

:::steps
1. Haritadaki kırmızı veya mavi noktaya gidin.
2. **Noktaya dokunun.** Uygulama OpenStreetMap'ten güncel bilgileri alır.
3. **Nesneyi düzenle** formu açılır.
:::

Düzenleme için giriş yapmalısınız. Fotoğraf gerekmez.

## Neleri değiştirebilirsiniz {#aendern}

:::figure edit spots=marker,way,change
Düzenleme modu: (1) kayıtlı konum, (2) taşıma izni, (3) konumu değiştir.
:::

### Konumu değiştirin {#position}

**Konumu değiştir**'e dokunun. Artı işaretini hidrantın üzerine gelene kadar haritayı kaydırıp **Konumu uygula**'yı seçin. **Orijinal konum** eski noktayı geri getirir; **İptal** değişiklik yapmaz.

:::figure edit-position spots=cross,restore,cancel,apply
Konumu değiştirme: (1) artı işareti, (2) kayıtlı konum, (3) iptal, (4) yeni konumu uygula.
:::

Hidrant bir OSM çizgisinin parçasıysa (ör. duvar veya çit), taşımak çizgiyi bozar. [iD](https://www.openstreetmap.org/edit) gibi bir OSM düzenleyicisi kullanın. Emin olunamıyorsa konum kilitli kalır.

### Tür ve ayrıntılar {#details}

:::figure edit-form spots=type,position,update
Formun alt bölümü: (1) tür, (2) yer ve ayrıntılar, (3) kaydet.
:::

Tür, yer, çap, numara, su kaynağı, levha ve notu değiştirebilirsiniz. Kaydetmeden önce uygulama değişiklikleri gösterir. Yalnızca değiştirdiğiniz alanlar kaydedilir; diğer etiketler korunur.

### Başkası daha önce değiştirdiyse {#konflikt}

Form açıkken başka biri hidrantı düzenlerse uygulama üstüne yazmaz. Taslağınızı koruyabilir veya güncel sürümü yeniden yükleyip değişikliği tekrar girebilirsiniz.

## Silin {#loeschen}

:::figure edit-delete spots=delete
Formun altında silme düğmesi. Uygulama önce onay ister.
:::

Yalnızca **sahada** artık mevcut olmadığından eminseniz silin. Araba veya yaprak altındaki yer altı hidrantı yok olmuş değildir. Emin değilseniz bırakıp not ekleyin.

## İyi kayıt ölçütü {#qualitaet}

Konum tamdır (yer altında kapağın üstü), tür doğrudur, levha bilgisi eklenmiştir ve çap tahmin edilmemiş, levhadan okunmuştur.
