---
title: <em>地图。</em>
nav: 地图
eyebrow: 主屏幕
icon: i-map
summary: 图标、数据状态、地图样式和按钮说明。
description: 介绍主屏幕上的消火栓、取水点、AED、当前位置、数据状态和地图样式。
lead: 主屏幕显示附近已记录的信息，也能快速发现尚无消火栓数据的区域。
order: 2
---

## 概览 {#ueberblick}

:::figure home spots=hydrant,aed,me,fullscreen,locate,start,language,account,info
主屏幕：上方是附近地图，下方有四个步骤和“开始”按钮。
:::

1. **消火栓：** 红点。点击可查看或编辑数据。
2. **AED：** 带心形的绿色图标。
3. **你的位置：** 蓝色图钉表示 GPS 位置。
4. **放大地图：** 打开全屏地图。
5. **我的位置：** 获取新 GPS 位置并将地图移至当前位置。
6. **开始：** 打开相机以添加消火栓。
7. **语言：** 从 15 种语言中选择，选择会被保存。
8. **账户：** 打开设置，显示 OSM 登录或你的用户名。
9. **信息：** 版本、文档、版权信息和隐私声明。

## 图标含义 {#symbole}

| 图标 | 含义 | OSM 标签 |
| --- | --- | --- |
| 红点 | 地上、地下、墙式或干式消火栓 | `emergency=fire_hydrant` |
| 蓝点 | 水箱或吸水点 | `emergency=water_tank`, `emergency=suction_point` |
| 带心形的绿方块 | AED | `emergency=defibrillator` |
| 蓝色图钉 | 你的位置 | – |

新增或删除的点会立即显示，无需等待数据源更新。详见[技术说明](../technology/#sofort-sichtbar)。

## 地图范围 {#ausschnitt}

地图从当前位置附近开始。你可以向各方向移动约 **200 米**，也可以用双指缩放。这样只能记录能在现场核实的信息。查看其他地区可使用 [OpenFireMap](https://openfiremap.org/)。

:::figure map-full spots=close,locate
全屏地图：(1) 返回普通视图，(2) 重新获取当前位置。
:::

## 数据状态 {#datenstand}

顶部提示会说明数据正在加载、服务器响应较慢、更新已完成，或目前只能显示上次加载的数据。遇到问题时检查网络，再点击定位按钮。

在德国、奥地利、瑞士、列支敦士登和卢森堡，应用先加载 OpenFireMap 区域数据，再检查 OSM 的最新改动。其他地区直接查询 Overpass。

## 地图样式 {#kartenstil}

设置中可选 OpenFireMap、标准、卫星或地形图。OpenFireMap 面向消防工作，显示消火栓、地址、单行道、桥梁和重要建筑，在德国、奥地利和瑞士可用；其他地区显示标准 OSM 地图。卫星图便于精准放置，OpenTopoMap 可查看地形。

## 信息与法律事项 {#info}

:::figure info
信息窗口：应用版本、指南、提示、版权信息、隐私声明和许可证。
:::

点击右下角的 **ⓘ** 可查看文档、版权信息和隐私声明。**Hydranten Jäger 不是应急工具。**数据可能不完整或过时。
