---
title: 처음<em>시작하기.</em>
nav: 시작하기
eyebrow: 시작
icon: i-user
topnav: yes
summary: 계정을 만들고 앱을 추가한 뒤 권한을 허용하고 로그인합니다.
description: OSM 계정을 만들고 Hydranten Jäger를 홈 화면에 추가하세요. 위치, 나침반, 카메라 권한을 허용하고 OpenStreetMap에 연결합니다.
lead: 5분이면 준비가 끝납니다. 스마트폰과 무료 OpenStreetMap 계정만 있으면 됩니다. 설치는 필요하지 않습니다.
order: 1
---

## 필요한 것 {#voraussetzungen}

- **GPS, 나침반, 카메라가 있는 스마트폰.** 최근 iPhone 또는 Android 기기면 됩니다.
- **최신 브라우저:** iPhone은 Safari, Android는 Chrome, Firefox, Edge 또는 Samsung Internet.
- **OpenStreetMap 계정.** 무료이며 편집 내용은 이 계정 이름으로 표시됩니다.
- **모바일 데이터 또는 Wi-Fi.** 연결이 없으면 지도와 업로드를 사용할 수 없습니다.

컴퓨터에서도 실행되지만 현장에서 사용하는 앱입니다. 소화전 앞에 서서 사진을 찍고 업로드하세요.

## OSM 계정 만들기 {#osm-konto}

이미 OpenStreetMap 계정이 있다면 이 단계를 건너뛰세요.

:::steps
1. [openstreetmap.org/user/new](https://www.openstreetmap.org/user/new)을 엽니다.
2. **사용자 이름**을 정합니다. 공개되며 모든 편집에 표시됩니다.
3. OpenStreetMap에서 보낸 이메일을 확인합니다.
4. 끝입니다. OpenStreetMap에서 다른 설정은 필요하지 않습니다.
:::

:::tip 어떤 이름을 쓰면 좋나요?
원하는 이름을 선택하세요. OpenStreetMap 편집은 모두 공개되며 지역 소방대에서도 확인할 수 있습니다.
:::

## 홈 화면에 앱 추가 {#installieren}

Hydranten Jäger는 웹 앱(PWA)입니다. 브라우저에서 [hydrantenjaeger.de](/)를 여세요. 홈 화면에 추가하면 주소 표시줄 없이 전체 화면으로 빠르게 실행됩니다.

### iPhone / iPad (Safari) {#ios}

:::steps
1. Safari에서 **hydrantenjaeger.de**를 엽니다.
2. 화면 아래의 **공유**(위쪽 화살표가 있는 사각형)를 누릅니다.
3. **홈 화면에 추가**를 선택하고 **추가**를 누릅니다.
:::

### Android (Chrome) {#android}

:::steps
1. Chrome에서 **hydrantenjaeger.de**를 엽니다.
2. 오른쪽 위의 **⋮** 메뉴를 누릅니다.
3. **앱 설치** 또는 **홈 화면에 추가**를 선택합니다.
:::

:::note 업데이트는 자동으로 준비됩니다
새 버전이 있으면 *새 버전의 앱을 사용할 수 있습니다*라는 알림이 뜹니다. **지금 업데이트**를 누르세요. 업데이트 전에 확인하므로 작성 중인 항목은 사라지지 않습니다.
:::

## 위치, 나침반, 카메라 권한 허용 {#freigaben}

처음 **시작**을 누르면 기기에서 세 가지 권한을 요청합니다. 앱에 필요합니다.

| 권한 | 용도 | 허용하지 않으면 |
| --- | --- | --- |
| **위치** | 현재 위치를 가져와 소화전 위치를 계산합니다. | *GPS를 사용할 수 없음*이 표시됩니다. |
| **동작 및 방향** (iPhone만) | 나침반으로 향하는 방향을 가져옵니다. | 마커가 3 m 앞이 아니라 현재 위치에 놓입니다. |
| **카메라** | 확인용으로 소화전을 촬영합니다. | *카메라를 사용할 수 없음*이 표시됩니다. |

실수로 거부했다면 기기 설정에서 다시 허용하세요.

- **iPhone:** 설정 › 앱 › Safari › 웹 사이트 설정 › 카메라 또는 위치. 개인정보 보호 및 보안 › 위치 서비스에서 Safari 웹 사이트의 위치 사용도 허용되어야 합니다.
- **Android:** Chrome에서 주소 왼쪽 아이콘 › 권한 › 위치와 카메라를 허용합니다.

:::tip 정확한 위치 사용
시스템 설정에서 **정확한 위치**를 켜세요. 앱은 정확도 40 m 이내의 위치만 사용합니다.
:::

## OpenStreetMap 연결 {#anmelden}

로그인하지 않아도 지도를 볼 수 있습니다. 업로드하려면 OSM 계정을 연결하세요.

:::steps
1. 홈 화면 아래의 **OSM 로그인**을 누르면 설정이 열립니다.
2. **OSM에 연결**을 누릅니다.
3. OpenStreetMap 사이트에서 로그인하고 Hydranten Jäger의 접근을 허용합니다.
4. 앱으로 돌아오면 OSM 사용자 이름이 표시됩니다.
:::

:::figure settings spots=account,history,style
로그인한 뒤 설정 화면: (1) OSM 계정, (2) 편집 기록, (3) 지도 스타일. 아래에 등급이 표시됩니다.
:::

비밀번호는 OpenStreetMap 사이트에서만 입력합니다. 앱은 사용자 이름 읽기와 지도 데이터 편집 권한만 가진 토큰을 받습니다. 기술 정보는 [기술 안내](../technology/#anmeldung)를 참조하세요.

## 준비 완료 {#bereit}

끝입니다. [지도](../map/)를 둘러보거나 [첫 소화전](../capture/)을 등록해 보세요.
