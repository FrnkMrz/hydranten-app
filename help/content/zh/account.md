---
title: 账户、等级<em>与历史。</em>
nav: 账户与等级
eyebrow: 设置
icon: i-rank
summary: 等级、历史记录、退出登录和重置应用。
description: Hydranten Jäger 设置：OSM 账户、地图样式、消防队等级、更改历史和应用重置。
lead: 设置页面显示你的 OpenStreetMap 账户、计入等级的消火栓数量，以及最近进行的更改。
order: 7
---

## 设置页面 {#einstellungen}

点击首页底部显示姓名（或 *OSM 登录*）的按钮即可打开设置。

:::figure settings spots=style,account,history,back
设置页面：(1) 地图样式，(2) OSM 账户，(3) 历史记录，(4) 返回地图。
:::

1. **地图样式：**OpenFireMap、标准、卫星或地形图，参见[地图](../map/#kartenstil)。
2. **OSM 账户：**显示 OpenStreetMap 用户名，可在此登录或退出。
3. **历史记录：**最近进行的编辑。
4. **返回：**回到首页。

再往下可查看你的**等级**、文档链接和应用重置选项。

## 消防队等级 {#dienstgrade}

每记录一定数量的消火栓，你就会晋升一个巴伐利亚志愿消防队等级。这只是鼓励参与的小机制，并非资质认证。

:::pair
:::figure settings-rank
当前等级、徽章以及升到下一级所需的进度。
:::
:::figure ranks
点击当前等级可查看所有等级；已达到的等级会高亮显示。
:::
;;;

| 等级 | 消火栓数量 |
| --- | ---: |
| Feuerwehranwärter（见习队员） | 0 |
| Feuerwehrmann（消防员） | 10 |
| Oberfeuerwehrmann（高级消防员） | 50 |
| Hauptfeuerwehrmann（主任消防员） | 100 |
| Löschmeister（灭火班长） | 200 |
| Oberlöschmeister（高级灭火班长） | 400 |
| Hauptlöschmeister（主任灭火班长） | 600 |
| Brandmeister（消防长） | 1,000 |
| Oberbrandmeister（高级消防长） | 2,500 |
| Hauptbrandmeister（主任消防长） | 5,000 |
| Kommandant（指挥官） | 10,000 |
| Kreisbrandmeister（县消防队长） | 25,000 |
| Kreisbrandinspektor（县消防督察） | 50,000 |
| Kreisbrandrat（县消防总监） | 100,000 |


### 哪些记录计入？ {#was-zaehlt}

应用统计由你的 OSM 账户最后编辑的地上式、地下式、墙式、干式消火栓、蓄水池和吸水点。**除颤器不计入**消火栓等级。OpenStreetMap 的公开数据可能会因他人编辑而改变统计结果。

## 更改历史 {#verlauf}

:::figure history
历史记录：最近十个变更集，含日期、说明和使用的程序。
:::

**历史记录**列出你在 OpenStreetMap 中最近完成的十个变更集。点击条目编号可在 openstreetmap.org 查看详情及保存的标签。

## 退出登录 {#abmelden}

在设置中的 OSM 账户区域点击**退出登录**。应用会移除保存在本机浏览器中的访问令牌；已上传的编辑仍公开保留在 OpenStreetMap。

## 重置应用 {#zuruecksetzen}

若应用卡住或数据异常，可在设置中选择**紧急重置应用**。这会清除本机保存的登录状态和缓存；随后需要重新登录。它不会撤销或删除已上传到 OpenStreetMap 的数据。
