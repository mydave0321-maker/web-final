
// 무비로그 박스오피스
// KOBIS 순위 및 TMDB 포스터 매칭
// 생성형 AI 사용 내역은 README.md에 기록

async function loadBoxOffice() {
  const list = document.getElementById("boxoffice");

  setState(list, "loading", "어제 박스오피스를 불러오는 중입니다.");

  try {
    const data = await fetchJSON(
      kobisUrl("boxoffice/searchDailyBoxOfficeList", {
        targetDt: yesterday()
      })
    );

    setState(list, "done", "");

    renderBoxOffice(data.boxOfficeResult.dailyBoxOfficeList);

  } catch (err) {
    setState(list, "error", "박스오피스를 불러오지 못했습니다: " + err.message);
  }
}

// 박스오피스 목록 출력
function renderBoxOffice(movies) {
  const list = document.getElementById("boxoffice");
  let html = "";

  for (const m of movies) {
    html += `
      <li class="bo-item">
        <span class="bo-rank">${escapeHTML(m.rank)}</span>

        <div class="bo-poster">
          <div class="poster-fallback">${escapeHTML(m.movieNm[0])}</div>
        </div>

        <div class="bo-info">
          <h2>${escapeHTML(m.movieNm)}</h2>

          <p>개봉 ${escapeHTML(m.openDt || "정보 없음")}</p>

          <p>누적 관객 ${formatNumber(m.audiAcc)}명
          (어제 ${formatNumber(m.audiCnt)}명)</p>

          <p class="bo-change">순위 변동 ${changeText(m)}</p>
        </div>
      </li>
    `;
  }

  list.innerHTML = html;

  if (movies.length === 0) {
    setState(list, "empty", "어제 박스오피스 자료가 없습니다.");
    return;
  }

  matchPosters(movies);
}

// TMDB에서 영화 포스터 찾기
async function findPoster(movie) {
  try {
    const data = await fetchJSON(
      tmdbUrl("search/movie", {
        query: movie.movieNm
      })
    );

    const year = (movie.openDt || "").slice(0, 4);

    for (const result of data.results) {
      const releaseYear = (result.release_date || "").slice(0, 4);

      if (year && year === releaseYear && result.poster_path) {
        return result.poster_path;
      }
    }

  } catch (err) {
    console.warn("포스터 검색 실패:", movie.movieNm);
  }

  return null;
}

// 포스터 매칭
async function matchPosters(movies) {
  const posters = document.querySelectorAll(".bo-poster");

  for (let i = 0; i < movies.length; i++) {
    const path = await findPoster(movies[i]);

    if (path && posters[i]) {
      posters[i].innerHTML = `
        <img class="poster"
          src="${posterUrl(path, "w342")}"
          alt="${escapeHTML(movies[i].movieNm)} 포스터">
      `;
    }
  }
}

// 관객 수 천 단위 쉼표
function formatNumber(n) {
  return Number(n).toLocaleString("ko-KR");
}

// 순위 변동 표시
function changeText(m) {
  if (m.rankOldAndNew === "NEW") {
    return "NEW";
  }

  const n = Number(m.rankInten);

  if (n > 0) {
    return "▲ " + n;
  }

  if (n < 0) {
    return "▼ " + (-n);
  }

  return "-";
}

loadBoxOffice();
