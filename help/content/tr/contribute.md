---
title: <em>Katılın.</em>
nav: Katkıda bulun
eyebrow: Topluluk
icon: i-people
summary: Kontrol edin, bildirin, çevirin, kodlayın ve verileri kullanın.
description: Hidrant kontrolü, hata bildirimi, çeviri, kodlama ve veri kullanımıyla Hydranten Jäger'e katkıda bulunun.
lead: Kaydedilen her hidrant yardımcı olur. Bir yürüyüşte kontrol edebilir veya pull request hazırlayabilirsiniz.
order: 10
---

## Sahada {#unterwegs}

- **Eksikleri tamamlayın:** Kırmızı nokta olmayan yolları haritada bulun ve sonraki yürüyüşte kontrol edin.
- **Mevcut kayıtları inceleyin:** Tür, yer ve çap doğru mu? [Kontrol ve düzenleme](../edit/) bölümüne bakın.
- **Levhaları okuyun:** Yer altı hidrantlarının çapı çoğu zaman levhada yazılıdır.
- **AED ekleyin:** Konumu ve erişim saatlerini kaydedin. [Defibrilatörler](../aed/) bölümüne bakın.

## İtfaiyeler için {#feuerwehren}

Hydranten Jäger ile ortak bir kontrol etkinliği bölgeyi tanımaya ve OpenStreetMap'i güncel tutmaya yardım eder. [OpenFireMap](https://openfiremap.org/) üzerinden hidrantları görüntüleyip PDF planları yazdırabilirsiniz. [İtfaiyeler için OpenFireMap yardımı](https://openfiremap.org/help/fire-brigades/) bölümüne bakın.

:::warn Resmi veriler
Su idaresi veya belediye planları yalnızca açık izinle OpenStreetMap'e aktarılabilir. Sahada kendi gördüğünüz bilgileri kaydedebilirsiniz.
:::

## Hatalar ve fikirler {#feedback}

[GitHub sorunu](https://github.com/FrnkMrz/hydranten-app/issues) açın veya [info@openfiremap.org](mailto:info@openfiremap.org) adresine yazın. Telefon modeli, tarayıcı, adımlar ve ekran görüntüsü faydalıdır.

## Çeviri {#uebersetzen}

Uygulama 15 dili destekler. Belgeler Almanca, İngilizce, Arapça, Çekçe, İspanyolca, Fransızca, Hırvatça, İtalyanca, Japonca, Korece, Felemenkçe, Lehçe, Portekizce ve Türkçe sunulur. Daha fazla dil eklenecek. Kılavuz `help/TRANSLATING.md` dosyasındadır.

## Kodlama {#code}

Hydranten Jäger, MIT lisanslı açık kaynak yazılımdır.

```bash
git clone https://github.com/FrnkMrz/hydranten-app.git
cd hydranten-app
npm install
npm run dev
```

Pull request öncesi `npm test` ve `npm run lint` çalıştırın. Uygulama metinleri `src/locales/`, belgeler `help/content/` içindedir. `npm run help:shots` ekran görüntülerini yeniler.

## Verileri kullanın {#daten}

Hydranten Jäger ile kaydedilen her şey [Open Database License](https://www.openstreetmap.org/copyright) altında OpenStreetMap'tedir. *© OpenStreetMap contributors* atfıyla ve aynı lisansla paylaşarak serbestçe kullanabilirsiniz.

[Overpass Turbo](https://overpass-turbo.eu/) ile belediyenizdeki hidrantları sorgulayabilirsiniz. Hazır harita ve dışa aktarımlar [OpenFireMap](https://openfiremap.org/) üzerindedir.
