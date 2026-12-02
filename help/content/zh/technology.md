---
title: 技术<em>原理。</em>
nav: 技术说明
eyebrow: 工作原理
icon: i-code
topnav: yes
summary: 数据来源、三米定位、OAuth、上传、安全和隐私。
description: 了解 Hydranten Jäger 的实现：无自有服务器的 Web 应用、OpenFireMap 与 Overpass 数据、三米偏移、OAuth 2.0 PKCE、OpenStreetMap 上传和隐私保护。
lead: 面向想了解点击按钮后发生什么的读者。简单来说，所有操作都在浏览器中进行，数据直接存入 OpenStreetMap。
order: 9
---

## 概览 {#ueberblick}

:::diagram architecture
应用完全运行在浏览器中，直接连接 OpenStreetMap、地图数据源和底图服务器。Hydranten Jäger 没有保存用户数据的自有服务器。
:::

- **没有自有后端。**hydrantenjaeger.de 只提供静态文件（GitHub Pages），其余操作在浏览器中完成。
- **数据属于 OpenStreetMap。**你填写的信息直接写入开放地图，并遵循[开放数据库许可](https://www.openstreetmap.org/copyright)。
- **开源。**完整代码位于 [GitHub](https://github.com/FrnkMrz/hydranten-app)，采用 MIT 许可证。

## Web 应用 {#web-app}

| 组成部分 | 用途 |
| --- | --- |
| **原生 JavaScript**（ES 模块） | 无框架构建应用，小巧、加载快。 |
| **Vite** | 开发服务器和生产构建。 |
| **Tailwind CSS** | 界面样式。 |
| **Leaflet** | 首页和表单中的地图。 |
| **vite-plugin-pwa / Workbox** | Service Worker：离线保存应用文件并提示更新。 |
| **geolib** | 计算三米地理偏移。 |
| **piexifjs** | 将 GPS 写入保存照片的 EXIF 信息。 |
| **PMTiles 与矢量瓦片** | 读取区域消火栓数据集和 OpenFireMap 地图。 |
| **MapLibre GL** | 使用 WebGL 绘制 OpenFireMap 矢量底图。 |

这是一个**渐进式 Web 应用（PWA）**。Service Worker 会缓存 HTML、JavaScript、CSS 和图标，让应用快速启动。地图瓦片和消火栓数据仍需联网。应用每小时检查新版本，重新加载前会征求确认，避免丢失正在填写的记录。

## 消火栓数据从哪里来 {#daten-laden}

:::diagram loading
先读取快速的区域数据集，再从 Overpass 获取实时更新；区域外则直接查询 Overpass。
:::

从缩放级别 14 起，应用加载可视地图区域内带有 `emergency=fire_hydrant`、`water_tank`、`suction_point` 和 `defibrillator` 标签的点。

:::steps
1. **区域数据集：**若区域位于德国、奥地利、瑞士、列支敦士登或卢森堡，应用从 [OpenFireMap 流程](https://openfiremap.org/)（`pipeline.openfiremap.org`）生成的 PMTiles 文件读取数据。该文件定期由 OpenStreetMap 数据生成。应用通过 HTTP 范围请求只读取所需地图瓦片，因此地图通常几百毫秒内就能显示。
2. **实时更新：**随后应用仅向 Overpass 请求比数据集更新的点（`newer:`），并用它们替换旧数据。若更新失败，区域数据仍会显示。
3. **直接查询 Overpass：**区域外，或区域数据集不可用时，所有点均从 Overpass 获取。
:::

**Overpass 故障切换。**公共 Overpass 服务器经常繁忙，因此应用轮流使用四个实例：`overpass-api.de`、`lz4.overpass-api.de`、`z.overpass-api.de` 和 `overpass.kumi.systems`。遇到网络错误、超时（每次请求 12 秒）、过载（429、5xx）或其他 HTTP 错误时，会改用下一个服务器。刚刚限流的服务器暂停 30 至 90 秒。HTTP 400 表示查询格式有误，所有服务器都会失败，因此立即停止。

**缓存。**应用会将最多 12 个已加载区域保存在内存中 3 分钟，轻微移动地图时无需重复请求。

## OpenFireMap 底图 {#grundkarte}

默认的 *OpenFireMap* 是矢量地图。应用从 `pipeline.openfiremap.org` 加载 PMTiles 文件，只读取当前视野所需部分，并用 MapLibre 绘制在常规 OpenStreetMap 地图上。该样式面向应急工作：非紧急区域用色沉稳，不使用红色；地址编号较早显示；还标出单行道箭头、桥梁、隧道、铁路道口和应急相关建筑。

此地图覆盖德国、奥地利和瑞士。区域外，或文件、范围请求或 WebGL 不可用时，底下的 OpenStreetMap 地图仍会显示。消火栓数据与底图相互独立，始终作为单独点位叠加显示。

## 立即显示更改 {#sofort-sichtbar}

上传后，Overpass 和区域数据集需要一段时间才会同步更改。为了让你立即看到结果，应用会在浏览器存储中记录新增、更改和删除的点（`created_hydrants`、`updated_hydrants`、`deleted_hydrants`），绘制地图时将其叠加在加载的数据上。这种方式称为**乐观界面**。

## 三米偏移 {#versatz}

:::diagram offset
起点是 GPS 位置。应用沿面对方向前进 3 米，并在那里放置标记。
:::

1. **位置：**按下快门时，应用获取新的高精度定位（`enableHighAccuracy`），只接受不超过 20 秒且精度至少为 40 米的位置。
2. **方向：**若 GPS 提供移动方向就使用该方向；否则读取指南针：Android 使用 `deviceorientationabsolute`，iPhone 使用 `webkitCompassHeading`。低通滤波器（系数 0.15）可平滑抖动读数。
3. **计算：**使用 geolib 的 `computeDestinationPoint`，沿椭球地球表面计算前方 3 米的位置，而非在平面地图上估算。
4. **没有方向：**标记保持在 GPS 位置。

随后可在当前位置周围约 200 米（±0.002°）内移动标记，避免把远处未经核实的记录添加到 OpenStreetMap。

## 使用 OAuth 2.0 和 PKCE 登录 {#anmeldung}

应用使用推荐给无自有服务器应用的 **OAuth 2.0 授权码流程与 PKCE**：

:::steps
1. 应用生成随机的**代码验证器**，使用 SHA-256 派生**代码挑战**，并生成随机 `state` 来防止伪造响应。
2. 应用跳转至 `openstreetmap.org/oauth2/authorize`，请求 `read_prefs`（读取用户名）和 `write_api`（修改地图数据）权限。
3. 你在 **OpenStreetMap 网站**登录，应用不会看到密码。
4. OpenStreetMap 返回一次性代码。应用核对 `state`，再将代码和验证器交换为访问令牌。
5. 令牌保存在手机浏览器的 `localStorage`（`osm-auth`）中，并在过期前自动续期。
:::

应用的客户端 ID 是公开的。PKCE 的设计允许这样做，无需保密。

## 上传到 OpenStreetMap {#hochladen}

:::diagram upload
每次上传都是独立的小型变更集：创建变更集、写入一个点，然后关闭变更集。
:::

每项更改通过 OSM API 0.6 分三步完成：

1. **创建变更集**（`PUT /changeset/create`），写入 `created_by=Hydranten Jäger v<version>`、`comment`（例如“通过 Hydranten Jäger 在 Nürnberg 添加消火栓”）和 `locale`。说明中的地名会预先通过 **Nominatim** 反向查询。
2. **写入地图点：**新增时使用 `PUT /node/create`；编辑时使用 `PUT /node/<id>`，并带上打开对象时读取的版本号；删除时使用 `DELETE /node/<id>`。
3. **关闭变更集**（`PUT /changeset/<id>/close`）。

编辑时应用只写入你更改的标签。若此期间其他人修改了该点（版本不匹配，**409 Conflict**），应用不会覆盖，而会加载当前版本并显示不同之处，由你选择保留草稿或重新加载。只有 OSM API 确认该点不属于任何线时才能移动；关系不明确时保持锁定。发送前，所有值都会转义为 XML；应用也会验证节点和变更集 ID。

## 写入哪些标签 {#tags}

| 应用中的类型 | 标签 |
| --- | --- |
| 地上式 | `emergency=fire_hydrant` + `fire_hydrant:type=pillar` |
| 地下式 | `emergency=fire_hydrant` + `fire_hydrant:type=underground` |
| 墙式 | `emergency=fire_hydrant` + `fire_hydrant:type=wall` |
| 干式 | `emergency=fire_hydrant` + `fire_hydrant:type=dry_hydrant` |
| 蓄水池／水箱 | `emergency=water_tank` |
| 吸水点 | `emergency=suction_point` |
| 除颤器 | `emergency=defibrillator` |

根据类型和输入，还可能添加：

| 信息 | 标签 | 值 |
| --- | --- | --- |
| 所在位置 | `fire_hydrant:position` | `sidewalk`、`lane`、`parking_lane`、`green` |
| 口径 | `fire_hydrant:diameter` | 毫米，例如 `100` |
| 容量（水池） | `water_tank:volume` | 例如 `100 m3` |
| 编号 | `ref` | 自由文本 |
| 水源 | `water_source` | `main`、`groundwater`、`pond`、`lake`、`river`、`reservoir` |
| 标牌（地下式） | `fire_hydrant:diameter:signed`、`ref:signed` | `yes` / `no` |
| 备注 | `note` | 自由文本 |
| AED 信息 | `defibrillator:location`、`access`、`opening_hours`、`indoor`、`level`、`operator`、`phone`、`description`、`ref` | 参见[除颤器](../aed/#angaben) |

编辑时只保存更改过的标签，其余标签均保留。更改类型会移除标签时，应用会先列出它们；编辑除颤器时绝不会删除标签。应用使用的标签也以机器可读格式列在 [taginfo 文件](/taginfo.json)中。

## 照片与 EXIF {#foto}

应用从相机图像创建 `<canvas>`，将照片作为 blob 保存在内存中，从不传输照片。若保存副本，`piexifjs` 会将消火栓坐标写入 JPEG 的 GPS EXIF 信息。手机使用分享菜单（Web Share API），电脑则开始下载。

## 等级 {#rang}

应用通过 Overpass 查询由你的 OSM 用户名最后编辑、带有 `emergency=fire_hydrant`、`suction_point` 或 `water_tank` 标签的点（`node(user:"…")` 和 `out count`）。这是无地图范围的全球查询，使用相同的四台服务器，最多等待 50 秒。统计结果缓存一小时。

## 安全 {#sicherheit}

- **内容安全策略：**应用只能从自身地址加载脚本，并只能连接明确列出的服务（OpenStreetMap、Overpass、Nominatim、OpenFireMap 流程和地图瓦片服务器）。内嵌脚本、插件和框架均被禁止。
- **没有第三方脚本、追踪、广告或 Cookie。**
- **OpenStreetMap 数据属于不可信文本。**名称和标签会以转义文本或 `textContent` 写入页面，不会作为 HTML 执行。
- **Referrer 策略**为 `strict-origin`：其他服务最多只能知道请求来自 hydrantenjaeger.de，无法获知具体页面。
- **依赖项：**每次构建时 CI 都会通过 `npm audit` 检查已知漏洞。

发现安全问题？请勿公开报告，请写信至 [info@openfiremap.org](mailto:info@openfiremap.org)。

## 技术层面的隐私 {#datenschutz}

| 服务 | 数据 | 时间 |
| --- | --- | --- |
| GitHub Pages（hydrantenjaeger.de） | IP 地址（主机服务器日志） | 打开应用或文档时 |
| 地图瓦片：OpenStreetMap、Esri、OpenTopoMap | IP 地址、地图区域 | 显示地图时，依样式而定 |
| OpenFireMap 流程 | IP 地址、地图区域 | 在 DE、AT、CH、LI、LU 加载消火栓数据，以及在 DE、AT、CH 加载 OpenFireMap 地图时 |
| Overpass 服务器 | IP 地址、地图区域、用于计算等级的 OSM 用户名 | 加载消火栓或计算等级时 |
| Nominatim | IP 地址、消火栓位置 | 上传时（查询变更说明中的地名） |
| OpenStreetMap | 令牌、消火栓数据、位置 | 登录、上传、编辑或删除时 |

应用会在手机 `localStorage` 中保存令牌（`osm-auth`）、OSM 用户名和头像、语言、地图样式、最近位置、立即显示用的记录列表及等级缓存。照片和相机图像不会保存或传输。具有法律效力的文本见[隐私政策](/datenschutz/#en)。

本文档不会从其他服务器加载内容：没有外部字体、脚本或分析工具。

## 质量与发布 {#qualitaet}

每次代码更改都会经过 GitHub Actions 流程：

1. ESLint **代码检查**和依赖项**安全检查**。
2. **翻译检查：**15 种语言均须包含全部界面文案；德语和英语为必需语言。
3. 使用 Vitest 运行**单元和集成测试**，覆盖标签逻辑、登录、Overpass 故障切换、安全规则和隐私页面。
4. **生产构建**，包括本文档。
5. 使用 Playwright 在模拟 Pixel 5 和 iPhone 12 上运行**移动端端到端测试**：新增和编辑消火栓、登录、地图及法律页面。

全部检查通过后，新版本才会发布到 GitHub Pages。

## 本文档 {#doku}

本文档由项目 `help/` 文件夹中的 Markdown 生成。Playwright 脚本会在模拟 GPS、指南针、相机和登录状态下，从真实应用自动生成手机尺寸截图，并测量按钮位置，让界面更新后图片标注仍准确。此过程不会上传任何内容。

## 链接 {#links}

- [GitHub 源代码](https://github.com/FrnkMrz/hydranten-app)
- [OpenFireMap](https://openfiremap.org/)：相关数据地图
- [OSM Wiki：消火栓](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Dfire_hydrant)
- [OSM Wiki：除颤器](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Ddefibrillator)
- [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API)
- [OpenStreetMap 的 OAuth 2.0](https://wiki.openstreetmap.org/wiki/OAuth)
