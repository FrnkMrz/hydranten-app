---
title: 함께<em>참여하기.</em>
nav: 참여하기
eyebrow: 커뮤니티
icon: i-people
summary: 현장 확인, 문제 제보, 번역, 개발, 데이터 이용.
description: 소화전 확인, 오류 제보, 번역, 개발, 데이터 이용 등 Hydranten Jäger에 참여하는 방법.
lead: 소화전 하나하나의 기록이 도움이 됩니다. 산책 중 확인하는 일부터 Pull Request까지 참여 방법을 소개합니다.
order: 10
---

## 현장에서 {#unterwegs}

- **빈 곳 채우기:** 지도에서 빨간 점이 없는 도로를 살펴보고 다음 산책 때 확인합니다.
- **기존 정보 확인:** 유형, 위치, 직경이 맞나요? 수정도 새 기록만큼 가치 있습니다. [확인 및 편집](../edit/)을 참조하세요.
- **표지판 읽기:** 지하식 소화전의 직경은 표지판에 적혀 있는 경우가 많습니다.
- **제세동기 추가:** 시청, 슈퍼마켓, 체육관 등에 AED가 있나요? 이용 시간과 함께 등록하세요. [제세동기](../aed/)를 참조하세요.

## 소방대 안내 {#feuerwehren}

소방대는 지역 소화전을 가장 잘 아는 경우가 많습니다. Hydranten Jäger를 이용한 공동 현장 확인은 지역 숙지 훈련에 도움이 되고 OpenStreetMap 데이터를 최신 상태로 만듭니다.

[OpenFireMap](https://openfiremap.org/)에서 지역 소화전을 확인하고 PDF 도면을 인쇄할 수 있습니다. 진행 방법은 [소방대용 OpenFireMap 도움말](https://openfiremap.org/help/fire-brigades/)을 참조하세요.

:::warn 공식 자료
수도 사업자나 지자체의 도면은 명시적인 허가가 있어야 OpenStreetMap에 옮길 수 있습니다. 직접 현장에서 확인한 내용은 등록할 수 있습니다.
:::

## 오류와 아이디어 {#feedback}

문제가 있거나 아이디어가 있나요? [GitHub 이슈](https://github.com/FrnkMrz/hydranten-app/issues)를 만들거나 [info@openfiremap.org](mailto:info@openfiremap.org)로 연락하세요. 기기 모델, 브라우저, 상황 설명, 스크린샷이 도움이 됩니다.

## 번역 {#uebersetzen}

앱은 15개 언어를 지원하며 문서는 독일어, 영어, 아랍어, 체코어, 스페인어, 프랑스어, 크로아티아어, 이탈리아어, 일본어, 한국어, 네덜란드어, 폴란드어, 포르투갈어, 터키어로 제공됩니다. 다른 언어도 추가할 예정입니다. 문서 번역 안내는 프로젝트의 `help/TRANSLATING.md`에 있습니다.

## 개발 {#code}

Hydranten Jäger는 MIT 라이선스 오픈 소스입니다. 로컬 실행 방법:

```bash
git clone https://github.com/FrnkMrz/hydranten-app.git
cd hydranten-app
npm install
npm run dev
```

Pull Request 전에 `npm test`와 `npm run lint`를 실행하세요. 앱 문구는 `src/locales/`, 문서는 `help/content/`에 있습니다. `npm run help:shots`로 스크린샷을 다시 만들 수 있습니다.

## 데이터 이용 {#daten}

Hydranten Jäger로 기록한 정보는 OpenStreetMap에 있으며 [Open Database License](https://www.openstreetmap.org/copyright)에 따라 자유롭게 이용할 수 있습니다. *© OpenStreetMap 기여자*를 표시하고 같은 라이선스로 변경 사항을 공유하세요.

[Overpass Turbo](https://overpass-turbo.eu/)에서 지역 소화전을 조회할 수 있고, 지도와 내보내기는 [OpenFireMap](https://openfiremap.org/)에서 제공합니다.
