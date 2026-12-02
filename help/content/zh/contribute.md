---
title: 一起<em>参与。</em>
nav: 参与贡献
eyebrow: 社区
icon: i-people
summary: 现场核查、反馈问题、翻译、编写代码和使用数据。
description: 除绘制地图以外，参与 Hydranten Jäger 的方式：核查消火栓、报告问题、翻译、编写代码和使用数据。
lead: 每添加一处消火栓都有帮助。若想做得更多，可以从带着手机散步到提交拉取请求，选择适合自己的方式。
order: 10
---

## 走访现场 {#unterwegs}

- **补齐空白：**看看地图上哪些街道还没有红点，散步时顺路核查。
- **检查已有记录：**类型、位置和口径是否准确？更正错误和新增记录同样有价值。参见[核查与编辑](../edit/)。
- **查看标牌：**地下式消火栓的口径通常写在标牌上，准确记录会让数据更有用。
- **添加除颤器：**市政厅、超市或体育俱乐部是否有 AED？记录设备和开放时间。参见[除颤器](../aed/)。

## 面向消防队 {#feuerwehren}

消防队通常最了解本地的消火栓。组织一次 Hydranten Jäger 集体走访，既能熟悉辖区，也能更新 OpenStreetMap 数据。所有使用开放地图的人都会受益，包括邻近消防队。

在 [OpenFireMap](https://openfiremap.org/) 上可查看辖区内的消火栓，并将消火栓图打印为 PDF。消防队操作说明见 [OpenFireMap 消防队帮助](https://openfiremap.org/help/fire-brigades/)（仅德语，适用于德国）。

:::warn 官方资料
只有获得供水单位或市政府明确许可，才可以把其图纸复制到 OpenStreetMap。你亲自在现场看到的信息始终可以记录。
:::

## 问题与建议 {#feedback}

遇到问题或有想法？请在 [GitHub 提交问题](https://github.com/FrnkMrz/hydranten-app/issues)，或写信至 [info@openfiremap.org](mailto:info@openfiremap.org)。请提供：

- 手机型号和浏览器（例如 *iPhone 15、Safari*）；
- 你进行了什么操作、出现了什么情况；
- 截图。

## 翻译 {#uebersetzen}

应用支持 15 种语言，文档目前提供德语、英语和中文。其他语言将陆续推出。若你会其中一种语言并愿意校对文本，欢迎联系我们。新增文档语言的指南位于项目的 `help/TRANSLATING.md`。

## 代码 {#code}

Hydranten Jäger 采用 MIT 许可证开源。若要在本机运行：

```bash
git clone https://github.com/FrnkMrz/hydranten-app.git
cd hydranten-app
npm install
npm run dev
```

提交拉取请求前，请运行 `npm test` 和 `npm run lint`。应用界面新增文案应添加到 `src/locales/` 的全部语言文件中；文档页面位于 `help/content/`。运行 `npm run help:shots` 可重新生成截图。

## 使用数据 {#daten}

通过 Hydranten Jäger 绘制的数据属于 OpenStreetMap，遵循[开放数据库许可](https://www.openstreetmap.org/copyright)。你可以自由使用，包括制作自己的地图和行动图；请注明“© OpenStreetMap contributors”，并以相同许可分享修改内容。

使用 [Overpass Turbo](https://overpass-turbo.eu/) 可轻松查询数据，例如查找所在城市的所有消火栓。[OpenFireMap](https://openfiremap.org/) 提供现成地图和数据导出。
