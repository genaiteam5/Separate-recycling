// ------------------------------------------------------------
// 우리 동네 분리수거 요일표
// 아래 SCHEDULE 값만 우리 동네 실제 배출 요일에 맞게 수정하세요.
// items: 그날 배출 가능한 품목 (여러 개면 배열에 추가)
// icon : 결과 영역에 보여줄 이모지
// note : 참고 안내 문구 (선택)
// ------------------------------------------------------------
const SCHEDULE = {
  월: { items: ["일반쓰레기"], icon: "🗑️", note: "종량제 봉투에 담아 배출" },
  화: { items: ["플라스틱", "비닐류"], icon: "♻️", note: "내용물을 비우고 헹궈서 배출" },
  수: { items: ["음식물쓰레기"], icon: "🍚", note: "전용 용기 또는 종량제 봉투 사용" },
  목: { items: ["일반쓰레기"], icon: "🗑️", note: "종량제 봉투에 담아 배출" },
  금: { items: ["종이류", "캔·고철", "유리병"], icon: "📦", note: "품목별로 구분해서 배출" },
  토: { items: ["음식물쓰레기"], icon: "🍚", note: "전용 용기 또는 종량제 봉투 사용" },
  일: { items: ["배출 없음"], icon: "🚫", note: "일요일은 수거하지 않습니다" },
};

const DAY_ORDER = ["월", "화", "수", "목", "금", "토", "일"];
const JS_DAY_INDEX_TO_LABEL = ["일", "월", "화", "수", "목", "금", "토"];

const dayButtonsEl = document.getElementById("dayButtons");
const resultEl = document.getElementById("result");

const todayLabel = JS_DAY_INDEX_TO_LABEL[new Date().getDay()];

function renderButtons() {
  dayButtonsEl.innerHTML = "";
  DAY_ORDER.forEach((day) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "day-btn";
    btn.textContent = day;
    btn.dataset.day = day;
    if (day === todayLabel) btn.classList.add("is-today");
    btn.addEventListener("click", () => selectDay(day));
    dayButtonsEl.appendChild(btn);
  });
}

function selectDay(day) {
  document
    .querySelectorAll(".day-btn")
    .forEach((btn) => btn.classList.toggle("is-selected", btn.dataset.day === day));

  const info = SCHEDULE[day];

  resultEl.innerHTML = `
    <div class="result__card">
      <p class="result__day">${day}요일${day === todayLabel ? " · 오늘" : ""}</p>
      <div class="result__icon">${info.icon}</div>
      <p class="result__items">${info.items.join(", ")}</p>
      ${info.note ? `<p class="result__note">${info.note}</p>` : ""}
    </div>
  `;
}

renderButtons();
selectDay(todayLabel);
