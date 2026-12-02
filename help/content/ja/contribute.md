---
title: <em>参加する。</em>
nav: 参加する
eyebrow: コミュニティ
icon: i-people
summary: 現地確認、報告、翻訳、開発、データ活用。
description: Hydranten Jägerを手伝う方法。消火栓の確認、不具合報告、翻訳、開発、データ活用。
lead: 登録する消火栓ひとつひとつが役立ちます。もっと参加したい方へ、スマートフォン片手の散歩からPull Requestまで方法を紹介します。
order: 10
---

## 現地でできること {#unterwegs}

- **未登録の場所を探す：** 地図で赤い地点のない道路を見つけ、次の散歩で確認します。
- **登録済み情報を確認：** 種類、場所、直径は正しいですか？修正も新規登録と同じくらい大切です。[確認と編集](../edit/)をご覧ください。
- **標識を読む：** 地下式消火栓は直径が標識に書かれていることがよくあります。正確に入力すると情報が役立ちます。
- **除細動器を登録：** 市役所、スーパー、スポーツ施設などにAEDがあれば、利用時間も含めて登録します。[除細動器](../aed/)をご覧ください。

## 消防署向け {#feuerwehren}

消防署は地域の消火栓をよく知っています。Hydranten Jägerを使った合同確認会は地域把握の訓練になり、OpenStreetMapの情報も更新できます。自由な地図を使うすべての人や近隣の消防署にも役立ちます。

[OpenFireMap](https://openfiremap.org/)では地域の消火栓を確認し、PDFの消火栓図を印刷できます。[消防署向けOpenFireMapヘルプ](https://openfiremap.org/help/fire-brigades/)に進め方が記載されています（ドイツ語）。

:::warn 公式資料のデータ
水道事業者や自治体の図面をOpenStreetMapへ転記できるのは、明示的な許可がある場合だけです。現地で自分が確認した情報はいつでも登録できます。
:::

## 不具合とアイデア {#feedback}

動作しないことやアイデアがあれば、[GitHubでIssue](https://github.com/FrnkMrz/hydranten-app/issues)を作成するか、[info@openfiremap.org](mailto:info@openfiremap.org)へご連絡ください。次の情報があると役立ちます。

- スマートフォンの機種とブラウザー（例：*iPhone 15、Safari*）
- 操作内容と起きたこと
- スクリーンショット

## 翻訳 {#uebersetzen}

アプリは15言語に対応しています。このドキュメントは現在、ドイツ語、英語、アラビア語、チェコ語、スペイン語、フランス語、クロアチア語、イタリア語、日本語、韓国語、オランダ語、ポーランド語、ポルトガル語、トルコ語で利用できます。ほかの言語も順次追加します。いずれかの言語を話し、文章を確認したい方はご連絡ください。新しい言語を追加する手順は、プロジェクト内の`help/TRANSLATING.md`にあります。

## 開発 {#code}

Hydranten JägerはMITライセンスのオープンソースです。ローカルで起動する手順です。

```bash
git clone https://github.com/FrnkMrz/hydranten-app.git
cd hydranten-app
npm install
npm run dev
```

Pull Requestを出す前に`npm test`と`npm run lint`を実行してください。アプリの新しい文言は`src/locales/`内のすべての言語ファイルに追加します。ドキュメントは`help/content/`にあります。`npm run help:shots`でスクリーンショットを再撮影できます。

## データを使う {#daten}

Hydranten Jägerで登録した情報はOpenStreetMapに保存され、[Open Database License](https://www.openstreetmap.org/copyright)が適用されます。*「© OpenStreetMap contributors」*と表示し、変更を同じライセンスで共有すれば、自分の地図や活動計画にも自由に使えます。

[Overpass Turbo](https://overpass-turbo.eu/)で、たとえば自治体内の全消火栓を簡単に検索できます。すぐ使える地図やエクスポートは[OpenFireMap](https://openfiremap.org/)にあります。
