---
title: 기술적<em>작동 방식.</em>
nav: 기술 안내
eyebrow: 내부 구조
icon: i-code
topnav: yes
summary: 데이터 원본, 3 m 계산, OAuth, 업로드, 보안.
description: 자체 서버 없는 웹 앱, OpenFireMap과 Overpass 데이터, 위치 보정, OAuth 2.0, OpenStreetMap 업로드와 개인정보 보호를 설명합니다.
lead: 버튼을 누르면 어떤 일이 일어나는지 설명합니다. 모든 처리는 브라우저에서 이루어지며 데이터는 OpenStreetMap에 직접 저장됩니다.
order: 9
---

## 개요 {#ueberblick}

:::diagram architecture
앱은 브라우저에서 실행되고 OpenStreetMap, 지도 데이터 원본, 타일 서버에 직접 연결됩니다. 사용자 데이터를 보관하는 Hydranten Jäger 서버는 없습니다.
:::

- **자체 백엔드 없음.** hydrantenjaeger.de는 정적 파일만 제공합니다. 나머지는 브라우저에서 처리합니다.
- **데이터는 OpenStreetMap에 저장.** 등록 정보는 [Open Database License](https://www.openstreetmap.org/copyright)에 따라 공개 지도에 저장됩니다.
- **오픈 소스.** 전체 코드는 [GitHub](https://github.com/FrnkMrz/hydranten-app)의 MIT 라이선스입니다.

## 웹 앱 {#web-app}

| 구성 요소 | 용도 |
| --- | --- |
| **Vanilla JavaScript** | 프레임워크 없는 앱, 가볍고 빠릅니다. |
| **Vite** | 개발 서버와 빌드. |
| **Tailwind CSS** | 스타일. |
| **Leaflet** | 홈 화면과 입력 양식의 지도. |
| **vite-plugin-pwa / Workbox** | 서비스 워커, 오프라인 앱 파일과 업데이트 알림. |
| **geolib** | 3 m 거리 계산. |
| **piexifjs** | 저장 사진의 EXIF에 GPS 기록. |
| **PMTiles와 벡터 타일** | 지역 데이터와 OpenFireMap 지도. |
| **MapLibre GL** | WebGL 기반 지도 표시. |

서비스 워커가 HTML, JavaScript, CSS, 아이콘을 저장해 앱이 빠르게 실행됩니다. 지도 타일과 소화전 데이터에는 연결이 필요합니다. 앱은 매시간 새 버전을 확인하고 업데이트 전에 물어봅니다.

## 소화전 데이터 출처 {#daten-laden}

:::diagram loading
지역 데이터를 먼저 불러오고 Overpass의 최신 수정 사항을 반영합니다. 지원 지역 밖에서는 Overpass에 직접 요청합니다.
:::

화면에 보이는 범위(줌 14 이상)에서 `emergency=fire_hydrant`, `water_tank`, `suction_point`, `defibrillator` 태그의 점을 가져옵니다.

:::steps
1. **지역 데이터:** 독일, 오스트리아, 스위스, 리히텐슈타인, 룩셈부르크에서는 [OpenFireMap 파이프라인](https://openfiremap.org/)이 OSM에서 만든 PMTiles를 읽습니다. HTTP 범위 요청으로 필요한 타일만 가져옵니다.
2. **최신 정보:** Overpass에 데이터보다 **새로운** 점만 요청합니다. 갱신 실패 시에도 지역 데이터가 표시됩니다.
3. **Overpass 직접 요청:** 지역 밖이거나 지역 데이터에 연결할 수 없으면 모든 점을 Overpass에서 가져옵니다.
:::

Overpass 서버가 바쁠 때는 `overpass-api.de`, `lz4.overpass-api.de`, `z.overpass-api.de`, `overpass.kumi.systems`를 차례로 이용합니다. 네트워크 오류, 12초 시간 초과, 과부하(429, 5xx)면 다음 서버로 넘어갑니다. 이미 제한한 서버는 30~90초 쉬게 합니다. HTTP 400은 잘못된 질의이므로 즉시 멈춥니다. 이미 불러온 지도 영역 최대 12개는 3분간 메모리에 저장됩니다.

## OpenFireMap 배경 지도 {#grundkarte}

기본 스타일은 벡터 지도입니다. 현재 화면에 필요한 PMTiles만 받아 MapLibre로 OSM 지도 위에 그립니다. 소방 업무에 맞춰 차분한 색상, 주소, 일방통행, 다리, 터널, 건널목과 긴급 상황에 중요한 건물을 표시합니다.

독일, 오스트리아, 스위스에서 지원됩니다. 파일, 범위 요청 또는 WebGL에 문제가 있으면 아래의 기본 OSM 지도가 계속 보입니다. 소화전 데이터는 별도로 지도 위에 표시됩니다.

## 즉시 표시 {#sofort-sichtbar}

업로드가 데이터 원본에 반영되기까지 시간이 걸립니다. 앱은 새로 추가·수정·삭제한 점을 브라우저 저장 공간에 기록하고 불러온 데이터 위에 먼저 표시합니다. 이를 **낙관적 UI**라고 합니다.

## 3 m 위치 보정 {#versatz}

:::diagram offset
GPS 위치에서 바라보는 방향으로 3 m 이동한 곳에 마커를 놓습니다.
:::

셔터를 누르면 20초 이내, 정확도 40 m 이내의 GPS 위치를 받습니다. GPS 이동 방향이 있으면 우선 사용하고, 없으면 Android `deviceorientationabsolute` 또는 iPhone `webkitCompassHeading` 나침반을 씁니다. geolib의 `computeDestinationPoint`로 지구 곡면을 기준으로 3 m 지점을 계산합니다. 방향이 없으면 GPS 위치를 사용하며 마커는 원래 위치에서 약 200 m 이내로만 이동할 수 있습니다.

## OAuth 2.0과 PKCE 로그인 {#anmeldung}

앱은 자체 서버 없는 앱에 권장되는 **OAuth 2.0 인증 코드 흐름과 PKCE**를 사용합니다.

:::steps
1. 임의의 코드 검증자와 SHA-256 코드 챌린지, 위조 방지를 위한 state를 만듭니다.
2. `openstreetmap.org/oauth2/authorize`로 이동해 `read_prefs`와 `write_api` 권한을 요청합니다.
3. **OpenStreetMap에서** 로그인합니다. 앱은 비밀번호를 보지 않습니다.
4. 일회용 코드를 받아 state를 확인하고 검증자와 함께 액세스 토큰으로 교환합니다.
5. 토큰은 브라우저 저장 공간(`osm-auth`)에 보관되고 만료 전에 갱신됩니다.
:::

PKCE에서 클라이언트 ID는 공개되어도 괜찮습니다.

## OpenStreetMap 업로드 {#hochladen}

:::diagram upload
업로드마다 변경 세트를 열고 점 하나를 기록한 다음 닫습니다.
:::

OSM API 0.6을 통해 변경 세트를 열고 점을 만들거나 수정·삭제한 뒤 닫습니다. Nominatim에서 가져온 장소 이름은 설명에 사용됩니다. 편집 중 다른 사람이 수정하면 덮어쓰지 않고 변경 내역을 보여줍니다. 위치는 점이 어떤 선에도 속하지 않는다고 API가 확인한 경우만 이동할 수 있습니다.

## 저장되는 태그 {#tags}

| 앱 유형 | 태그 |
| --- | --- |
| 지상식 | `emergency=fire_hydrant` + `fire_hydrant:type=pillar` |
| 지하식 | `emergency=fire_hydrant` + `fire_hydrant:type=underground` |
| 벽부형 | `emergency=fire_hydrant` + `fire_hydrant:type=wall` |
| 건식 | `emergency=fire_hydrant` + `fire_hydrant:type=dry_hydrant` |
| 저수조 | `emergency=water_tank` |
| 흡수 지점 | `emergency=suction_point` |
| 제세동기 | `emergency=defibrillator` |

입력 내용에 따라 위치, 직경, 용량, 번호, 수원, 표지판과 메모를 추가합니다. 편집 시 바뀐 태그만 저장합니다. 제세동기 태그는 삭제하지 않습니다. [taginfo 파일](/taginfo.json)에도 태그가 있습니다.

## 사진과 EXIF {#foto}

사진은 캔버스에서 만들어 메모리에만 보관하며 전송하지 않습니다. 저장 사본에는 `piexifjs`가 JPEG GPS EXIF에 소화전 위치를 기록합니다.

## 등급 {#rang}

Overpass에 요청해 사용자 이름이 마지막으로 수정한 소화전, 흡수 지점, 저수조의 수를 셉니다. 결과는 한 시간 동안 저장합니다.

## 보안 {#sicherheit}

- 콘텐츠 보안 정책은 허용된 서비스만 불러오고 인라인 스크립트와 프레임을 차단합니다.
- 외부 스크립트, 추적, 광고, 쿠키가 없습니다.
- OSM 텍스트는 HTML로 실행하지 않도록 이스케이프합니다.
- `strict-origin` Referrer 정책을 사용합니다.
- CI는 매 빌드에서 `npm audit`으로 의존성을 검사합니다.

보안 문제는 공개하지 말고 [info@openfiremap.org](mailto:info@openfiremap.org)로 알려 주세요.

## 기술적 개인정보 보호 {#datenschutz}

| 대상 | 정보 | 시점 |
| --- | --- | --- |
| GitHub Pages | IP 주소 | 앱과 문서를 열 때 |
| 지도 타일 | IP 주소, 지도 영역 | 지도 표시 시 |
| OpenFireMap 파이프라인 | IP 주소, 지도 영역 | 지원 지역 데이터와 배경 지도 로드 시 |
| Overpass | IP 주소, 지도 영역, 등급 조회의 OSM 이름 | 데이터와 등급 조회 시 |
| Nominatim | IP 주소, 소화전 위치 | 업로드 시 장소 이름 조회 |
| OpenStreetMap | 토큰, 소화전 데이터, 위치 | 로그인, 편집, 업로드, 삭제 시 |

휴대전화의 `localStorage`에는 토큰, OSM 이름과 사진, 언어, 지도 스타일, 마지막 위치, 즉시 표시 목록, 등급 캐시를 저장합니다. 사진은 저장하거나 전송하지 않습니다. 법적 안내는 [개인정보 처리방침](/datenschutz/#ko)을 참조하세요. 이 문서 자체는 외부 서버에서 글꼴, 스크립트, 분석 기능을 불러오지 않습니다.

## 품질 및 배포 {#qualitaet}

GitHub Actions는 ESLint와 보안 검사, 15개 언어 확인, Vitest 단위·통합 테스트, 문서를 포함한 빌드, Playwright 모바일 E2E 테스트를 실행합니다. 모두 성공하면 GitHub Pages에 새 버전을 배포합니다.

## 이 문서 {#doku}

문서는 `help/`의 Markdown에서 생성됩니다. Playwright가 실제 앱에서 GPS, 나침반, 카메라, 로그인 흐름을 모방해 스마트폰 크기의 스크린샷을 자동으로 촬영합니다. 이미지와 버튼 위치를 확인하지만 업로드하지 않습니다.

## 링크 {#links}

- [GitHub 소스 코드](https://github.com/FrnkMrz/hydranten-app)
- [OpenFireMap](https://openfiremap.org/)
- [OSM Wiki: 소화전](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Dfire_hydrant)
- [OSM Wiki: 제세동기](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Ddefibrillator)
- [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API)
- [OpenStreetMap OAuth 2.0](https://wiki.openstreetmap.org/wiki/OAuth)
