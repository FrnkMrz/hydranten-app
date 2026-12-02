---
title: 정보<em>입력하기.</em>
nav: 정보 입력
eyebrow: 단계 3과 4
icon: i-pencil
topnav: yes
summary: 유형, 위치, 직경, 표지판을 입력하고 업로드합니다.
description: 위치를 확인하고 유형과 장소를 선택한 뒤 직경, 번호, 수원, 표지판을 입력해 OpenStreetMap에 업로드합니다.
lead: 촬영 뒤 위치를 확인하고 소화전 종류를 선택하세요. 필수 항목은 거의 없습니다. 확실하지 않은 정보는 비워 둡니다.
order: 4
---

## 양식 {#formular}

:::figure form-top spots=back,marker,expand,photo,type,upload
위쪽에는 마커가 있는 지도와 사진, 아래에는 입력란, 맨 아래에는 업로드 버튼이 있습니다.
:::

1. **뒤로:** 사진을 버리고 카메라로 돌아갑니다.
2. **마커:** 소화전 등록 위치입니다. 이동할 수 있습니다.
3. **지도 확대:** 전체 화면 지도에서 위치를 정확히 지정합니다.
4. **사진:** 누르면 확대하거나 저장할 수 있습니다.
5. **유형:** 소화전 종류를 선택합니다.
6. **OSM에 업로드:** OpenStreetMap에 저장합니다.

## 위치 확인 {#position}

지도 오른쪽 위에 GPS 정확도가 표시됩니다. 예: *GPS 정확도 ±4 m. 저장 전에 위치를 확인하세요.* 정확도가 낮으면 특히 주의하세요.

마커가 소화전 위에 있나요? 아니라면 마커를 드래그하거나 지도를 눌러 옮기세요. 왼쪽 아래 버튼으로 확대할 수 있고 위성 지도에서는 보도와 잔디 가장자리가 잘 보입니다.

지도는 현재 위치에서 약 200 m 범위 안에서만 이동할 수 있습니다.

## 어떤 유형인가요? {#typ}

보이는 유형을 선택하세요. 확실하지 않으면 알아볼 수 있는 유형만 고르고 세부 항목은 비워 둡니다.

<div class="types">
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-pillar"/></svg><div><h3>지상식</h3><p>지면 위에 기둥처럼 서 있으며 보통 빨강 또는 노랑이고 측면 출구가 있습니다.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-underground"/></svg><div><h3>지하식</h3><p>지면의 덮개 아래에 있습니다. 근처 벽이나 기둥에 빨강과 흰색 표지판이 있을 수 있습니다.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-wall"/></svg><div><h3>벽부형</h3><p>건물 벽 안이나 벽에 연결구가 있으며 덮개 뒤에 있는 경우가 많습니다.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-dry"/></svg><div><h3>건식 소화전</h3><p>압력이 없는 고정 배관으로 소방대가 물을 끌어올립니다.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-cistern"/></svg><div><h3>저수조</h3><p>지하 소방용 저수조이며 표지판과 흡수 연결구가 있는 경우가 많습니다.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-suction"/></svg><div><h3>흡수 지점</h3><p>소방대가 연못, 호수, 강에서 직접 물을 끌어올리는 시설입니다.</p></div></article>
</div>

맨 아래 **제세동기**를 선택하면 AED 전용 입력 항목으로 바뀝니다. [제세동기 안내](../aed/)를 참조하세요.

:::figure form-type spots=main,more,aed,sign
유형 선택: (1) 가장 흔한 두 유형, (2) 그 밖의 소방용 수원, (3) 제세동기, (4) 지하식 전용 표지판.
:::

### 지하식 표지판 {#schild}

지하식 소화전은 눈, 낙엽, 주차된 차에 가려질 수 있습니다. 큰 **H**, 직경, 거리 숫자 두 개가 적힌 빨간 테두리 표지판을 확인하세요. 확인했으면 **있음**, 확실히 없으면 **없음**, 보이지 않거나 모르겠으면 **알 수 없음**을 고릅니다. 예를 들어 *H 100*의 **100**은 배관 직경(mm)입니다.

## 위치와 세부 정보 {#details}

:::figure form-details spots=position,diameter,ref,source
유형 아래 입력 정보: (1) 장소, (2) 직경, (3) 번호, (4) 수원.
:::

모두 선택 항목이며 비워 둔 값은 저장되지 않습니다.

| 항목 | 입력 내용 | OSM 태그 |
| --- | --- | --- |
| **장소** | 보도, 도로, 주차장, 녹지 등. | `fire_hydrant:position` |
| **직경 / 크기** | 표지판에 적힌 배관 직경(mm), 예: `80`, `100`, `150`. | `fire_hydrant:diameter` |
| **용량** | 저수조 용량(m³), 예: `100`. | `water_tank:volume` |
| **번호 / Ref** | 소화전이나 표지판에 표시된 번호. | `ref` |
| **수원** | 공급원. 새 소화전은 상수도망이 기본이며 흡수 지점은 연못이나 강 등을 선택합니다. | `water_source` |
| **메모** | 다른 지도 편집자를 위한 공개 메모. | `note` |

:::warn 확실한 정보만 입력하세요
잘못된 직경은 빈칸보다 위험합니다. 소방대가 이 정보를 이용합니다. 추정하지 말고 표지판이나 소화전의 표시를 읽으세요.
:::

## 업로드 {#hochladen}

내용을 확인한 뒤 **OSM에 업로드**를 누릅니다.

:::steps
1. **장소 이름 확인:** Nominatim에서 도로와 지역 이름을 가져와 변경 설명에 씁니다.
2. **변경 세트 열기:** OpenStreetMap에 변경 세트를 만듭니다.
3. **소화전 저장:** 태그가 있는 지점을 등록합니다.
4. **변경 세트 닫기:** 완료되면 새 노드 ID와 변경 세트 번호를 표시합니다.
:::

:::figure upload
업로드 성공 화면: 처리 기록, 새 소화전의 노드 ID, 변경 세트 번호.
:::

**완료**를 누르면 홈으로 돌아갑니다. 새 소화전은 지도에 표시됩니다.

:::note 다른 사람에게는 언제 보이나요?
OpenStreetMap에는 즉시 저장됩니다. [OpenFireMap](https://openfiremap.org/) 등에는 몇 분에서 몇 시간 안에 반영됩니다.
:::

### 문제가 생기면 {#fehler}

- **OSM 인증 정보를 찾을 수 없음:** 설정에서 OpenStreetMap에 로그인하세요. [시작하기](../getting-started/#anmelden)를 참조하세요.
- **업로드 실패:** 연결을 확인하고 다시 시도하세요. 입력한 양식은 유지됩니다.
- 추가 도움은 [FAQ](../faq/#probleme)를 참조하세요.
