
# 무비로그 (MovieLog)

현재 상영 중인 영화와 박스오피스 순위를 확인하고, 관심 있는 영화를 검색하거나 찜할 수 있는 영화 정보 사이트입니다.

## 기본 정보

- 만든 사람 : 김민재 (mydave0321-maker)
- 사이트 주소 : https://mydave0321-maker.github.io/web-final/
- 저장소 주소 : https://github.com/mydave0321-maker/web-final
- 기획서 주소 : https://mydave0321-maker.github.io/web-final/plan/
- Velog 글 : 추후 작성 예정
- 키 관리 : API 키는 keys.js에서 관리하며 무료 교육용 키를 사용합니다. 공개되는 키에는 가능한 범위에서 API 및 웹사이트 제한을 설정합니다.

## 페이지

| 페이지 | 파일 | 보여 주는 것 |
|---|---|---|
| 보드 | index.html, board.js, board.css | 현재 상영작, 포스터, 평점, 검색, 정렬, 찜 기능 |
| 박스오피스 | boxoffice.html, boxoffice.js, boxoffice.css | 일별 영화 순위, 관객 수, 순위 변동, 영화 포스터 |
| 상세 | detail.html, detail.js, detail.css | 원제, 개봉일, 장르, 상영시간, 제작비, 줄거리 |
| 플러스원 | pages/mydave0321-maker/ (예정) | 영화 관련 도서 검색, 제목, 저자, 출판사, 표지 |
| 기획서 | plan/index.html | 프로젝트 기획, API 호출 결과, 화면 스케치 및 개발 일정 |

## 사용 API

| API | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 쓰는 페이지 |
|---|---|---|---|---|
| TMDB | The Movie Database | https://api.themoviedb.org/3/movie/now_playing?api_key=KEY | TMDB_KEY | 보드, 상세, 박스오피스 포스터 |
| KOBIS | 영화진흥위원회 | https://www.kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=KEY&targetDt=20261130 | KOBIS_KEY | 박스오피스 |
| Google Books API | Google | https://www.googleapis.com/books/v1/volumes?q=harry+potter&key=KEY | BOOKS_KEY | 플러스원(연동 예정) |

## 기능 확인표

| 기능 | 상태(완성, 일부, 없음) | 시연 방법 |
|---|---|---|
| 1 TMDB 실시간 목록 | 완성 | 보드 페이지에서 현재 상영작 확인 |
| 2 요청을 바꾸는 검색 | 완성 | 영화 제목 입력 후 Enter |
| 3 정렬 2가지 | 완성 | 정렬 메뉴에서 평점순과 최신순 선택 |
| 4 상세 두 번째 호출(목록에 없던 정보 2개) | 완성 | 영화 카드 클릭 후 상영시간과 제작비 확인 |
| 5 찜과 찜 모두 지우기 | 완성 | 하트 버튼 클릭 후 찜 모두 지우기 실행 |
| 6 KOBIS 박스오피스 + TMDB 영화 포스터 매칭 | 완성 | 박스오피스 페이지에서 영화 순위와 포스터 확인 |
| 플러스원 페이지(키가 필요한 API) | 일부 | Google Books API 키 발급 및 주소창 호출 성공, 페이지 연동 예정 |
| 도전 과제(했다면 이름) | 없음 | 추후 검토 예정 |

## 주고받은 페이지

### 보낸 PR(아웃바운드: 내 플러스원을 받아 간 사람)

| 받아 간 사람 아이디 | PR 링크 |
|---|---|
| 추후 작성 예정 | - |

### 받은 PR(인바운드: 내 사이트 메뉴에 단 동료 페이지)

| 보낸 사람 아이디 | 페이지 이름 | PR 링크 |
|---|---|---|
| 추후 작성 예정 | - | - |

## 첫 사용자 의견과 고친 것

- 받은 의견 3줄 : 사용자 테스트 후 작성 예정
- 고친 것 1개 : 사용자 의견 수집 후 반영 예정


## 생성형 AI 사용 내역

- 날짜 : 2026-12-01 ~ 2026-12-02
- 질문 요지 : 프로젝트 구현 방법 및 오류 해결
- 답변 요약 : 코드 작성, 기능 구현, 오류 해결 및 기획서 구성에 도움을 받음.
- 채택 여부 : AI의 답변을 참고하고 적용한 후 직접 실행 및 작동 여부를 확인함.
- 관련 파일 : board.js, detail.js, boxoffice.js, plan/index.html, README.md

