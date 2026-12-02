---
title: Teknik olarak <em>nasıl çalışıyor.</em>
nav: Teknoloji
eyebrow: Arka plan
icon: i-code
topnav: yes
summary: Veri kaynakları, 3 m hesabı, OAuth, yükleme ve güvenlik.
description: Web uygulamasının nasıl kurulduğu, hidrant verilerinin kaynağı, giriş, yükleme ve gizlilik.
lead: Dokununca neler olduğunu merak edenlere. Her şey tarayıcıda çalışır; veriler doğrudan OpenStreetMap'e kaydedilir.
order: 9
---

## Kısaca {#ueberblick}

:::diagram architecture
Uygulama tarayıcıda çalışır; OpenStreetMap, veri kaynakları ve harita sunucularına doğrudan bağlanır. Kullanıcı verilerini saklayan bir Hydranten Jäger sunucusu yoktur.
:::

Kendi arka ucu yoktur: hydrantenjaeger.de, GitHub Pages üzerinden statik dosyalar sunar. Kod MIT lisansıyla açıktır.

## Web uygulaması {#web-app}

JavaScript ve Vite uygulamayı oluşturur; Leaflet haritaları gösterir, Workbox uygulama dosyalarını çevrimdışı saklar, geolib 3 m hesabını yapar, MapLibre vektör haritayı çizer. Harita döşemeleri ve hidrant verileri internet ister.

## Hidrant verileri nereden geliyor? {#daten-laden}

:::diagram loading
Önce hızlı bölgesel veri, ardından Overpass canlı güncellemesi. Bölge dışında uygulama doğrudan Overpass'a sorar.
:::

Yakınlaştırma düzeyi 14'ten itibaren `emergency=fire_hydrant`, `water_tank`, `suction_point` ve `defibrillator` etiketli noktalar alınır. Almanya, Avusturya, İsviçre, Lihtenştayn ve Lüksemburg'da [OpenFireMap](https://openfiremap.org/) PMTiles bölgesel verileri kullanılır, ardından Overpass'tan yalnızca daha yeni noktalar istenir. Diğer yerlerde Overpass doğrudan sorgulanır. Yoğunlukta dört sunucu sırayla denenir. Harita alanları üç dakika önbellekte kalır.

## OpenFireMap temel haritası {#grundkarte}

Varsayılan vektör harita PMTiles ve MapLibre kullanır. Kapı numaralarını, tek yönleri, köprüleri ve önemli yapıları gösterir. Almanya, Avusturya ve İsviçre'de açıktır; diğer yerlerde standart OSM haritası görünür.

## Hemen görünür {#sofort-sichtbar}

Yeni, değiştirilen ve silinen noktalar geçici olarak tarayıcıya kaydedilir ve haritada hemen çizilir. Böylece veri kaynakları yenilenmeden değişikliği görürsünüz.

## 3 metrelik kaydırma {#versatz}

:::diagram offset
GPS konumundan bakış yönünde 3 m ilerlenir ve işaretçi oraya konur.
:::

Deklanşöre basınca uygulama 20 saniyeden yeni, en fazla 40 m hata paylı GPS konumunu alır. GPS yönünü, yoksa pusulayı kullanır. geolib yeryüzünün eğriliğini hesaba katar. Yön yoksa işaretçi GPS konumunda kalır; sonrasında yaklaşık 200 m içinde taşınabilir.

## OAuth 2.0 ve PKCE ile giriş {#anmeldung}

:::steps
1. Uygulama rastgele kod doğrulayıcı, SHA-256 meydan okuması ve state oluşturur.
2. OpenStreetMap'ten `read_prefs` ve `write_api` izinlerini ister.
3. **OpenStreetMap'te** giriş yaparsınız; uygulama parolanızı görmez.
4. Uygulama dönüşteki state değerini doğrular ve tek kullanımlık kodu erişim anahtarıyla değiştirir.
5. Anahtar tarayıcıda saklanır ve süresi dolmadan yenilenir.
:::

## OpenStreetMap'e yükleme {#hochladen}

:::diagram upload
Her yükleme bir değişiklik kümesi açar, bir nokta yazar ve kümeyi kapatır.
:::

Uygulama OSM API 0.6 ile değişiklik kümesi açar, nokta oluşturur, düzenler veya siler ve kapatır. Çakışmada hiçbir şeyi ezmez. Yalnızca değişen etiketleri yazar; OSM çizgisinin parçası olan noktalar serbestçe taşınamaz.

## Yazılan etiketler {#tags}

Hidrantlarda `emergency=fire_hydrant` ve türe uygun etiket; depolarda `emergency=water_tank`, emiş noktalarında `emergency=suction_point`, AED'lerde `emergency=defibrillator` kullanılır. Yer, çap, kaynak, numara ve not gibi ayrıntılar yalnızca girildiyse kaydedilir. AED etiketleri silinmez. [taginfo](/taginfo.json) dosyasına bakın.

## Fotoğraf ve EXIF {#foto}

Fotoğraf bellekte blob olarak tutulur ve gönderilmez. Kaydedilen JPEG kopyasına `piexifjs` GPS konumunu EXIF'e ekleyebilir.

## Rütbe {#rang}

Overpass, OSM adınızla son düzenlenen hidrant, emiş noktası ve depoları sayar. Sonuç bir saat tutulur.

## Güvenlik {#sicherheit}

Content Security Policy komut dosyalarını ve bağlantıları izin verilen hizmetlerle sınırlar. Harici script, takip, reklam veya çerez yoktur. OSM metni güvenli biçimde metin olarak gösterilir. Bağımlılıklar `npm audit` ile kontrol edilir. Güvenlik sorunlarını [info@openfiremap.org](mailto:info@openfiremap.org) adresine özel olarak bildirin.

## Teknik gizlilik {#datenschutz}

Harita ve veri hizmetleri IP adresini ve harita alanını görür; yükleme sırasında Nominatim hidrant konumunu, OSM ise erişim anahtarı ve düzenlemeleri alır. Telefon erişim anahtarı, ad, dil, harita stili, konum ve önbelleği saklar. Fotoğraflar saklanmaz veya gönderilmez. [Gizlilik bildirimi](/datenschutz/#tr) bölümüne bakın.

## Kalite ve yayın {#qualitaet}

GitHub Actions lint, güvenlik, çeviri, birim ve entegrasyon testlerini; derleme ve mobil E2E kontrollerini çalıştırır. Tümü başarılı olunca yeni sürüm GitHub Pages'te yayınlanır.

## Bu belgeler {#doku}

Sayfalar `help/` klasöründeki Markdown dosyalarından üretilir. Playwright GPS, pusula, kamera ve girişi taklit ederek telefon boyutunda ekran görüntüleri alır. Hiçbir şey yüklenmez.

## Bağlantılar {#links}

- [GitHub kaynak kodu](https://github.com/FrnkMrz/hydranten-app)
- [OpenFireMap](https://openfiremap.org/)
- [OSM Wiki: hidrantlar](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Dfire_hydrant)
- [OSM Wiki: defibrilatörler](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Ddefibrillator)
- [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API)
- [OpenStreetMap OAuth 2.0](https://wiki.openstreetmap.org/wiki/OAuth)
