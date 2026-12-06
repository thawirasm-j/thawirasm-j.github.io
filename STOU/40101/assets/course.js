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
      "title": "กฎหมายกับการพัฒนาสังคม",
      "author": "ผศ.ดร.จิตตศุภางค์ ตันติภิรมย์ (ผู้ปรับปรุง) · อาจารย์รชฏ เจริญฉ่ำ (ผู้เขียนเดิม)",
      "parts": [
        { id: "10.1", title: "กฎหมายเกี่ยวกับสิทธิ เสรีภาพ และหน้าที่ของบุคคล กับการพัฒนาสังคม", file: "10-1.html" },
        { id: "10.2", title: "กฎหมายกับการควบคุมและพัฒนาสังคม", file: "10-2.html" },
        { id: "10.3", title: "กฎหมายกับสังคมยุควิทยาศาสตร์และเทคโนโลยี", file: "10-3.html" }
      ]
    },
    {
      "no": 11,
      "title": "กฎหมายกับความเป็นธรรมในสังคม",
      "author": "รศ.ภาณินี กิจพ่อค้า",
      "parts": [
        { id: "11.1", title: "การมีกฎหมายเพื่อความเป็นธรรมในสังคม", file: "11-1.html" },
        { id: "11.2", title: "การใช้กฎหมายเพื่อความเป็นธรรมในสังคม", file: "11-2.html" }
      ]
    },
    {
      "no": 12,
      "title": "กฎหมายที่เกี่ยวข้องกับชีวิตประจำวัน",
      "author": "รศ.อาจารี มีอินทร์เกิด มีสิทธิ์",
      "parts": [
        { id: "12.1", title: "กฎหมายแพ่งที่เกี่ยวข้องกับชีวิตประจำวัน", file: "12-1.html" },
        { id: "12.2", title: "กฎหมายอาญาที่เกี่ยวข้องกับชีวิตประจำวัน", file: "12-2.html" },
        { id: "12.3", title: "กฎหมายมหาชนที่เกี่ยวข้องกับชีวิตประจำวัน", file: "12-3.html" }
      ]
    },
    {
      "no": 13,
      "title": "การประกอบวิชาชีพกฎหมายและจรรยาบรรณของนักกฎหมาย",
      "author": "อาจารย์สัตยา อรุณธารี (ผู้ปรับปรุง) · ศ.จิตติ ติงศภัทิย์ · ศ.ศรีราชา วงศารยางกูร (เจริญพานิช) (ผู้เขียนเดิม)",
      "parts": [
        { id: "13.1", title: "การประกอบวิชาชีพกฎหมาย", file: "13-1.html" },
        { id: "13.2", title: "หลักวิชาชีพและจริยธรรมของนักกฎหมาย", file: "13-2.html" }
      ]
    },
    {
      "no": 14,
      "title": "จริยธรรมและจรรยาบรรณของอาชีพที่เกี่ยวข้องกับกฎหมาย",
      "author": "รศ.ภาณินี กิจพ่อค้า · รศ.สิริพันธ์ พลรบ",
      "parts": [
        { id: "14.1", title: "จริยธรรมและจรรยาบรรณของฝ่ายนิติบัญญัติและองค์กรอิสระ", file: "14-1.html" },
        { id: "14.2", title: "จริยธรรมและจรรยาบรรณของฝ่ายบริหารและเจ้าหน้าที่ของรัฐด้านกฎหมาย", file: "14-2.html" }
      ]
    },
    {
      "no": 15,
      "title": "การศึกษา ค้นคว้า และวิจัยทางนิติศาสตร์",
      "author": "รศ.ชนินาฏ ลีดส์",
      "parts": [
        { id: "15.1", title: "การศึกษาทางนิติศาสตร์ในประเทศไทย", file: "15-1.html" },
        { id: "15.2", title: "การค้นคว้าทางนิติศาสตร์", file: "15-2.html" },
        { id: "15.3", title: "การวิจัยทางนิติศาสตร์", file: "15-3.html" }
      ]
    }
  ]
};

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- sidebar ---------- */
/* ---------- ความคืบหน้า: วัตถุประสงค์ที่ทำแบบฝึกหัดถูกครบ (ok) หรือกดเฉลยข้าม (skip) ----------
   เก็บใน localStorage ของเบราว์เซอร์: { "12.3": { n: 3, o: { obj1: "ok", obj2: "skip" } } } */
const PKEY = () => "sum-" + COURSE.code + "-progress";
function loadProg() { try { return JSON.parse(localStorage.getItem(PKEY())) || {}; } catch (e) { return {}; } }
function saveProg(p) { try { localStorage.setItem(PKEY(), JSON.stringify(p)); } catch (e) {} }
function partProg(prog, id) {
  const r = prog[id]; if (!r || !r.n) return null;
  const k = Object.keys(r.o || {}).length;
  return { k, n: r.n, full: k >= r.n };
}
function partMark(prog, id) {
  const pp = partProg(prog, id);
  if (!pp || !pp.k) return "";
  return pp.full ? `<span class="pg pg-full" title="ทำแบบฝึกหัดครบทุกวัตถุประสงค์แล้ว">✓</span>`
                 : `<span class="pg pg-part" title="ทำครบแล้ว ${pp.k} จาก ${pp.n} วัตถุประสงค์">${pp.k}/${pp.n}</span>`;
}
function objMark(st) {
  return st === "ok" ? `<span class="pg pg-ok" title="ตอบถูกทุกข้อแล้ว">✓</span>`
       : st === "skip" ? `<span class="pg pg-skip" title="กดเฉลยข้ามไปแล้ว">↷</span>` : "";
}

function renderSidebar() {
  const side = document.getElementById("sidebar");
  if (!side) return;
  const current = document.body.dataset.part || "";
  const curUnit = current ? Number(current.split(".")[0]) : 0;
  const toc = [...document.querySelectorAll("section.objective[id]")]
    .map(s => ({ id: s.id, label: s.dataset.short || s.querySelector("h2")?.textContent || s.id }));
  const prog = loadProg();
  const curObj = (prog[current] && prog[current].o) || {};

  let html = `<a class="side-brand" href="index.html">
      <div class="code">ชุดวิชา ${esc(COURSE.code)}</div>
      <div class="name">${esc(COURSE.name)}</div>
      <div class="sub">สรุปรายตอน · แนวคิดหลัก · รายละเอียด · MCQ</div></a>
    <a class="side-mock${document.body.dataset.page === "mock" ? " current" : ""}" href="mock.html">📝 ข้อสอบเสมือนจริง</a>
    <nav class="side-units">`;
  for (const u of COURSE.units) {
    const has = u.parts.some(p => p.file);
    const cls = has ? "has-content" : "empty";
    const open = u.no === curUnit ? " open" : "";
    const filed = u.parts.filter(p => p.file);
    const unitDone = filed.length && filed.every(p => (partProg(prog, p.id) || {}).full);
    html += `<details class="side-unit ${cls}"${open}><summary><span class="u-no">${u.no}</span>
      <span class="u-title">${u.title ? esc(u.title) : "หน่วยที่ " + u.no + " (ยังไม่ได้สรุป)"}</span>${unitDone ? `<span class="pg pg-full" title="ทำครบทั้งหน่วยแล้ว">✓</span>` : ""}</summary>`;
    if (u.parts.length) {
      html += `<ul class="side-parts">`;
      for (const p of u.parts) {
        if (p.file) {
          const isCur = p.id === current;
          html += `<li><a href="${esc(p.file)}"${isCur ? ' class="current"' : ""}><span class="p-id">${p.id}</span>${esc(p.title)}${partMark(prog, p.id)}</a>`;
          if (isCur && toc.length) {
            html += `<ul class="side-toc">` + toc.map(t => `<li><a href="#${t.id}">${esc(t.label)}${objMark(curObj[t.id])}</a></li>`).join("") + `</ul>`;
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
      <div><mark>ไฮไลต์</mark> = คำสำคัญ/ถ้อยคำในหนังสือ</div>
      <div><span class="pg pg-ok">✓</span> = ทำแบบฝึกหัดถูกครบ · <span class="pg pg-skip">↷</span> = กดเฉลยข้าม<br><span class="legend-sub">กด "ทำใหม่" เพื่อล้างเครื่องหมาย</span></div></div>`;
  // วาดใหม่ได้เมื่อความคืบหน้าเปลี่ยน: คงหน่วยที่เปิดไว้และตำแหน่งเลื่อน
  const opened = [...side.querySelectorAll("details.side-unit")].map(d => d.open);
  const top = side.scrollTop;
  side.innerHTML = html;
  if (opened.length) side.querySelectorAll("details.side-unit").forEach((d, i) => { d.open = opened[i]; });
  side.scrollTop = top;

  if (!side.dataset.bound) {
    side.dataset.bound = "1";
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
  }

  // highlight current section in TOC while scrolling
  const links = [...side.querySelectorAll(".side-toc a")];
  if (renderSidebar.io) renderSidebar.io.disconnect();
  if (links.length && "IntersectionObserver" in window) {
    const io = renderSidebar.io = new IntersectionObserver(entries => {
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
  const prog = loadProg();
  box.innerHTML = COURSE.units.map(u => {
    const has = u.parts.some(p => p.file);
    const parts = u.parts.length
      ? `<ul>${u.parts.map(p => p.file
          ? `<li><a href="${esc(p.file)}"><span class="pid">${p.id}</span><span class="ptitle">${esc(p.title)}</span>${partMark(prog, p.id)}</a></li>`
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
  const part = document.body.dataset.part || "";
  const secs = [...document.querySelectorAll("section.objective[id]")];
  if (part && secs.length) {          // จำจำนวนวัตถุประสงค์ของตอนนี้ไว้ใช้ในสารบัญหน้าอื่น
    const p = loadProg(); const r = p[part] || (p[part] = { n: 0, o: {} });
    r.n = secs.filter(s => s.querySelector(".quiz .q")).length;
    for (const k of Object.keys(r.o)) if (!secs.some(s => s.id === k)) delete r.o[k];
    saveProg(p);
  }
  function setObj(sec, st) {
    if (!part || !sec || !sec.id) return;
    const p = loadProg(); const r = p[part] || (p[part] = { n: secs.length, o: {} });
    if (st) r.o[sec.id] = st; else delete r.o[sec.id];
    saveProg(p);
    sec.dataset.progress = st || "";
    const badge = sec.querySelector(".quiz-done");
    if (badge) badge.innerHTML = st === "ok" ? "✓ ตอบถูกครบแล้ว" : st === "skip" ? "↷ กดเฉลยข้ามแล้ว" : "";
    renderSidebar();
  }
  const getObj = sec => { const r = loadProg()[part]; return (r && r.o && sec && r.o[sec.id]) || ""; };

  document.querySelectorAll(".quiz").forEach((quiz, qi) => {
    const sec = quiz.closest("section.objective[id]");
    const qs = [...quiz.querySelectorAll(".q")];
    const bar = document.createElement("div");
    bar.className = "quiz-bar";
    bar.innerHTML = `<span class="quiz-head">คำถามทบทวน (${qs.length} ข้อ)</span>
      <button class="qbtn" data-act="reveal">เฉลยทั้งหมด</button>
      <button class="qbtn" data-act="reset">ทำใหม่</button>
      <span class="quiz-done"></span>
      <span class="quiz-score">ตอบถูก <b class="s-ok">0</b> / <b class="s-done">0</b></span>`;
    quiz.prepend(bar);
    if (sec) {
      const st = getObj(sec);
      sec.dataset.progress = st;
      bar.querySelector(".quiz-done").innerHTML = st === "ok" ? "✓ ตอบถูกครบแล้ว" : st === "skip" ? "↷ กดเฉลยข้ามแล้ว" : "";
    }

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
      if (sec && qs.every(x => x.dataset.result === "ok") && getObj(sec) !== "ok") setObj(sec, "ok");
    }
    bar.addEventListener("click", e => {
      const act = e.target.dataset.act;
      if (act === "reveal" && sec && !(qs.every(x => x.dataset.result === "ok")) && getObj(sec) !== "ok") setObj(sec, "skip");
      if (act === "reveal") qs.forEach(q => {
        if (q.classList.contains("done")) return;
        q.classList.add("done");
        q.dataset.result = "shown";
        q.querySelector(`.choices li[data-k="${q.dataset.answer}"]`).classList.add("correct");
        const v = q.querySelector(".verdict");
        if (v) { v.className = "verdict ok"; v.textContent = `เฉลย ${q.dataset.answer}`; }
      });
      if (act === "reset" && sec) setObj(sec, "");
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

/* ===================== ฝึกเขียนตอบอัตนัย (essay) =====================
   markup (สร้างด้วย gen.py essay()):
   <div class="essay" id="e1" data-max="20" data-kind="วินิจฉัย">
     <div class="es-head">…</div> <div class="es-q">โจทย์</div> <details class="es-plan">…</details>
     <div class="es-key" hidden> <ol class="es-rubric"><li data-pt="4">เกณฑ์</li>…</ol> <div class="es-model">แนวตอบ</div> </div>
   </div>
   วิธีตรวจ 2 ทาง: (1) ตรวจเองตามเกณฑ์  (2) คัดลอก prompt → วางใน AI ตัวไหนก็ได้ → คัดลอกผลตรวจกลับมาวาง → ระบบอ่านคะแนนและบันทึก
   เก็บใน localStorage "es-<รหัสวิชา>": { "<หน้า>.<id>": { ans, runs:[{at, score, max, via}] } }
   ESSAY.prompt()/ESSAY.parse() ใช้ร่วมกับ mock.html */
const ESSAY = (() => {
  const SKEY = () => "es-" + COURSE.code;
  const load = () => { try { return JSON.parse(localStorage.getItem(SKEY())) || {}; } catch (e) { return {}; } };
  const save = d => { try { localStorage.setItem(SKEY(), JSON.stringify(d)); } catch (e) {} };
  const thaiDigits = s => String(s).replace(/[๐-๙]/g, d => "๐๑๒๓๔๕๖๗๘๙".indexOf(d));
  const txt = html => { const d = document.createElement("div"); d.innerHTML = html; d.querySelectorAll("br").forEach(b => b.replaceWith("\n")); d.querySelectorAll("p,li,div,tr").forEach(b => b.append("\n")); return d.textContent.replace(/\n{3,}/g, "\n\n").trim(); };

  /* ข้อมูลโจทย์: {id, q, kind, max, rubric:[{t, pt}], model, part} */
  function fromEl(el) {
    const part = document.body.dataset.part || "";
    return {
      id: (location.pathname.split("/").pop() || "").replace(/\.html$/, "") + "." + el.id,
      part, kind: el.dataset.kind || "", max: +el.dataset.max || 20,
      q: el.querySelector(".es-q").innerHTML,
      rubric: [...el.querySelectorAll(".es-rubric li")].map(li => { const c = li.cloneNode(true); c.querySelectorAll(".pt").forEach(x => x.remove()); return { t: c.innerHTML.trim(), pt: +li.dataset.pt }; }),
      model: (el.querySelector(".es-model") || {}).innerHTML || ""
    };
  }

  const RULES = `## หลักการตรวจ
- ให้คะแนนตามเกณฑ์ทีละข้อ จากสิ่งที่นักศึกษาเขียนไว้จริงเท่านั้น ห้ามเดาเจตนาหรือเติมให้
- ถ้อยคำต่างจากแนวตอบได้ ถ้าสาระถูกต้องครบให้เต็มข้อนั้น · ถูกบางส่วนให้บางส่วน (ละเอียดได้ถึง 0.5 คะแนน)
- ข้อ "วินิจฉัย" ต้องมีครบ 3 ส่วน: (1) หลักกฎหมาย (2) ปรับข้อเท็จจริงเข้ากับหลัก (3) ธงคำตอบที่ชัดเจน — ถ้ามีแต่ธงโดยไม่มีหลักกฎหมาย/เหตุผล ให้ไม่เกินครึ่งของเกณฑ์ข้อนั้น
- ข้อ "อธิบาย" ให้ดูความครบถ้วนของประเด็น จำนวนข้อในรายการ ศัพท์เฉพาะ และตัวอย่าง
- หลักกฎหมายหรือข้อเท็จจริงที่ผิด ให้หักคะแนนและระบุว่าผิดอย่างไร · ยึดเนื้อหาตามเอกสารการสอนชุดวิชา (แนวตอบที่ให้ไว้) เป็นหลัก
- ถ้านักศึกษาแนบรูปคำตอบที่เขียนด้วยลายมือมา ให้ถอดข้อความจากรูปก่อน แล้วตรวจข้อความนั้นแทนช่องคำตอบ (ลายมือที่อ่านไม่ออกให้ระบุ)
- คำตอบว่างหรือไม่เกี่ยวกับคำถาม = 0`;

  function block(e, ans, n) {
    const head = n ? `[ข้อ ${n}] ` : "";
    return `## ${head}คำถาม (${e.max} คะแนน · ประเภท: ${e.kind || "-"})
${txt(e.q)}

## ${head}เกณฑ์ให้คะแนน (รวม ${e.max} คะแนน)
${e.rubric.map((r, i) => `เกณฑ์ ${i + 1} [${r.pt} คะแนน] ${txt(r.t)}`).join("\n")}

## ${head}แนวตอบ (ใช้อ้างอิง ไม่ต้องใช้ถ้อยคำตรงกัน)
${txt(e.model)}

## ${head}คำตอบของนักศึกษา
<<<
${(ans || "").trim() || "(ไม่ได้พิมพ์คำตอบ — ถ้ามีรูปลายมือแนบมา ให้ตรวจจากรูป)"}
>>>`;
  }
  const FORMAT = (e) => `คะแนนรวม: X/${e.max}
${e.rubric.map((r, i) => `เกณฑ์ ${i + 1}: x/${r.pt} — เหตุผลสั้น ๆ`).join("\n")}
จุดที่ทำได้ดี: …
สิ่งที่ขาดหรือผิด: …
คำแนะนำเพื่อให้ได้คะแนนเต็ม: …
ตัวอย่างข้อความที่ควรเขียนเพิ่ม: (2–4 ประโยค)`;

  function prompt(e, ans) {
    return `คุณคือผู้ตรวจข้อสอบอัตนัยชุดวิชา ${COURSE.code} ${COURSE.name} ของมหาวิทยาลัยสุโขทัยธรรมาธิราช (มสธ.) ตรวจคำตอบของนักศึกษาข้อต่อไปนี้อย่างเคร่งครัดแต่เป็นธรรม เหมือนการตรวจข้อสอบจริง

${block(e, ans)}

${RULES}

## รูปแบบผลตรวจ (ตอบเป็นภาษาไทยตามรูปแบบนี้เท่านั้น บรรทัดแรกต้องเป็น "คะแนนรวม:")
${FORMAT(e)}`;
  }
  function promptMany(list) {   // list: [{e, ans}]
    const tot = list.reduce((a, x) => a + x.e.max, 0);
    return `คุณคือผู้ตรวจข้อสอบอัตนัยชุดวิชา ${COURSE.code} ${COURSE.name} ของมหาวิทยาลัยสุโขทัยธรรมาธิราช (มสธ.) ข้อสอบชุดนี้มีอัตนัย ${list.length} ข้อ รวม ${tot} คะแนน ตรวจทีละข้ออย่างเคร่งครัดแต่เป็นธรรม เหมือนการตรวจข้อสอบจริง

${list.map((x, i) => block(x.e, x.ans, i + 1)).join("\n\n---\n\n")}

${RULES}

## รูปแบบผลตรวจ (ภาษาไทย ตามรูปแบบนี้เท่านั้น แยกทีละข้อ ขึ้นต้นแต่ละข้อด้วย [ข้อ n])
${list.map((x, i) => `[ข้อ ${i + 1}]\n${FORMAT(x.e)}`).join("\n\n")}

คะแนนอัตนัยรวม: Y/${tot}`;
  }

  /* อ่านผลตรวจที่วางกลับมา → {score, max, items:[{n, got, of, why}], text} หรือ {error} */
  function parse(raw, e) {
    const s = thaiDigits(raw || "").replace(/\r/g, "");
    const m = s.match(/คะแนนรวม\s*[:：]?\s*\**\s*([\d.]+)\s*\/\s*([\d.]+)/);
    const items = [...s.matchAll(/เกณฑ์\s*(\d+)\s*\**\s*[:：]\s*\**\s*([\d.]+)\s*\/\s*([\d.]+)\s*\**\s*[—–\-:]?\s*(.*)/g)]
      .map(x => ({ n: +x[1], got: +x[2], of: +x[3], why: x[4].trim() }));
    let score = m ? +m[1] : NaN, max = m ? +m[2] : e.max;
    if (isNaN(score) && items.length) score = items.reduce((a, x) => a + x.got, 0);
    if (isNaN(score)) return { error: 'ไม่พบบรรทัด "คะแนนรวม: X/' + e.max + '" — ตรวจว่าวางผลตรวจครบ หรือแก้ตัวเลขเองแล้วกดบันทึกอีกครั้ง' };
    const sum = items.reduce((a, x) => a + x.got, 0);
    const warn = items.length && Math.abs(sum - score) > 0.01 ? `ผลรวมรายเกณฑ์ (${sum}) ไม่เท่ากับคะแนนรวม (${score}) — ใช้คะแนนรวม` : "";
    if (max !== e.max) score = Math.round(score / max * e.max * 2) / 2;
    score = Math.max(0, Math.min(e.max, score));
    return { score, max: e.max, items, warn, text: raw.trim() };
  }
  /* แยกผลตรวจหลายข้อจากบล็อก [ข้อ n] */
  function parseMany(raw, list) {
    const s = thaiDigits(raw || "");
    const parts = s.split(/\[\s*ข้อ\s*(\d+)\s*\]/);
    const out = list.map(() => null);
    for (let i = 1; i < parts.length; i += 2) { const k = +parts[i] - 1; if (list[k]) out[k] = parse(parts[i + 1], list[k].e); }
    return out;
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (err) {
      const t = document.createElement("textarea"); t.value = text; t.style.position = "fixed"; t.style.opacity = "0";
      document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (e2) {} t.remove(); return ok;
    }
  }
  const esc2 = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  function resultHTML(r) {
    if (r.error) return `<p class="es-err">${r.error}</p>`;
    return `<div class="es-score${r.score < r.max * 0.5 ? " low" : ""}">${r.score} / ${r.max} คะแนน</div>
      ${r.warn ? `<p class="note">${r.warn}</p>` : ""}
      ${r.items.length ? `<ul class="es-items">${r.items.map(x => `<li><b>เกณฑ์ ${x.n}: ${x.got}/${x.of}</b> ${esc2(x.why)}</li>`).join("")}</ul>` : ""}
      ${r.text ? `<details><summary>ความเห็นผู้ตรวจทั้งหมด</summary><div class="es-fb">${esc2(r.text)}</div></details>` : ""}`;
  }

  /* ---------- UI ของแต่ละข้อ (ใช้ทั้งหน้าตอนและ mock) ----------
     opts: { getAns, setAns, onScore(r, via), key:boolean(แสดงปุ่มแนวตอบ) } */
  function mountGrader(box, e, opts) {
    box.insertAdjacentHTML("beforeend", `
      <div class="es-actions">
        <button class="qbtn main" data-act="ai">📋 คัดลอก prompt ให้ AI ตรวจ</button>
        <button class="qbtn" data-act="self">✓ ตรวจเอง · ดูเกณฑ์และแนวตอบ</button>
        ${opts.key ? `<button class="qbtn" data-act="key">ดูเกณฑ์และแนวตอบ</button>` : ""}
      </div>
      <div class="es-panel es-ai" hidden>
        <h5>ให้ AI ตรวจ</h5>
        <p class="note es-copied"></p>
        <ol class="note"><li>เปิดแชต AI (เช่น Claude) แล้ว <b>วาง</b> prompt ที่คัดลอกไป</li><li>คัดลอกคำตอบของ AI ทั้งหมด มาวางในช่องด้านล่าง แล้วกด “บันทึกคะแนน”</li></ol>
        <details><summary>ดู/คัดลอก prompt เอง (ถ้าปุ่มคัดลอกไม่ทำงาน)</summary><textarea class="es-prompt" readonly></textarea></details>
        <textarea class="es-res" placeholder="วางผลตรวจจาก AI ที่นี่ (ต้องมีบรรทัด “คะแนนรวม: X/${e.max}”)"></textarea>
        <div class="es-actions"><button class="qbtn main" data-act="parse">บันทึกคะแนน</button></div>
        <div class="es-out"></div>
      </div>
      <div class="es-panel es-self" hidden>
        <h5>ตรวจเองตามเกณฑ์ — ใส่คะแนนที่คิดว่าได้แต่ละข้อ</h5>
        ${e.rubric.map((r, i) => `<div class="es-self-row"><input type="number" min="0" max="${r.pt}" step="0.5" data-i="${i}" value="0"><span><b>/${r.pt}</b> ${r.t}</span></div>`).join("")}
        <div class="es-actions"><button class="qbtn main" data-act="selfsave">บันทึกคะแนนตรวจเอง</button> <span class="es-selfsum note"></span></div>
        <details open><summary>แนวตอบ</summary><div class="es-model">${e.model}</div></details>
      </div>`);
    const $ = s => box.querySelector(s);
    box.addEventListener("click", async ev => {
      const act = ev.target.dataset && ev.target.dataset.act; if (!act) return;
      if (act === "ai") {
        if (!opts.getAns().trim() && !confirm("ยังไม่ได้เขียนคำตอบในช่อง — ถ้าจะแนบรูปคำตอบที่เขียนด้วยมือในแชต AI กด OK")) return;
        const p = prompt(e, opts.getAns());
        $(".es-prompt").value = p;
        const ok = await copy(p);
        $(".es-copied").innerHTML = ok ? "✓ คัดลอก prompt แล้ว (" + p.length.toLocaleString() + " ตัวอักษร)" : "คัดลอกอัตโนมัติไม่ได้ — เปิด “ดู/คัดลอก prompt เอง” ด้านล่าง";
        $(".es-ai").hidden = false; $(".es-self").hidden = true;
      }
      if (act === "self") {
        if (!opts.getAns().trim() && !confirm("ยังไม่ได้เขียนคำตอบ — เปิดเกณฑ์และแนวตอบเลยหรือไม่?")) return;
        $(".es-self").hidden = !$(".es-self").hidden; $(".es-ai").hidden = true;
      }
      if (act === "key") {
        const k = box.closest(".essay").querySelector(".es-key");
        if (k.hidden && !opts.getAns().trim() && !confirm("ยังไม่ได้เขียนคำตอบ — ดูเกณฑ์และแนวตอบเลยหรือไม่?")) return;
        k.hidden = !k.hidden;
      }
      if (act === "parse") {
        const r = parse($(".es-res").value, e);
        $(".es-out").innerHTML = resultHTML(r);
        if (!r.error) opts.onScore(r, "AI");
      }
      if (act === "selfsave") {
        const items = [...box.querySelectorAll(".es-self input")].map((inp, i) => ({ n: i + 1, got: Math.max(0, Math.min(e.rubric[i].pt, +inp.value || 0)), of: e.rubric[i].pt, why: "ตรวจเอง" }));
        const r = { score: items.reduce((a, x) => a + x.got, 0), max: e.max, items, text: "" };
        $(".es-selfsum").textContent = `ได้ ${r.score}/${e.max} — บันทึกแล้ว`;
        opts.onScore(r, "ตรวจเอง");
      }
    });
  }

  function initPage() {
    if (document.body.dataset.page === "mock") return;   // mock.html จัดการอัตนัยเอง
    const els = [...document.querySelectorAll("details.essay[id]")];
    if (!els.length) return;
    els.forEach(el => {
      const e = fromEl(el), db = load(), rec = db[e.id] || { ans: "", runs: [] };
      el.insertAdjacentHTML("beforeend", `<textarea class="es-ans" placeholder="พิมพ์คำตอบที่นี่ (บันทึกอัตโนมัติ) — หรือเขียนลงกระดาษเหมือนสอบจริง แล้วถ่ายรูปแนบในแชต AI ตอนวาง prompt"></textarea>
        <div class="es-meta"><span class="es-count"></span><span class="es-hist"></span></div><div class="es-grader"></div>`);
      const ta = el.querySelector(".es-ans"); ta.value = rec.ans || "";
      const head = el.querySelector(".es-head");
      const paint = () => {
        const r = load()[e.id] || { runs: [] };
        el.querySelector(".es-count").textContent = ta.value.trim().length.toLocaleString() + " ตัวอักษร";
        const best = r.runs.length ? Math.max(...r.runs.map(x => x.score)) : null;
        let b = head.querySelector(".es-best"); if (!b) { b = document.createElement("span"); b.className = "es-best"; head.append(b); }
        b.hidden = best === null; b.textContent = best === null ? "" : `ดีที่สุด ${best}/${e.max}`;
        el.querySelector(".es-hist").textContent = r.runs.length ? "ตรวจแล้ว " + r.runs.length + " ครั้ง · ล่าสุด " + r.runs[r.runs.length - 1].score + "/" + e.max + " (" + r.runs[r.runs.length - 1].via + ")" : "";
      };
      let t = null;
      ta.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => { const d = load(); d[e.id] = { ...(d[e.id] || { runs: [] }), ans: ta.value }; save(d); }, 400); paint(); });
      mountGrader(el.querySelector(".es-grader"), e, {
        key: false, getAns: () => ta.value,
        onScore: (r, via) => { const d = load(); const x = d[e.id] || { ans: ta.value, runs: [] }; x.ans = ta.value; x.runs = (x.runs || []).concat([{ at: Date.now(), score: r.score, max: e.max, via }]).slice(-20); d[e.id] = x; save(d); paint(); }
      });
      paint();
    });
    const openHash = () => { const t = location.hash && document.getElementById(location.hash.slice(1)); if (t && t.matches("details.essay")) { t.open = true; t.scrollIntoView(); } };
    window.addEventListener("hashchange", openHash); openHash();
  }
  return { prompt, promptMany, parse, parseMany, copy, mountGrader, resultHTML, initPage, txt };
})();

document.addEventListener("DOMContentLoaded", () => {
  renderSidebar(); renderUnitCards(); initQuizzes(); labelTableCells(); ESSAY.initPage();
  // บนจอเล็ก พับแผนผังความคิดไว้ก่อน (แตะเพื่อเปิด)
  if (window.matchMedia("(max-width:900px)").matches)
    document.querySelectorAll("details.mindmap-wrap").forEach(d => d.removeAttribute("open"));
});
