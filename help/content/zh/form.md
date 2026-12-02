---
title: 添加<em>详细信息。</em>
nav: 填写信息
eyebrow: 第 3、4 步
icon: i-pencil
topnav: yes
summary: 类型、位置、口径、标牌及上传。
description: 核对位置，选择类型和所在位置，填写口径、编号、水源和标牌信息，然后上传到 OpenStreetMap。
lead: 拍照后核对位置并选择消火栓类型。几乎没有必填项；不确定的信息请留空。
order: 4
---

## 表单界面 {#formular}

:::figure form-top spots=back,marker,expand,photo,type,upload
顶部是带标记的地图和照片，下方为详细信息，最底部是上传按钮。
:::

1. **返回：**丢弃照片并重新打开相机。
2. **标记：**消火栓将添加在此处；可以移动标记。
3. **放大地图：**全屏地图，便于精确放置。
4. **照片：**点击可放大和保存。
5. **类型：**选择现场看到的设施类型。
6. **上传到 OSM：**将消火栓保存到 OpenStreetMap。

## 核对位置 {#position}

地图右上角会显示 GPS 精度，例如*“GPS 精度 ±4 米。保存前请核对位置。”*精度较差时请仔细检查。

标记是否正好在消火栓上？否则可以：

- **拖动：**用手指把标记移到正确位置。
- **点击：**点击地图，标记就会跳到那里。
- **精确放置：**点击左下角按钮放大地图。卫星图尤其方便辨认路缘和草地边界。

地图可在你的位置周围约 200 米范围内移动，无法添加更远处的设施。

## 选择类型 {#typ}

选择现场实际看到的类型。不确定时，只选你能确认的类型，其他信息留空。

<div class="types">
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-pillar"/></svg><div><h3>地上式消火栓</h3><p>露出地面的立柱，通常为红色或黄色，侧面有出水口。</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-underground"/></svg><div><h3>地下式消火栓</h3><p>地面上的井盖，附近墙面或立柱上通常有红白标牌。</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-wall"/></svg><div><h3>墙式消火栓</h3><p>建筑墙内或墙上的接口，通常藏在小门后。</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-dry"/></svg><div><h3>干式消火栓</h3><p>无压固定管道，由消防队通过它抽水。</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-cistern"/></svg><div><h3>蓄水池／水箱</h3><p>地下消防水池，通常带有标牌和吸水接口。</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-suction"/></svg><div><h3>吸水点</h3><p>消防队可从池塘、湖泊或河流直接取水的地点。</p></div></article>
</div>

列表最下方还有**除颤器（AED）**。选择它可添加 AED，而非消火栓；表单会切换为专用字段，见[AED 页面](../aed/)。

:::figure form-type spots=main,more,aed,sign
类型选择：(1) 两种常见类型，(2) 其他供水点，(3) 除颤器，(4) 仅地下式消火栓需要填写的标牌信息。
:::

### 地下式消火栓的标牌 {#schild}

地下式消火栓可能被雪、落叶或停车遮住，标牌可帮助定位。德国常见红边标牌，带大写 **H**、口径和两个距离数字。请选择：

- 有标牌时选**有**；
- 确认没有时选**没有**；
- 看不到或不确定时选**未知**。

例如标牌写着 *H 100*，其中 **100** 表示管道直径（毫米），填入下方“口径”。

## 位置与详细信息 {#details}

:::figure form-details spots=position,diameter,ref,source
类型下方的详细信息：(1) 所在位置，(2) 口径，(3) 编号，(4) 水源。
:::

以下字段均为选填；留空的内容不会保存。

| 字段 | 填写内容 | 对应标签 |
| --- | --- | --- |
| **所在位置** | 人行道、车道、停车位、绿地或未知。 | `fire_hydrant:position` |
| **口径／尺寸** | 标牌上的管径，单位毫米，例如 `80`、`100`、`150`。仅消火栓适用。 | `fire_hydrant:diameter` |
| **容量** | 水量，单位立方米，例如 `100`。仅蓄水池适用。 | `water_tank:volume` |
| **编号／参考号** | 消火栓或标牌上的编号。 | `ref` |
| **水源** | 水的来源。新建消火栓默认选择自来水管网；吸水点可选池塘或河流。 | `water_source` |
| **备注** | 给其他制图者的提示，例如“井盖常被车辆遮挡”。备注会公开保存。 | `note` |

:::warn 只填写确认的信息
错误口径比不填更糟。消防队会依据这些数据进行规划。请读取标牌或设备上的信息，不要猜测。
:::

## 上传 {#hochladen}

确认无误后点击**上传到 OSM**。应用依次执行：

:::steps
1. **查询地名：**应用通过 Nominatim 查询街道和城镇，并把名称写入变更说明。
2. **创建变更集：**OpenStreetMap 创建变更集，例如“通过 Hydranten Jäger 在 Nürnberg 添加消火栓”。
3. **保存消火栓：**创建带有相应标签的地图点。
4. **关闭变更集：**完成后显示新节点 ID 和变更集编号。
:::

:::figure upload
上传成功后，应用显示操作记录、新消火栓的节点 ID 和变更集编号。
:::

点击**完成**返回首页，新消火栓会立即显示在地图上。

:::note 其他人何时能看到？
数据会立即保存到 OpenStreetMap。OpenFireMap 等地图通常会在几分钟到几小时内更新。
:::

### 上传遇到问题 {#fehler}

- **“未找到 OSM 凭据”：**尚未连接 OpenStreetMap。请在设置中登录，见[开始使用](../getting-started/#anmelden)。
- **“上传失败”：**通常是网络中断。检查网络后重试，表单内容会保留。
- 更多帮助请看[常见问题](../faq/#probleme)。
