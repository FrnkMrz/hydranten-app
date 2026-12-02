---
title: 入门<em>指南。</em>
nav: 开始使用
eyebrow: 开始
icon: i-user
topnav: yes
summary: 创建账户、添加应用、授权并登录。
description: 创建 OSM 账户，将 Hydranten Jäger 添加到主屏幕，并允许访问定位、指南针和相机。
lead: 只需 5 分钟。准备一部智能手机和免费的 OpenStreetMap 账户即可，无需安装。
order: 1
---

## 所需条件 {#voraussetzungen}

- **带 GPS、指南针和相机的智能手机。** 近期的 iPhone 或 Android 手机即可。
- **新版浏览器：** iPhone 使用 Safari；Android 使用 Chrome、Firefox、Edge 或 Samsung Internet。
- **OpenStreetMap 账户。** 免费，编辑记录会显示此账户名。
- **移动数据或 Wi-Fi。** 无网络时地图和上传不可用。

应用也能在电脑上运行，不过主要用于现场。请到消火栓旁，拍照并上传信息。

## 创建 OSM 账户 {#osm-konto}

已有 OpenStreetMap 账户的话，可以跳过此节。

:::steps
1. 打开 [openstreetmap.org/user/new](https://www.openstreetmap.org/user/new)。
2. 选择一个**用户名**。它会公开显示在你的所有编辑中。
3. 点击 OpenStreetMap 发来的邮件进行确认。
4. 完成，无需其他设置。
:::

:::tip 该用什么名字？
选择你希望使用的名称。所有 OSM 编辑都公开，附近的消防队也能查看。
:::

## 将应用添加到主屏幕 {#installieren}

Hydranten Jäger 是一款 Web 应用（PWA）。在浏览器中打开 [hydrantenjaeger.de](/)，添加到主屏幕后即可全屏快速启动。

### iPhone / iPad（Safari） {#ios}

:::steps
1. 在 Safari 中打开 **hydrantenjaeger.de**。
2. 点击屏幕底部的**分享**（带向上箭头的方框）。
3. 选择**添加到主屏幕**，再点**添加**。
:::

### Android（Chrome） {#android}

:::steps
1. 在 Chrome 中打开 **hydrantenjaeger.de**。
2. 点击右上角的 **⋮** 菜单。
3. 选择**安装应用**或**添加到主屏幕**。
:::

:::note 更新会自动准备
有新版本时会显示通知。点击**立即更新**。更新前会征求确认，因此不会丢失正在填写的记录。
:::

## 允许定位、指南针和相机 {#freigaben}

首次点击**开始**时，手机会请求三项权限，这些权限是应用运行所需的。

| 权限 | 用途 | 未授权时 |
| --- | --- | --- |
| **位置** | 获取当前位置并计算消火栓位置。 | 显示*GPS 不可用*。 |
| **动作与方向**（仅 iPhone） | 通过指南针读取朝向。 | 标记停留在当前位置，而非前方 3 米处。 |
| **相机** | 拍摄消火栓检查照片。 | 显示*相机不可用*。 |

若误拒授权，请到设备设置中重新允许。还请启用**精确位置**；应用只接受误差不超过 40 米的位置。

## 连接 OpenStreetMap {#anmelden}

无需登录即可查看地图。上传数据需要连接 OSM 账户。

:::steps
1. 点击主屏幕底部的 **OSM 登录**。
2. 点击**连接 OSM**。
3. 在 OpenStreetMap 网站登录并授权 Hydranten Jäger。
4. 返回应用，屏幕上会显示你的 OSM 用户名。
:::

:::figure settings spots=account,history,style
登录后的设置：(1) OSM 账户，(2) 编辑历史，(3) 地图样式。下方显示等级。
:::

密码只在 OpenStreetMap 网站输入。应用只获得读取用户名和编辑地图的访问令牌。详情见[技术说明](../technology/#anmeldung)。

## 准备就绪 {#bereit}

查看[地图](../map/)，或记录你的[第一个消火栓](../capture/)。
