---
title: 技術的な<em>仕組み。</em>
nav: 技術情報
eyebrow: 内部の仕組み
icon: i-code
topnav: yes
summary: データソース、3 m補正、OAuth、アップロード、安全性。
description: Hydranten Jägerの仕組み。独自サーバーを持たないウェブアプリ、地図データ、位置補正、OAuth 2.0、OpenStreetMapへのアップロードとプライバシー。
lead: タップしたときに何が起きるかを知りたい方向けの説明です。処理はブラウザー内で行い、データはOpenStreetMapに直接保存します。
order: 9
---

## 概要 {#ueberblick}

:::diagram architecture
アプリはすべてブラウザー内で動き、OpenStreetMap、地図データソース、地図タイルサーバーと直接通信します。ユーザーデータを保存するHydranten Jäger独自サーバーはありません。
:::

- **独自バックエンドなし。** hydrantenjaeger.deは静的ファイル（GitHub Pages）を配信します。それ以外の処理はブラウザー内です。
- **データはOpenStreetMapに保存。** 入力内容は[Open Database License](https://www.openstreetmap.org/copyright)のもとで公開地図に直接登録されます。
- **オープンソース。** ソースコードは[GitHub](https://github.com/FrnkMrz/hydranten-app)でMITライセンスにより公開されています。

## ウェブアプリ {#web-app}

| 技術 | 用途 |
| --- | --- |
| **Vanilla JavaScript**（ES modules） | フレームワークを使わないアプリ本体。軽量です。 |
| **Vite** | 開発サーバーと本番ビルド。 |
| **Tailwind CSS** | スタイル。 |
| **Leaflet** | ホーム画面とフォームの地図。 |
| **vite-plugin-pwa / Workbox** | Service Worker。アプリのオフライン利用と更新通知。 |
| **geolib** | 3 mオフセットの測地計算。 |
| **piexifjs** | 保存写真のEXIFにGPS位置を書き込みます。 |
| **pmtiles**とベクタータイル | 地域消火栓データとOpenFireMap地図の読み込み。 |
| **MapLibre GL** | WebGLでOpenFireMapの地図を描画。 |

プログレッシブウェブアプリとして、HTML、JavaScript、CSS、アイコンを端末に保存し、すばやく起動します。地図タイルと消火栓データには通信が必要です。1時間ごとに新しいバージョンを確認し、更新前に確認を求めます。

## 消火栓データの取得 {#daten-laden}

:::diagram loading
まず高速な地域データを読み込み、次にOverpassから最新情報を取得します。対象地域外ではOverpassに直接問い合わせます。
:::

表示範囲のズームレベル14以上で、`emergency=fire_hydrant`、`water_tank`、`suction_point`、`defibrillator`タグの地点を読み込みます。

:::steps
1. **地域データ：** ドイツ、オーストリア、スイス、リヒテンシュタイン、ルクセンブルクでは、[OpenFireMapの処理基盤](https://openfiremap.org/)がOpenStreetMapから定期生成するPMTilesを読み込みます。HTTP range requestで必要なタイルだけ取得します。
2. **最新情報：** 次にOverpassへデータより**新しい**地点を問い合わせて置き換えます。失敗時も地域データは表示されます。
3. **Overpassへ直接接続：** 対象地域外、または地域データに接続できない場合、すべての地点をOverpassから取得します。
:::

**Overpassの冗長化：** 公開サーバーが混雑するため、`overpass-api.de`、`lz4.overpass-api.de`、`z.overpass-api.de`、`overpass.kumi.systems`を順番に利用します。通信エラー、12秒のタイムアウト、過負荷（429、5xx）などでは次のサーバーに切り替えます。制限されたサーバーは30〜90秒休止します。不正なクエリを示すHTTP 400では再試行しません。

**キャッシュ：** 読み込み済み領域を最大12件、3分間メモリーに保持し、小さな地図移動で再取得しないようにします。

## OpenFireMapの背景地図 {#grundkarte}

既定の*OpenFireMap*はベクター地図です。`pipeline.openfiremap.org`のPMTilesから表示範囲の部分だけ読み込み、MapLibreでOpenStreetMap地図の上に描画します。緊急対応向けに、落ち着いた配色、早い段階から読める番地、一方通行の矢印、橋、トンネル、踏切、重要な建物を表示します。

ドイツ、オーストリア、スイスで利用できます。対象外、ファイルやrange requestに接続できない場合、またはWebGLが使えない場合は、下のOpenStreetMap地図がそのまま表示されます。消火栓の地点データは独立しており、地図の上に常に表示されます。

## すぐに地図へ反映 {#sofort-sichtbar}

変更後、Overpassや地域データに反映されるまで時間がかかります。すぐ見えるよう、新規・変更・削除地点をブラウザー保存領域（`created_hydrants`、`updated_hydrants`、`deleted_hydrants`）に記録し、読み込んだデータに重ねて表示します。これは**楽観的UI**と呼ばれます。

## 3 mの位置補正 {#versatz}

:::diagram offset
GPS位置から向いている方角へ3 m進んだ地点にマーカーを置きます。
:::

1. **位置：** シャッターを押すと高精度の最新位置（`enableHighAccuracy`）を取得します。20秒以内、精度40 m以内の位置だけを使います。
2. **方角：** GPSに進行方向があれば使用し、なければAndroidの`deviceorientationabsolute`、iPhoneの`webkitCompassHeading`を使います。ローパスフィルター（係数0.15）で揺れを抑えます。
3. **計算：** geolibの`computeDestinationPoint`で、平面地図ではなく地球楕円体上の3 m先の地点を求めます。
4. **方角なし：** マーカーはGPS位置に置きます。

その後マーカーを動かせるのは位置から約200 m（±0.002°）までです。遠方の地点を誤登録しないためです。

## OAuth 2.0とPKCEでログイン {#anmeldung}

独自サーバーを持たないアプリに推奨される**OAuth 2.0認可コードフローとPKCE**を使います。

:::steps
1. ランダムな**コード検証子**を作り、SHA-256で**コードチャレンジ**を生成します。偽装応答を防ぐランダムな**state**も作ります。
2. `openstreetmap.org/oauth2/authorize`に移動し、`read_prefs`（ユーザー名の読み取り）と`write_api`（地図データの編集）を要求します。
3. **OpenStreetMap上で**ログインします。アプリはパスワードを受け取りません。
4. OSMから一度限りのコードが戻ります。stateを検証し、コードと検証子をアクセストークンと交換します。
5. トークンは端末のブラウザー保存領域（`osm-auth`）に入り、期限前に自動更新されます。
:::

PKCEではクライアントIDは公開情報であり、秘密にする必要はありません。

## OpenStreetMapへのアップロード {#hochladen}

:::diagram upload
アップロードごとに小さな変更セットを作成し、地点を1つ書き込み、閉じます。
:::

すべての変更はOSM API 0.6を通じて3段階で行います。

1. `PUT /changeset/create`で変更セットを開き、`created_by=Hydranten Jäger v<version>`、`comment`、`locale`タグを付けます。説明に使う地名は事前に**Nominatim**で逆引きします。
2. **地点を書き込む：** 新規は`PUT /node/create`、編集は読み込み時のバージョン番号を指定して`PUT /node/<id>`、削除は`DELETE /node/<id>`です。
3. `PUT /changeset/<id>/close`で変更セットを閉じます。

編集では変更したタグだけを保存します。編集中に他の人が変更した場合（バージョン不一致、**409 Conflict**）、上書きしません。最新状態を読み込み、差分を表示して、下書きを残すか再読み込みするか選べます。位置変更はOSM APIでウェイに属さないと確認できる場合だけ可能です。不明ならロックします。送信前に値をXMLエスケープし、Node IDと変更セットIDを検証します。

## 保存されるタグ {#tags}

| アプリでの種類 | タグ |
| --- | --- |
| 地上式 | `emergency=fire_hydrant` + `fire_hydrant:type=pillar` |
| 地下式 | `emergency=fire_hydrant` + `fire_hydrant:type=underground` |
| 壁面式 | `emergency=fire_hydrant` + `fire_hydrant:type=wall` |
| 乾式 | `emergency=fire_hydrant` + `fire_hydrant:type=dry_hydrant` |
| 貯水槽 | `emergency=water_tank` |
| 吸水地点 | `emergency=suction_point` |
| 除細動器 | `emergency=defibrillator` |

種類や入力内容に応じて、場所は`fire_hydrant:position`、直径は`fire_hydrant:diameter`、容量は`water_tank:volume`、番号は`ref`、水源は`water_source`、標識は`fire_hydrant:diameter:signed`と`ref:signed`、メモは`note`として保存します。AEDの詳細タグは[除細動器](../aed/#angaben)をご覧ください。

編集時は変更したタグだけを保存します。種類変更でタグがなくなる場合は事前に表示します。AEDのタグは削除しません。使用タグの一覧は機械可読の[taginfoファイル](/taginfo.json)にもあります。

## 写真とEXIF {#foto}

写真はカメラ画像から`<canvas>`で作成され、blobとしてメモリー内に置かれます。送信されません。コピーを保存すると、`piexifjs`が消火栓の位置をJPEGのGPS EXIFに書き込みます。スマートフォンでは共有メニュー（Web Share API）を開き、パソコンではダウンロードを開始します。

## ランク {#rang}

ランク計算ではOverpassに問い合わせ、OSMユーザー名で最後に編集された`emergency=fire_hydrant`、`suction_point`、`water_tank`の地点数を数えます（`node(user:"…")`と`out count`）。地図範囲のない世界規模の検索です。同じ4サーバーを使い、最大50秒待ちます。結果は1時間保存されます。

## セキュリティ {#sicherheit}

- **コンテンツセキュリティポリシー：** スクリプトはアプリ自身からのみ読み込み、通信先もOpenStreetMap、Overpass、Nominatim、OpenFireMap基盤、地図タイルに限定します。インラインスクリプト、プラグイン、フレームは禁止です。
- **外部スクリプトなし。** 追跡、広告、Cookieもありません。
- **OSMデータは信頼しないテキストです。** 名前やタグはエスケープするか`textContent`として扱い、HTMLにしません。
- **Referrerポリシー**は`strict-origin`です。他サービスに伝わるのはhydrantenjaeger.deからのアクセスまでで、ページ情報は伝わりません。
- **依存関係：** CIは各ビルドで`npm audit`を実行します。

セキュリティ問題を見つけた場合は公開せず、[info@openfiremap.org](mailto:info@openfiremap.org)へご連絡ください。

## 技術的なプライバシー {#datenschutz}

| 接続先 | 情報 | タイミング |
| --- | --- | --- |
| GitHub Pages（hydrantenjaeger.de） | IPアドレス（ホストのサーバーログ） | アプリや文書を開くとき |
| 地図タイル：OpenStreetMap、Esri、OpenTopoMap | IPアドレス、地図範囲 | 地図表示時。スタイルによる |
| OpenFireMap基盤 | IPアドレス、地図範囲 | DE、AT、CH、LI、LUで消火栓を読み込み、DE、AT、CHで背景地図を表示するとき |
| Overpassサーバー | IPアドレス、地図範囲、ランク照会時のOSM名 | 消火栓読み込み・ランク照会時 |
| Nominatim | IPアドレス、消火栓の位置 | アップロード時（変更説明の地名取得） |
| OpenStreetMap | トークン、消火栓情報、位置 | ログイン、アップロード、編集、削除時 |

端末の`localStorage`にはトークン（`osm-auth`）、OSM名とプロフィール画像、言語、地図スタイル、最後の位置、即時表示用の一覧、ランク数のキャッシュを保存します。写真やカメラ画像は保存・送信されません。法的な本文は[プライバシーポリシー](/datenschutz/#ja)をご覧ください。

この文書は他サーバーから何も読み込みません。フォント、スクリプト、分析ツールもありません。

## 品質とリリース {#qualitaet}

コード変更はGitHub Actionsのパイプラインを通ります。

1. ESLintによる**Lint**と依存関係の**セキュリティ検査**。
2. **翻訳：** 15言語すべてに全UI文言が必要です。ドイツ語と英語は必須です。
3. Vitestによる**ユニット・統合テスト**：タグ、ログイン、Overpass切替、安全性、プライバシーページ。
4. この文書を含む**本番ビルド**。
5. PlaywrightでPixel 5とiPhone 12を模した**モバイルE2Eテスト**。登録、編集、ログイン、地図、法的ページを確認します。

すべて成功すると、新バージョンがGitHub Pagesで公開されます。

## このドキュメント {#doku}

文書はプロジェクトの`help/`にあるMarkdownから生成します。Playwrightスクリプトは実際のアプリから、GPS、コンパス、カメラ、ログインを模したスマートフォン形式のスクリーンショットを自動撮影します。ボタン位置も測定し、画面変更後も図の番号を正しく保ちます。撮影画像はアップロードされません。

## リンク {#links}

- [GitHubのソースコード](https://github.com/FrnkMrz/hydranten-app)
- [OpenFireMap](https://openfiremap.org/)：データを使った地図
- [OSM Wiki：消火栓](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Dfire_hydrant)
- [OSM Wiki：除細動器](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Ddefibrillator)
- [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API)
- [OpenStreetMap OAuth 2.0](https://wiki.openstreetmap.org/wiki/OAuth)
