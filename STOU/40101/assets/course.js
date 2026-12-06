/* ===== ข้อมูลชุดวิชา + แถบนำทาง + แบบทดสอบ (ใช้ร่วมทุกหน้า) =====
   หลักเขียนโจทย์: เป็นคำถามสมบูรณ์ในตัวเอง ห้ามอ้าง "ตามหนังสือ/ตามตอน/ตามเรื่องที่ ..." (อ้างได้เฉพาะในคำอธิบายเฉลย)
   เพิ่มตอนใหม่: ใส่ชื่อไฟล์ใน file ของตอนนั้น (เช่น "02-1.html") — แถบนำทางและหน้า index อัปเดตเองทุกหน้า
   ช่อง title ของหน่วย/ตอน ใส่ตาม "แผนการสอนประจำหน่วย" ในหนังสือ · author = ผู้เขียนหน่วย (ถ้ามี) */
const COURSE = {
  "code": "40101",
  "name": "ความรู้เบื้องต้นเกี่ยวกับกฎหมายทั่วไป",
  "units": [
    {
      "no": 1,
      "title": "กฎหมายและวิวัฒนาการของกฎหมาย",
      "author": "รองศาสตราจารย์ ดร.กฤติญดา เกิดลาภผล",
      "parts": [
        { id: "1.1", title: "ความหมายและลักษณะของกฎหมาย", file: "01-1.html" },
        { id: "1.2", title: "วิวัฒนาการของระบบกฎหมายที่สำคัญของโลก", file: "01-2.html" },
        { id: "1.3", title: "วิวัฒนาการของระบบกฎหมายไทย", file: "01-3.html" }
      ]
    },
    {
      "no": 2,
      "title": "หลักแนวคิด ทฤษฎี ในทางปรัชญาแห่งกฎหมาย",
      "author": "รองศาสตราจารย์ ดร.คนึงนิจ ศรีบัวเอี่ยม",
      "parts": [
        { id: "2.1", title: "นิติปรัชญาและสำนักความคิดในทางกฎหมาย", file: "02-1.html" },
        { id: "2.2", title: "การพัฒนาความคิดในทางปรัชญากฎหมาย", file: "02-2.html" }
      ]
    },
    {
      "no": 3,
      "title": "ที่มา ลำดับศักดิ์ และประเภทของกฎหมาย",
      "author": "รองศาสตราจารย์ ดร.กฤติญดา เกิดลาภผล",
      "parts": [
        { id: "3.1", title: "ที่มาและลำดับศักดิ์ของกฎหมาย", file: "03-1.html" },
        { id: "3.2", title: "การแบ่งประเภทของกฎหมาย", file: "03-2.html" }
      ]
    },
    {
      "no": 4,
      "title": "การร่างกฎหมาย การบัญญัติกฎหมาย การบังคับใช้กฎหมาย และการยกเลิกกฎหมาย",
      "author": "ศาสตราจารย์ (พิเศษ) ดร.วรรณชัย บุญบำรุง และอาจารย์ธนาวัฒน์ สังข์ทอง",
      "parts": [
        { id: "4.1", title: "การร่างกฎหมาย", file: "04-1.html" },
        { id: "4.2", title: "การบัญญัติกฎหมาย", file: "04-2.html" },
        { id: "4.3", title: "การบังคับใช้กฎหมาย", file: "04-3.html" },
        { id: "4.4", title: "การยกเลิกกฎหมาย", file: "04-4.html" }
      ]
    },
    {
      "no": 5,
      "title": "การใช้กฎหมาย การตีความกฎหมาย และการอุดช่องว่างกฎหมาย",
      "author": "ศาสตราจารย์ (พิเศษ) ดร.วรรณชัย บุญบำรุง และอาจารย์ธนาวัฒน์ สังข์ทอง",
      "parts": [
        { id: "5.1", title: "การใช้กฎหมาย", file: "05-1.html" },
        { id: "5.2", title: "การตีความกฎหมาย", file: "05-2.html" },
        { id: "5.3", title: "การอุดช่องว่างกฎหมาย", file: "05-3.html" }
      ]
    },
    {
      "no": 6,
      "title": "การใช้เหตุผลในทางกฎหมาย",
      "author": "อาจารย์ ดร.คนึงนิจ แซ่เฮง",
      "parts": [
        { id: "6.1", title: "การใช้เหตุผลในการบัญญัติกฎหมาย", file: "06-1.html" },
        { id: "6.2", title: "การใช้เหตุผลในการต่อสู้คดี", file: "06-2.html" },
        { id: "6.3", title: "การใช้เหตุผลในการวินิจฉัยคดีและการให้ความเห็นทางกฎหมาย", file: "06-3.html" }
      ]
    },
    {
      "no": 7,
      "title": "ระบบกระบวนการยุติธรรม",
      "author": "รองศาสตราจารย์ ดร.ปวินี ไพรทอง",
      "parts": [
        { id: "7.1", title: "แนวคิดพื้นฐานเกี่ยวกับกระบวนการยุติธรรม", file: "07-1.html" },
        { id: "7.2", title: "ระบบกระบวนการยุติธรรมหลักในปัจจุบัน", file: "07-2.html" },
        { id: "7.3", title: "การเข้าถึงกระบวนการยุติธรรม", file: "07-3.html" },
        { id: "7.4", title: "ประเภทกระบวนการยุติธรรมในประเทศไทย", file: "07-4.html" }
      ]
    },
    {
      "no": 8,
      "title": "ระบบศาลของไทย",
      "author": "อาจารย์ ดร.ศาสดา วิริยานุพงศ์",
      "parts": [
        { id: "8.1", title: "แนวคิดเบื้องต้นเกี่ยวกับระบบศาลและพัฒนาการระบบศาลของไทย", file: "08-1.html" },
        { id: "8.2", title: "ระบบศาลตามรัฐธรรมนูญแห่งราชอาณาจักรไทย", file: "08-2.html" }
      ]
    },
    {
      "no": 9,
      "title": "ความสัมพันธ์ระหว่างกฎหมายกับศาสตร์อื่นๆ",
      "author": "ผศ.วิภุส แสนเจริญ (ผู้ปรับปรุง) · ศ.ศรีราชา วงศารยางกูร (เจริญพานิช) (ผู้เขียนเดิม)",
      "parts": [
        { id: "9.1", title: "ความสัมพันธ์ระหว่างกฎหมายกับสังคมศาสตร์", file: "09-1.html" },
        { id: "9.2", title: "ความสัมพันธ์ระหว่างกฎหมายกับวิทยาศาสตร์", file: "09-2.html" }
      ]
    },
    {
      "no": 10,
      "title": "",
      "parts": []
    },
    {
      "no": 11,
      "title": "",
      "parts": []
    },
    {
      "no": 12,
      "title": "",
      "parts": []
    },
    {
      "no": 13,
      "title": "",
      "parts": []
    },
    {
      "no": 14,
      "title": "",
      "parts": []
    },
    {
      "no": 15,
      "title": "",
      "parts": []
    }
  ]
};

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- sidebar ---------- */
function renderSidebar() {
  const side = document.getElementById("sidebar");
  if (!side) return;
  const current = document.body.dataset.part || "";
  const curUnit = current ? Number(current.split(".")[0]) : 0;
  const toc = [...document.querySelectorAll("section.objective[id]")]
    .map(s => ({ id: s.id, label: s.dataset.short || s.querySelector("h2")?.textContent || s.id }));

  let html = `<a class="side-brand" href="index.html">
      <div class="code">ชุดวิชา ${esc(COURSE.code)}</div>
      <div class="name">${esc(COURSE.name)}</div>
      <div class="sub">สรุปรายตอน · แนวคิดหลัก · รายละเอียด · MCQ</div></a>
    <a class="side-mock${document.body.dataset.page === "mock" ? " current" : ""}" href="mock.html">📝 ข้อสอบเสมือนจริง 100 ข้อ</a>
    <nav class="side-units">`;
  for (const u of COURSE.units) {
    const has = u.parts.some(p => p.file);
    const cls = has ? "has-content" : "empty";
    const open = u.no === curUnit ? " open" : "";
    html += `<details class="side-unit ${cls}"${open}><summary><span class="u-no">${u.no}</span>
      <span class="u-title">${u.title ? esc(u.title) : "หน่วยที่ " + u.no + " (ยังไม่ได้สรุป)"}</span></summary>`;
    if (u.parts.length) {
      html += `<ul class="side-parts">`;
      for (const p of u.parts) {
        if (p.file) {
          const isCur = p.id === current;
          html += `<li><a href="${esc(p.file)}"${isCur ? ' class="current"' : ""}><span class="p-id">${p.id}</span>${esc(p.title)}</a>`;
          if (isCur && toc.length) {
            html += `<ul class="side-toc">` + toc.map(t => `<li><a href="#${t.id}">${esc(t.label)}</a></li>`).join("") + `</ul>`;
          }
          html += `</li>`;
        } else {
          html += `<li><span class="na"><span class="p-id">${p.id}</span>${esc(p.title)}</span></li>`;
        }
      }
      html += `</ul>`;
    }
    html += `</details>`;
  }
  html += `</nav><div class="side-legend">
      <div><span class="star">★</span> = จุดที่น่าจะออกสอบ</div>
      <div><mark>ไฮไลต์</mark> = คำสำคัญ/ถ้อยคำในหนังสือ</div></div>`;
  side.innerHTML = html;

  // mobile toggle
  const btn = document.querySelector(".menu-btn");
  if (btn) btn.addEventListener("click", () => document.body.classList.toggle("nav-open"));
  side.addEventListener("click", e => { if (e.target.closest("a")) document.body.classList.remove("nav-open"); });

  // mobile: hide the menu button while scrolling down, show it again when scrolling up
  let lastY = window.scrollY, ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY, dy = y - lastY;
      if (y < 80) document.body.classList.remove("menu-hidden");
      else if (dy > 6) document.body.classList.add("menu-hidden");
      else if (dy < -6) document.body.classList.remove("menu-hidden");
      if (Math.abs(dy) > 6 || y < 80) lastY = y;
      ticking = false;
    });
  }, { passive: true });

  // highlight current section in TOC while scrolling
  const links = [...side.querySelectorAll(".side-toc a")];
  if (links.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    document.querySelectorAll("section.objective[id]").forEach(s => io.observe(s));
  }
}

/* ---------- index: unit cards ---------- */
function renderUnitCards() {
  const box = document.getElementById("unit-cards");
  if (!box) return;
  box.innerHTML = COURSE.units.map(u => {
    const has = u.parts.some(p => p.file);
    const parts = u.parts.length
      ? `<ul>${u.parts.map(p => p.file
          ? `<li><a href="${esc(p.file)}"><span class="pid">${p.id}</span>${esc(p.title)}</a></li>`
          : `<li><span class="na"><span class="pid">${p.id}</span>${esc(p.title)} · ยังไม่ได้สรุป</span></li>`).join("")}</ul>`
      : `<div class="note" style="color:var(--muted);font-size:14px">ยังไม่ได้สรุป</div>`;
    return `<div class="unit-card${has ? "" : " empty"}"><div class="un">หน่วยที่ ${u.no}</div>
      <h3>${u.title ? esc(u.title) : "—"}</h3>${u.author ? `<div style="font-size:13.5px;color:var(--muted);margin:-6px 0 8px">ผู้เขียน: ${esc(u.author)}</div>` : ""}${parts}</div>`;
  }).join("");
}

/* ---------- quiz ----------
   markup: <div class="quiz"> <div class="q" data-answer="ค"> <p class="q-text">…</p>
           <ol class="choices"><li>…</li> ×5</ol> <div class="explain">…</div> </div> … </div> */
const KEYS = ["ก", "ข", "ค", "ง", "จ"];
function initQuizzes() {
  document.querySelectorAll(".quiz").forEach((quiz, qi) => {
    const qs = [...quiz.querySelectorAll(".q")];
    const bar = document.createElement("div");
    bar.className = "quiz-bar";
    bar.innerHTML = `<span class="quiz-head">คำถามทบทวน (${qs.length} ข้อ)</span>
      <button class="qbtn" data-act="reveal">เฉลยทั้งหมด</button>
      <button class="qbtn" data-act="reset">ทำใหม่</button>
      <span class="quiz-score">ตอบถูก <b class="s-ok">0</b> / <b class="s-done">0</b></span>`;
    quiz.prepend(bar);

    qs.forEach((q, i) => {
      const t = q.querySelector(".q-text");
      t.innerHTML = `<span class="qn">${i + 1}.</span>` + t.innerHTML;
      q.querySelectorAll(".choices li").forEach((li, k) => {
        li.dataset.k = KEYS[k];
        li.innerHTML = `<span class="k">${KEYS[k]}</span><span>${li.innerHTML}</span>`;
        li.addEventListener("click", () => answer(q, li));
      });
      const ex = q.querySelector(".explain");
      if (ex) ex.insertAdjacentHTML("afterbegin", `<span class="verdict"></span>`);
    });

    const score = () => {
      bar.querySelector(".s-ok").textContent = qs.filter(q => q.dataset.result === "ok").length;
      bar.querySelector(".s-done").textContent = qs.filter(q => q.dataset.result).length;
    };
    function answer(q, li) {
      if (q.classList.contains("done")) return;
      const ok = li.dataset.k === q.dataset.answer;
      q.classList.add("done");
      q.dataset.result = ok ? "ok" : "bad";
      li.classList.add(ok ? "correct" : "wrong");
      q.querySelector(`.choices li[data-k="${q.dataset.answer}"]`).classList.add("correct");
      const v = q.querySelector(".verdict");
      if (v) { v.className = "verdict " + (ok ? "ok" : "bad"); v.textContent = ok ? "ถูกต้อง ✓" : `ยังไม่ถูก — ตอบ ${q.dataset.answer}`; }
      score();
    }
    bar.addEventListener("click", e => {
      const act = e.target.dataset.act;
      if (act === "reveal") qs.forEach(q => {
        if (q.classList.contains("done")) return;
        q.classList.add("done");
        q.dataset.result = "shown";
        q.querySelector(`.choices li[data-k="${q.dataset.answer}"]`).classList.add("correct");
        const v = q.querySelector(".verdict");
        if (v) { v.className = "verdict ok"; v.textContent = `เฉลย ${q.dataset.answer}`; }
      });
      if (act === "reset") qs.forEach(q => {
        q.classList.remove("done"); delete q.dataset.result;
        q.querySelectorAll(".choices li").forEach(li => li.classList.remove("correct", "wrong"));
        const v = q.querySelector(".verdict"); if (v) v.textContent = "";
      });
      score();
    });
  });
}


// ป้ายหัวคอลัมน์สำหรับมือถือ (ตารางถูกแปลงเป็นการ์ดและซ่อนแถวหัว)
function labelTableCells() {
  document.querySelectorAll("table.t:not(.keep)").forEach(t => {
    const rows = Array.from(t.rows); if (rows.length < 2) return;
    const heads = Array.from(rows[0].cells).filter(c => c.tagName === "TH");
    if (!heads.length) return;
    const names = []; heads.forEach(h => { for (let k = 0; k < (h.colSpan || 1); k++) names.push(h.textContent.trim()); });
    const all = t.classList.contains("lbl");
    if (!all && names.length < 3) return;
    const occ = [];
    rows.slice(1).forEach((r, ri) => {
      let col = 0;
      Array.from(r.cells).forEach(c => {
        while (occ[ri] && occ[ri][col]) col++;
        const span = c.rowSpan || 1;
        for (let k = 1; k < span; k++) { occ[ri + k] = occ[ri + k] || []; occ[ri + k][col] = true; }
        if (names[col] && (all || col > 0)) c.setAttribute("data-label", names[col]);
        col += c.colSpan || 1;
      });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderSidebar(); renderUnitCards(); initQuizzes(); labelTableCells();
  // บนจอเล็ก พับแผนผังความคิดไว้ก่อน (แตะเพื่อเปิด)
  if (window.matchMedia("(max-width:900px)").matches)
    document.querySelectorAll("details.mindmap-wrap").forEach(d => d.removeAttribute("open"));
});
