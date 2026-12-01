
// 무비로그 영화 보드
// 생성형 AI 사용 내역은 README.md에 기록

let movies = [];
const liked = loadLiked();
const board = document.getElementById("board");

// 실시간 상영 영화
async function loadNowPlaying() {
  setState(board, "loading", "영화 목록을 불러오는 중입니다.");
  try {
    const data = await fetchJSON(
      tmdbUrl("movie/now_playing", { region: "KR" })
    );
    movies = data.results.map(toMovie);
    setState(board, "done", "");
    refresh();
  } catch (err) {
    setState(board, "error", "목록을 불러오지 못했습니다: " + err.message);
  }
}

// 영화 검색
async function loadSearch(keyword) {
  setState(board, "loading", "영화를 검색하는 중입니다.");
  try {
    const data = await fetchJSON(
      tmdbUrl("search/movie", { query: keyword })
    );
    movies = data.results.map(toMovie);
    setState(board, "done", "");
    refresh();
  } catch (err) {
    setState(board, "error", "검색 실패: " + err.message);
  }
}

// 영화 정렬
function sortBy(list, type) {
  const result = list.slice();

  if (type === "rating") {
    result.sort((a, b) => b.rating - a.rating);
  } else if (type === "date") {
    result.sort((a, b) => b.date.localeCompare(a.date));
  } else if (type === "title") {
    result.sort((a, b) => a.title.localeCompare(b.title));
  }

  return result;
}

// 영화 카드 출력
function renderCards(list) {
  let html = "";

  for (const m of list) {
    let poster = `<div class="poster-fallback">${escapeHTML(m.title[0])}</div>`;

    if (m.poster !== null) {
      poster = `<img class="poster" src="${posterUrl(m.poster, "w342")}" alt="${escapeHTML(m.title)} 포스터">`;
    }

    let rating = "평점 없음";

    if (m.rating > 0) {
      rating = m.rating.toFixed(1);
    }

    let hot = "";
    if (m.rating >= 8) {
      hot = "hot";
    }

    let heart = "♡";
    let active = "";

    if (liked.includes(m.id)) {
      heart = "♥";
      active = "active";
    }

    html += `
      <article class="card" data-id="${m.id}">
        ${poster}
        <span class="badge ${hot}">${rating}</span>
        <button type="button" class="heart ${active}" aria-label="찜">${heart}</button>
        <h2>${escapeHTML(m.title)}</h2>
        <p class="year">${escapeHTML(m.date || "개봉일 미정")}</p>
      </article>
    `;
  }

  board.innerHTML = html;

  if (list.length === 0) {
    setState(board, "empty", "조건에 맞는 영화가 없습니다.");
  }

  document.getElementById("count").textContent = list.length;
  document.getElementById("likeCount").textContent = liked.length;
}

// 정렬된 목록 가져오기
function getView() {
  const type = document.getElementById("sort").value;
  return sortBy(movies, type);
}

// 화면 갱신
function refresh() {
  renderCards(getView());
}

// Enter 검색
document.getElementById("q").addEventListener("keydown", function (e) {
  if (e.key !== "Enter") {
    return;
  }

  const keyword = e.target.value.trim();

  if (keyword === "") {
    loadNowPlaying();
  } else {
    loadSearch(keyword);
  }
});

// 정렬 변경
document.getElementById("sort").addEventListener("change", refresh);

// 찜 및 상세 페이지 이동
board.addEventListener("click", function (e) {
  const card = e.target.closest(".card");

  if (!card) {
    return;
  }

  const id = Number(card.dataset.id);

  if (e.target.closest(".heart")) {
    const index = liked.indexOf(id);

    if (index === -1) {
      liked.push(id);
    } else {
      liked.splice(index, 1);
    }

    saveLiked(liked);
    refresh();
    return;
  }

  location.href = "detail.html?id=" + id;
});

// 찜 모두 지우기
document.getElementById("clearLiked").addEventListener("click", function () {
  liked.splice(0, liked.length);
  saveLiked(liked);
  refresh();
});

// 첫 화면 실행
loadNowPlaying();
