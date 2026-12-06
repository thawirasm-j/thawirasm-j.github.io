/* ===== ข้อมูลชุดวิชา + แถบนำทาง + แบบทดสอบ =====
   หลักเขียนโจทย์: เป็นคำถามสมบูรณ์ในตัวเอง ห้ามอ้าง "ตามหนังสือ/ตามตอน/ตามเรื่องที่ ..." (อ้างได้เฉพาะในคำอธิบายเฉลย)
   เพิ่มตอนใหม่: ใส่ชื่อไฟล์ใน file ของตอนนั้น (เช่น '01-2.html') แล้วสร้างหน้าตามแม่แบบ 01-1.html */
const COURSE = {
  code: "10151",
  name: "ไทยศึกษา",
  units: [
    { no: 1, title: "แนวคิดในการศึกษาสังคมและวัฒนธรรมไทย",
      author: "ศาสตราจารย์ ดร.พัทยา สายหู",
      parts: [
        { id: "1.1", title: "ลักษณะของสังคมและวัฒนธรรมโดยทั่วไป", file: "01-1.html" },
        { id: "1.2", title: "ขอบเขตและลักษณะของสังคมและวัฒนธรรมไทย", file: "01-2.html" },
        { id: "1.3", title: "ปัจจัยที่กำหนดลักษณะของสังคมและวัฒนธรรมไทย", file: "01-3.html" }
      ] },
    { no: 2, title: "ประวัติศาสตร์ในดินแดนประเทศไทย",
      author: "รองศาสตราจารย์ศุภรัตน์ เลิศพาณิชย์กุล",
      parts: [
        { id: "2.1", title: "ข้อพินิจเบื้องต้น", file: "02-1.html" },
        { id: "2.2", title: "จากยุคหินถึงการเข้าสู่สมัยประวัติศาสตร์", file: "02-2.html" },
        { id: "2.3", title: "แคว้นโบราณในประเทศไทย (พุทธศตวรรษที่ 12–19)", file: "02-3.html" },
        { id: "2.4", title: "อยุธยา ธนบุรี และรัตนโกสินทร์", file: "02-4.html" }
      ] }, { no: 3, title: "การเมืองการปกครองไทย", author: "รองศาสตราจารย์ ดร.ปัณฉัตร หมอยาดี",
        parts: [ {id:"3.1", title:"การปกครองไทยสมัยจารีต", file:"03-1.html"},
                 {id:"3.2", title:"แนวคิดตะวันตกกับการปกครองไทย", file:"03-2.html"},
                 {id:"3.3", title:"การเมืองไทยภายใต้ระบอบประชาธิปไตย", file:"03-3.html"} ] }, { no: 4, title: "เศรษฐกิจไทย", author: "ศาสตราจารย์ ดร.พอพันธ์ อุยยานนท์",
        parts: [ {id:"4.1", title:"เศรษฐกิจไทย พ.ศ. 2398–2475", file:"04-1.html"},
                 {id:"4.2", title:"เศรษฐกิจไทย พ.ศ. 2475–2504", file:"04-2.html"},
                 {id:"4.3", title:"เศรษฐกิจไทยตามแผนพัฒนาฯ (พ.ศ. 2504–2539)", file:"04-3.html"},
                 {id:"4.4", title:"เศรษฐกิจไทยตามแผนพัฒนาฯ (พ.ศ. 2540–2564)", file:"04-4.html"} ] },
    { no: 5, title: "สังคมไทย", author: "รองศาสตราจารย์ศุภรัตน์ เลิศพาณิชย์กุล",
        parts: [ {id:"5.1", title:"สังคมไทยในสมัยจารีต", file:"05-1.html"},
                 {id:"5.2", title:"การเข้าสู่สังคมสมัยใหม่", file:"05-2.html"},
                 {id:"5.3", title:"ภาพรวมของสังคมไทยร่วมสมัย", file:"05-3.html"} ] },
    { no: 6, title: "ประเพณีและพิธีกรรมไทย", author: "รองศาสตราจารย์ธิดา โมสิกรัตน์",
        parts: [ {id:"6.1", title:"ความรู้ความเข้าใจเกี่ยวกับประเพณีและพิธีกรรม", file:"06-1.html"},
                 {id:"6.2", title:"แนวคิดของประเพณีและพิธีกรรมในสังคมไทย", file:"06-2.html"},
                 {id:"6.3", title:"การเปลี่ยนแปลงของประเพณีและพิธีกรรมในสังคมไทย", file:"06-3.html"} ] },
    { no: 7, title: "การละเล่นและการแสดงพื้นบ้านในสังคมไทย", author: "รองศาสตราจารย์ธิดา โมสิกรัตน์",
        parts: [ {id:"7.1", title:"ความรู้ความเข้าใจเกี่ยวกับการละเล่น", file:"07-1.html"},
                 {id:"7.2", title:"การละเล่นพื้นบ้านในสังคมไทย", file:"07-2.html"},
                 {id:"7.3", title:"การแสดงและดนตรีพื้นบ้านของไทย", file:"07-3.html"} ] },
   
    { no: 8, title: "ภาษาในวิถีชีวิตและสังคมไทย", author: "ผู้ช่วยศาสตราจารย์ ดร.ประพจน์ อัศววิรุฬหการ",
      parts: [ {id:"8.1", title:"ความรู้ทั่วไปเรื่องภาษา", file:"08-1.html"},
               {id:"8.2", title:"ข้อพินิจเกี่ยวแก่ภาษาไทย", file:"08-2.html"},
               {id:"8.3", title:"ภาษากับสังคม", file:"08-3.html"},
               {id:"8.4", title:"ภาษาไทยในสังคมไทย", file:"08-4.html"} ] },
    { no: 9, title: "วรรณกรรมไทย", author: "ผู้ช่วยศาสตราจารย์วิพุธ โสภวงศ์",
      parts: [ {id:"9.1", title:"ข้อพินิจเบื้องต้นเกี่ยวกับวรรณกรรมไทย", file:"09-1.html"},
               {id:"9.2", title:"วรรณกรรมแนวจรรโลงสังคม", file:"09-2.html"},
               {id:"9.3", title:"วรรณกรรมแนวจรรโลงใจ", file:"09-3.html"},
               {id:"9.4", title:"วรรณกรรมปัจจุบัน", file:"09-4.html"} ] },
     { no: 10, title: "นาฏศิลป์และดนตรีไทย", author: "รองศาสตราจารย์ ดร.กาญจนา อินทรสุนานนท์",
      parts: [ {id:"10.1", title:"ความรู้ทั่วไปเกี่ยวกับนาฏศิลป์ไทย", file:"10-1.html"},
               {id:"10.2", title:"ความรู้ทั่วไปเกี่ยวกับดนตรีไทย", file:"10-2.html"},
               {id:"10.3", title:"นาฏศิลป์และดนตรีไทยในวิถีชีวิต", file:"10-3.html"},
               {id:"10.4", title:"แนวโน้มของนาฏศิลป์และดนตรีไทยในสังคมปัจจุบัน", file:"10-4.html"} ] },
    
    { no: 11, title: "ความเชื่อและศาสนากับสังคมไทย", author: "ผู้ช่วยศาสตราจารย์ ดร.ประพจน์ อัศววิรุฬหการ",
      parts: [ {id:"11.1", title:"ข้อพินิจเบื้องต้นเรื่องความเชื่อและศาสนา", file:"11-1.html"},
               {id:"11.2", title:"ลักษณะความเชื่อและศาสนาในสังคมไทย", file:"11-2.html"},
               {id:"11.3", title:"ความเชื่อและศาสนาในวัฒนธรรมไทยแขนงต่างๆ", file:"11-3.html"},
               {id:"11.4", title:"สภาพความคิดความเชื่อและศาสนาในปัจจุบัน", file:"11-4.html"} ] },
     { no: 12, title: "ทัศนศิลป์ไทย", author: "ผู้ช่วยศาสตราจารย์พยูร โมสิกรัตน์",
      parts: [ {id:"12.1", title:"สถาปัตยกรรมไทย", file:"12-1.html"},
               {id:"12.2", title:"จิตรกรรมไทย", file:"12-2.html"},
               {id:"12.3", title:"ประติมากรรมไทย", file:"12-3.html"} ] },
     { no: 13, title: "เทคโนโลยีไทย", author: "อาจารย์วิกัลย์ พงศ์พนิตานนท์",
       parts: [ {id:"13.1", title:"ความรู้ทั่วไปเกี่ยวกับวิทยาศาสตร์และเทคโนโลยี", file:"13-1.html"},
                {id:"13.2", title:"บทบาทและความสำคัญของเทคโนโลยีในสังคมไทย", file:"13-2.html"},
                {id:"13.3", title:"เทคโนโลยีเด่นในวิถีชีวิตไทย", file:"13-3.html"} ] },
    { no: 14, title: "งานช่างไทย", author: "อาจารย์บุหลง ศรีกนก",
       parts: [ {id:"14.1", title:"ข้อพินิจเบื้องต้นเกี่ยวกับงานช่างไทย", file:"14-1.html"},
                {id:"14.2", title:"งานช่างพื้นบ้าน", file:"14-2.html"},
                {id:"14.3", title:"งานช่างหลวง", file:"14-3.html"},
                {id:"14.4", title:"การทะนุบำรุงงานช่างไทย", file:"14-4.html"} ] },
    { no: 15, title: "แนวการพัฒนาบนวิถีไทย", author: "รองศาสตราจารย์ศุภรัตน์ เลิศพาณิชย์กุล",
       parts: [ {id:"15.1", title:"นิยามศัพท์คำว่า วิถีไทย การพัฒนา", file:"15-1.html"},
                {id:"15.2", title:"สรุปการพัฒนาในศตวรรษกว่าที่ผ่านมา", file:"15-2.html"},
                {id:"15.3", title:"การพัฒนาที่ยั่งยืน", file:"15-3.html"} ] }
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
    <a class="side-mock${document.body.dataset.page === "mock" ? " current" : ""}" href="mock.html">📝 ข้อสอบเสมือนจริง 100 ข้อ</a>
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
          html += `<li><a href="${esc(p.file)}"${isCur ? ' class="current"' : ""}><span class="p-t"><span class="p-id">${p.id}</span>${esc(p.title)}</span>${partMark(prog, p.id)}</a>`;
          if (isCur && toc.length) {
            html += `<ul class="side-toc">` + toc.map(t => `<li><a href="#${t.id}"><span class="p-t">${esc(t.label)}</span>${objMark(curObj[t.id])}</a></li>`).join("") + `</ul>`;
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


// ตารางบนมือถือ: คัดลอกหัวคอลัมน์ไปเป็นป้ายของแต่ละช่อง (data-label)
function labelTables() {
  document.querySelectorAll("table.t:not(.keep)").forEach(t => {
    const head = t.querySelector("tr");
    if (!head || !head.querySelector("th")) return;
    const names = [...head.children].map(c => c.textContent.trim());
    t.querySelectorAll("tr").forEach((tr, i) => {
      if (i === 0) return;
      [...tr.children].forEach((td, j) => { if (j > 0 && names[j] && !td.dataset.label) td.dataset.label = names[j]; });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderSidebar(); renderUnitCards(); initQuizzes(); labelTables();
  // บนจอเล็ก พับแผนผังความคิดไว้ก่อน (แตะเพื่อเปิด)
  if (window.matchMedia("(max-width:900px)").matches)
    document.querySelectorAll("details.mindmap-wrap").forEach(d => d.removeAttribute("open"));
});
