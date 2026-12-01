
// 무비로그 영화 상세 페이지
// 생성형 AI 사용 내역은 README.md에 기록

async function loadDetail() {
  const detail = document.getElementById("detail");
  const id = getParam("id");

  if (!id) {
    setState(detail, "error", "영화 번호가 없습니다.");
    return;
  }

  setState(detail, "loading", "영화 정보를 불러오는 중입니다.");

  try {
    const data = await fetchJSON(tmdbUrl("movie/" + id));
    const movie = toMovie(data);

    document.title = movie.title + " - 무비로그";

    let poster = `<div class="poster-fallback">${escapeHTML(movie.title[0])}</div>`;

    if (movie.poster !== null) {
      poster = `<img class="poster" src="${posterUrl(movie.poster, "w342")}" alt="${escapeHTML(movie.title)} 포스터">`;
    }

    let genres = "정보 없음";

    if (data.genres && data.genres.length > 0) {
      genres = data.genres.map(g => g.name).join(", ");
    }

    let runtime = "정보 없음";

    if (data.runtime > 0) {
      runtime = data.runtime + "분";
    }

    let rating = "평점 없음";

    if (movie.rating > 0) {
      rating = movie.rating.toFixed(1);
    }

    detail.innerHTML = `
      ${poster}

      <div class="info">
        <h1>${escapeHTML(movie.title)}</h1>

        <p><strong>원제:</strong> ${escapeHTML(data.original_title || "정보 없음")}</p>

        <p><strong>개봉일:</strong> ${escapeHTML(movie.date || "미정")}</p>

        <p><strong>평점:</strong> ${rating}</p>

        <p><strong>장르:</strong> ${escapeHTML(genres)}</p>

        <p><strong>상영시간:</strong> ${runtime}</p>

        <p><strong>제작비:</strong> ${data.budget > 0 ? "$" + data.budget.toLocaleString() : "정보 없음"}</p>

        <h2>줄거리</h2>

        <p>${escapeHTML(movie.overview)}</p>
      </div>
    `;

    setState(detail, "done", "");

  } catch (err) {
    setState(detail, "error", "영화 정보를 불러오지 못했습니다: " + err.message);
  }
}

loadDetail();
