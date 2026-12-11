const header = document.querySelector("#header");
const menuButton = document.querySelector("#menu-button");
const navLinks = document.querySelectorAll("#header nav a");
const sections = document.querySelectorAll("main section");

// 1. 套用 config.js 的連結
document.querySelectorAll('[data-link="github"]').forEach((link) => {
  link.href = CONFIG.github;
});

document.querySelectorAll('[data-link="email"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    prompt("Email（按 Ctrl + C 複製）", CONFIG.email);
  });
});

document.querySelectorAll('[data-link="resume"]').forEach((link) => {
  if (CONFIG.resume) {
    link.href = CONFIG.resume;
    link.download = "";
  } else {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Resume Coming Soon");
    });
  }
});

// 2. 手機選單：按 ☰ 開關，點項目後收起
menuButton.addEventListener("click", () => {
  header.classList.toggle("open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("open");
  });
});

// 3. 捲動時，標示目前所在的區塊
function updateNav() {
  let currentId = "home";

  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= window.innerHeight / 3) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.hash === "#" + currentId);
  });

  // 離開首頁時顯示分隔線
  header.classList.toggle("scrolled", currentId !== "home");
}

window.addEventListener("scroll", updateNav);
updateNav();

// 4. 依 config.js 產生技能與百分比條
const skillList = document.querySelector("#skill-list");

CONFIG.skills.forEach((skill) => {
  const item = document.createElement("li");
  item.innerHTML = `
    <div class="skill-title">
      <span>${skill.name}</span>
      <span>${skill.level}%</span>
    </div>
    <div class="skill-bar">
      <div style="--level: ${skill.level}%"></div>
    </div>`;
  skillList.appendChild(item);
});

// 技能區進入畫面時，百分比條展開
new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    skillList.classList.add("show");
  }
}).observe(skillList);

// 5. 作品詳情視窗
const workDialog = document.querySelector("#work-dialog");

document.querySelectorAll(".work-card").forEach((card) => {
  card.querySelector("button").addEventListener("click", () => {
    workDialog.querySelector("h3").textContent =
      card.querySelector("h3").textContent;
    workDialog.querySelector("p").textContent =
      card.querySelector(".work-detail").textContent;
    workDialog.showModal(); // 按 Esc 會自動關閉
  });
});

// 點視窗外面也能關閉
workDialog.addEventListener("click", (event) => {
  if (event.target === workDialog) {
    workDialog.close();
  }
});

// 6. 聯絡表單：欄位由瀏覽器檢查，通過後只顯示提示
const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#form-result").textContent =
    "欄位檢查通過。本網站不會寄出訊息，請用 Email 聯絡我。";
});
