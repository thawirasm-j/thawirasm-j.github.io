/* ===== ข้อมูลชุดวิชา + แถบนำทาง + แบบทดสอบ (ใช้ร่วมทุกหน้า) =====
   หลักเขียนโจทย์: เป็นคำถามสมบูรณ์ในตัวเอง ห้ามอ้าง "ตามหนังสือ/ตามตอน/ตามเรื่องที่ ..." (อ้างได้เฉพาะในคำอธิบายเฉลย)
   เพิ่มตอนใหม่: ใส่ชื่อไฟล์ใน file ของตอนนั้น (เช่น "02-1.html") — แถบนำทางและหน้า index อัปเดตเองทุกหน้า
   ช่อง title ของหน่วย/ตอน ใส่ตาม "แผนการสอนประจำหน่วย" ในหนังสือ · author = ผู้เขียนหน่วย (ถ้ามี) */
const COURSE = {
  "method": true,
  "law": true,
  "exam": {"mcq": 40, "perMin": 2, "perMax": 3, "objMax": 1, "partMax": 2, "essays": 3, "mcqPt": 1, "minutes": 180, "focus": true},
  "code": "41216",
  "name": "กฎหมายอาญา: ภาคบทบัญญัติทั่วไป ความผิด และลหุโทษ",
  "units": [
    {
      "no": 1,
      "title": "ความรู้เบื้องต้นเกี่ยวกับกฎหมายอาญาและการใช้บังคับกฎหมายอาญา",
      "author": "ผู้ช่วยศาสตราจารย์ ดร.วิวิธ วงศ์ทิพย์",
      "parts": [
        {
          "id": "1.1",
          "title": "ความรู้ทั่วไปเกี่ยวกับกฎหมายอาญา",
          "file": "01-1.html"
        },
        {
          "id": "1.2",
          "title": "ลักษณะการใช้บังคับกฎหมายอาญา",
          "file": "01-2.html"
        },
        {
          "id": "1.3",
          "title": "การใช้กฎหมายอาญาในส่วนที่เกี่ยวกับเวลา",
          "file": "01-3.html"
        },
        {
          "id": "1.4",
          "title": "การใช้กฎหมายอาญาในส่วนที่เกี่ยวกับพื้นที่",
          "file": "01-4.html"
        }
      ]
    },
    {
      "no": 2,
      "title": "ความรับผิดทางอาญา",
      "author": "ศาสตราจารย์พิเศษ ดร.เกียรติขจร วัจนะสวัสดิ์",
      "parts": [
        {"id": "2.1", "title": "โครงสร้างความรับผิดทางอาญา", "file": "02-1.html"},
        {"id": "2.2", "title": "องค์ประกอบของความผิด", "file": "02-2.html"},
        {"id": "2.3", "title": "ความสัมพันธ์ระหว่างการกระทำกับผล", "file": "02-3.html"}
      ]
    },
    {
      "no": 3,
      "title": "การพยายามกระทำความผิด",
      "author": "รองศาสตราจารย์สุจินตนา ชุมวิสูตร",
      "parts": [
        {"id": "3.1", "title": "หลักทั่วไปของการพยายามกระทำความผิด", "file": "03-1.html"},
        {"id": "3.2", "title": "การพยายามกระทำความผิดที่ไม่สามารถบรรลุผลได้อย่างแน่แท้", "file": "03-2.html"},
        {"id": "3.3", "title": "การพยายามกระทำความผิดที่ผู้กระทำยับยั้งหรือกลับใจแก้ไข", "file": "03-3.html"},
        {"id": "3.4", "title": "บทบัญญัติพิเศษเกี่ยวกับการพยายามกระทำความผิดบางลักษณะ", "file": "03-4.html"}
      ]
    },
    {
      "no": 4,
      "title": "เหตุยกเว้นความผิด เหตุยกเว้นโทษ เหตุลดโทษ",
      "author": "รองศาสตราจารย์จิตรา เพียรล้ำเลิศ",
      "parts": [
        {"id": "4.1", "title": "เหตุยกเว้นความผิด", "file": "04-1.html"},
        {"id": "4.2", "title": "เหตุยกเว้นโทษ", "file": "04-2.html"},
        {"id": "4.3", "title": "เหตุลดโทษ", "file": "04-3.html"}
      ]
    },
    {
      "no": 5,
      "title": "ผู้มีส่วนเกี่ยวข้องในการกระทำผิด",
      "author": "ผู้ช่วยศาสตราจารย์วิภุส แสนเจริญ",
      "parts": [
        {"id": "5.1", "title": "ตัวการ", "file": "05-1.html"},
        {"id": "5.2", "title": "ผู้ใช้", "file": "05-2.html"},
        {"id": "5.3", "title": "ผู้สนับสนุน", "file": "05-3.html"}
      ]
    },
    {
      "no": 6,
      "title": "โทษ วิธีการเพื่อความปลอดภัย การกระทำความผิดหลายอย่าง การกระทำความผิดอีก อายุความและอื่นๆ",
      "author": "อาจารย์ ดร.มาร์ค เจริญวงศ์",
      "parts": [
        {"id": "6.1", "title": "โทษ", "file": "06-1.html"},
        {"id": "6.2", "file": "06-2.html", "title": "การเพิ่มโทษ การลดโทษ การเปลี่ยนโทษ การยกโทษ การรอการลงโทษ และการระงับโทษ"},
        {"id": "6.3", "file": "06-3.html", "title": "วิธีการเพื่อความปลอดภัย"},
        {"id": "6.4", "file": "06-4.html", "title": "การกระทำความผิดหลายอย่าง"},
        {"id": "6.5", "file": "06-5.html", "title": "การกระทำความผิดอีก"},
        {"id": "6.6", "file": "06-6.html", "title": "อายุความ"},
        {"id": "6.7", "file": "06-7.html", "title": "บทบัญญัติที่ใช้แก่ความผิดลหุโทษและการใช้บทบัญญัติทั่วไปในกฎหมายอื่น"}
      ]
    },
    {
      "no": 7,
      "title": "ความผิดเกี่ยวกับความมั่นคง",
      "author": "อาจารย์คมสันต์ โพธิ์คง",
      "parts": [
        {"id": "7.1", "file": "07-1.html", "title": "ความผิดต่อองค์พระมหากษัตริย์ พระราชินี รัชทายาทหรือผู้สำเร็จราชการแทนพระองค์"},
        {"id": "7.2", "file": "07-2.html", "title": "ความผิดต่อความมั่นคงของรัฐภายในราชอาณาจักร"},
        {"id": "7.3", "file": "07-3.html", "title": "ความผิดต่อความมั่นคงของรัฐภายนอกราชอาณาจักร"},
        {"id": "7.4", "file": "07-4.html", "title": "ความผิดต่อสัมพันธไมตรีกับต่างประเทศ"},
        {"id": "7.5", "file": "07-5.html", "title": "ความผิดเกี่ยวกับการก่อการร้าย"}
      ]
    },
    {
      "no": 8,
      "title": "ความผิดเกี่ยวกับการปกครองและการยุติธรรม",
      "author": "ผู้ช่วยศาสตราจารย์วิภุส แสนเจริญ",
      "parts": [
        {"id": "8.1", "file": "08-1.html", "title": "ความผิดเกี่ยวกับการปกครอง"},
        {"id": "8.2", "file": "08-2.html", "title": "ความผิดเกี่ยวกับการยุติธรรม"}
      ]
    },
    {
      "no": 9,
      "title": "ความผิดเกี่ยวกับศาสนา ความสงบสุข การค้า การปลอมและการแปลง",
      "author": "ศาสตราจารย์วิกรณ์ รักษ์ปวงชน",
      "parts": [
        {"id": "9.1", "file": "09-1.html", "title": "ความผิดเกี่ยวกับศาสนา ความสงบสุขและการค้า"},
        {"id": "9.2", "file": "09-2.html", "title": "ความผิดเกี่ยวกับการปลอมและการแปลง"}
      ]
    },
    {
      "no": 10,
      "title": "ความผิดต่อชีวิตร่างกาย",
      "author": "ผู้ช่วยศาสตราจารย์ ดร.ปัณณวิช ทัพภวิมล",
      "parts": [
        {"id": "10.1", "file": "10-1.html", "title": "ความผิดต่อชีวิต"},
        {"id": "10.2", "file": "10-2.html", "title": "ความผิดต่อร่างกาย"}
      ]
    },
    {
      "no": 11,
      "title": "ความผิดเกี่ยวกับเพศ ทำให้แท้งลูก และทอดทิ้งเด็ก คนป่วยเจ็บ หรือคนชรา",
      "author": "อาจารย์สัตยา อรุณธารี",
      "parts": [
        {"id": "11.1", "file": "11-1.html", "title": "ความผิดเกี่ยวกับเพศ"},
        {"id": "11.2", "file": "11-2.html", "title": "ความผิดฐานทำให้แท้งลูก"},
        {"id": "11.3", "file": "11-3.html", "title": "ความผิดฐานทอดทิ้งเด็ก คนป่วยเจ็บ หรือคนชรา"}
      ]
    },
    {
      "no": 12,
      "title": "ความผิดเกี่ยวกับเสรีภาพและชื่อเสียง",
      "author": "รองศาสตราจารย์สุจินตนา ชุมวิสูตร",
      "parts": [
        {"id": "12.1", "file": "12-1.html", "title": "ความผิดต่อเสรีภาพ"},
        {"id": "12.2", "file": "12-2.html", "title": "ความผิดฐานพรากเด็กผู้เยาว์และพาหรือส่งคนออกไปนอกราชอาณาจักร"},
        {"id": "12.3", "file": "12-3.html", "title": "ความผิดเกี่ยวกับการเปิดเผยความลับ"},
        {"id": "12.4", "file": "12-4.html", "title": "ความผิดเกี่ยวกับการหมิ่นประมาท"}
      ]
    },
    {
      "no": 13,
      "title": "ความผิดเกี่ยวกับทรัพย์ (1)",
      "author": "ผู้ช่วยศาสตราจารย์เอกพงศ์ คลังกรณ์",
      "parts": [
        {"id": "13.1", "file": "13-1.html", "title": "ความผิดฐานลักทรัพย์"},
        {"id": "13.2", "file": "13-2.html", "title": "ความผิดฐานวิ่งราวทรัพย์"},
        {"id": "13.3", "file": "13-3.html", "title": "ความผิดฐานชิงทรัพย์"},
        {"id": "13.4", "file": "13-4.html", "title": "ความผิดฐานปล้นทรัพย์"},
        {"id": "13.5", "file": "13-5.html", "title": "ความผิดฐานกรรโชก"},
        {"id": "13.6", "file": "13-6.html", "title": "ความผิดฐานรีดเอาทรัพย์"}
      ]
    },
    {
      "no": 14,
      "title": "ความผิดเกี่ยวกับทรัพย์ (2)",
      "author": "รองศาสตราจารย์วิมาน กฤตพลวิมาน",
      "parts": [
        {"id": "14.1", "file": "14-1.html", "title": "ความผิดฐานฉ้อโกงและโกงเจ้าหนี้"},
        {"id": "14.2", "file": "14-2.html", "title": "ความผิดฐานยักยอกและรับของโจร"},
        {"id": "14.3", "file": "14-3.html", "title": "ความผิดฐานทำให้เสียทรัพย์และบุกรุก"}
      ]
    },
    {
      "no": 15,
      "title": "ความผิดเกี่ยวกับศพและความผิดลหุโทษ",
      "author": "ผู้ช่วยศาสตราจารย์ ดร.จิราพร สุทันกิตระ",
      "parts": [
        {"id": "15.1", "file": "15-1.html", "title": "ความผิดเกี่ยวกับศพ"},
        {"id": "15.2", "file": "15-2.html", "title": "ความผิดลหุโทษ"}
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
    ${COURSE.method ? `<a class="side-mock${document.body.dataset.page === "method" ? " current" : ""}" href="method.html">🧭 แผนภูมิวิธีคิดวินิจฉัย</a>` : ""}
    ${COURSE.law ? `<a class="side-mock${document.body.dataset.page === "law" ? " current" : ""}" href="law.html">📜 ตัวบทที่สำคัญ</a>` : ""}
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
    // กลุ่มฎีกา (แถบพับ) ≥ 2 เรื่อง: ปุ่มเปิด/ปิดทั้งหมด
    document.querySelectorAll(".cases").forEach(g => {
      const cs = g.querySelectorAll(":scope > details.case");
      if (cs.length < 2 || g.previousElementSibling?.classList.contains("cs-all")) return;
      const b = document.createElement("button");
      b.type = "button"; b.className = "cs-all"; b.textContent = "เปิดทุกเรื่อง (" + cs.length + ")";
      b.addEventListener("click", () => {
        const open = ![...cs].every(d => d.open);
        cs.forEach(d => d.open = open);
        b.textContent = (open ? "ปิดทุกเรื่อง (" : "เปิดทุกเรื่อง (") + cs.length + ")";
      });
      g.before(b);
    });
    // ปุ่มสารบัญ: แสดงเมื่อเลื่อนขึ้น ซ่อนเมื่อเลื่อนลง (และแสดงเสมอเมื่ออยู่บนสุด/เปิดสารบัญอยู่)
    let lastY = window.scrollY, ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY, d = y - lastY, b = document.body;
        if (y < 80 || b.classList.contains("nav-open")) b.classList.remove("menu-hide");
        else if (d > 6) b.classList.add("menu-hide");
        else if (d < -6) b.classList.remove("menu-hide");
        if (Math.abs(d) > 6 || y < 80) lastY = y;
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
  renderSidebar(); renderUnitCards(); initQuizzes(); labelTables(); ESSAY.initPage();
  // บนจอเล็ก พับแผนผังความคิดไว้ก่อน (แตะเพื่อเปิด)
  if (window.matchMedia("(max-width:900px)").matches)
    document.querySelectorAll("details.mindmap-wrap").forEach(d => d.removeAttribute("open"));
});

/* ===== แผนภูมิจำแนก (dichotomous chart): ผังกล่อง (.dkf) หรือข้อคู่ · "ไปข้อ n" · โหมดฝึกไล่ทีละคำถาม ===== */
(function () {
  document.querySelectorAll(".dkey").forEach(function (dk) {
    var units = Array.prototype.slice.call(dk.querySelectorAll("[data-n]"));
    var btn = dk.querySelector(".dk-walk"), pathEl = dk.querySelector(".dk-path");
    var flowMode = dk.classList.contains("dkf");
    var walking = false, path = [], visited = [];
    function unit(n) { return dk.querySelector('[data-n="' + n + '"]'); }
    function flash(c) { c.classList.remove("dk-hl"); void c.offsetWidth; c.classList.add("dk-hl"); }
    function render() {
      units.forEach(function (u) {
        var i = visited.indexOf(u.dataset.n);
        u.hidden = walking && (i < 0 || (!flowMode && i !== visited.length - 1));
        u.classList.toggle("dk-cur", walking && i === visited.length - 1 && !u.classList.contains("dk-done"));
      });
      pathEl.innerHTML = path.map(function (p) { return '<span class="dk-step ' + p.cls + '">' + p.n + " " + p.lab + "</span>"; }).join(" → ");
    }
    function reset() {
      path = []; visited = walking ? ["1"] : [];
      dk.querySelectorAll(".dk-br").forEach(function (b) { b.classList.remove("dk-pick", "dk-off"); });
      units.forEach(function (u) { u.classList.remove("dk-done"); });
      render();
    }
    function start() { walking = true; dk.classList.add("walking"); btn.textContent = "↺ เริ่มใหม่"; reset(); }
    function stop() { walking = false; dk.classList.remove("walking"); btn.textContent = "▶ ฝึกไล่ทีละคำถาม"; reset(); }
    btn.addEventListener("click", function () { if (walking && path.length === 0) stop(); else start(); });
    dk.addEventListener("click", function (e) {
      var go = e.target.closest(".dk-go");
      if (go && !walking) { e.preventDefault(); var c = unit(go.dataset.go); c.scrollIntoView({ behavior: "smooth", block: "center" }); flash(c); return; }
      if (!walking) return;
      var br = e.target.closest(".dk-br"); if (!br) return;
      e.preventDefault();
      var u = br.closest("[data-n]"); if (u.classList.contains("dk-done") || u.dataset.n !== visited[visited.length - 1]) return;
      path.push({ n: u.dataset.n, lab: br.querySelector(".dk-lab").textContent, cls: br.classList.contains("y") ? "y" : "n" });
      u.classList.add("dk-done"); br.classList.add("dk-pick");
      u.querySelectorAll(".dk-br").forEach(function (b) { if (b !== br) b.classList.add("dk-off"); });
      if (br.dataset.go) { visited.push(br.dataset.go); render(); var nx = unit(br.dataset.go); if (flowMode) nx.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
      else render();
    });
  });
})();

/* ===== ตัวบท: แตะเลขมาตรา (ม.59 / มาตรา 59) → กล่องตัวบทเต็ม · ข้อมูลจาก assets/law.js (COURSE.law) ===== */
(function () {
  if (typeof COURSE === "undefined" || !COURSE.law) return;
  var ORD = ["หนึ่ง", "สอง", "สาม", "สี่", "ห้า", "หก", "เจ็ด"];
  var OTHER = /(ปวิอ|ป\.วิ\.อ|ปวิพ|ป\.วิ\.พ|ปพพ|ป\.พ\.พ|พ\.ร\.บ|พระราชบัญญัติ|รัฐธรรมนูญ|ลักษณะอาญา)\.?[^ม]{0,14}$/;
  var RE = /(ม\.|มาตรา\s?)(\d+(?:\/\d+)?)/g;
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function link(root) {
    var LAW = window.LAW, w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), nodes = [], n;
    while ((n = w.nextNode())) {
      var p = n.parentElement;
      if (!p || p.closest("a,script,style,summary.cs-h,.lw-b,ol.choices,textarea,input,button,.side,#sidebar,h1,.dk-path")) continue;
      if (/ม\.|มาตรา/.test(n.nodeValue)) nodes.push(n);
    }
    nodes.forEach(function (t) {
      var s = t.nodeValue, out = [], last = 0, m, hit = false; RE.lastIndex = 0;
      while ((m = RE.exec(s))) {
        var no = m[2], before = s.slice(Math.max(0, m.index - 22), m.index);
        if (!LAW[no] || OTHER.test(before)) continue;
        out.push(document.createTextNode(s.slice(last, m.index)));
        var a = document.createElement("a"); a.className = "lw-ref"; a.href = "law.html#m" + no; a.dataset.m = no; a.textContent = m[0];
        out.push(a); last = m.index + m[0].length; hit = true;
      }
      if (!hit) return;
      out.push(document.createTextNode(s.slice(last)));
      var f = document.createDocumentFragment(); out.forEach(function (x) { f.appendChild(x); });
      t.parentNode.replaceChild(f, t);
    });
  }
  var pop;
  function show(a) {
    var d = window.LAW[a.dataset.m]; if (!d) return;
    if (!pop) {
      pop = document.createElement("div"); pop.className = "lw-pop"; document.body.appendChild(pop);
      document.addEventListener("click", function (e) { if (pop.style.display === "block" && !pop.contains(e.target) && !e.target.closest(".lw-ref")) pop.style.display = "none"; });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") pop.style.display = "none"; });
    }
    var n = d.p.length;
    pop.innerHTML = '<div class="lw-pop-h"><b>มาตรา ' + a.dataset.m + '</b> ' + esc(d.t) + '<button type="button" class="lw-close" aria-label="ปิด">✕</button></div><div class="lw-pop-b">' +
      d.p.map(function (p, k) {
        return '<div class="lw-p">' + (n > 1 || p.l ? '<div class="lw-ph">' + (n > 1 ? '<span class="lw-w">วรรค' + ORD[k] + '</span>' : "") + (p.l ? '<span class="lw-tag">' + esc(p.l) + "</span>" : "") + "</div>" : "") +
          (p.x ? '<p class="lw-x">' + esc(p.x) + "</p>" : "") + (p.i.length ? '<ul class="lw-items">' + p.i.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>" : "") +
          (p.z ? '<p class="lw-x">' + esc(p.z) + "</p>" : "") + "</div>";
      }).join("") + '</div><a class="lw-pop-more" href="law.html#m' + a.dataset.m + '">เปิดในหน้าตัวบทที่สำคัญ ›</a>';
    pop.querySelector(".lw-close").onclick = function () { pop.style.display = "none"; };
    pop.style.display = "block";
    if (window.matchMedia("(max-width:640px)").matches) { pop.style.left = pop.style.top = ""; pop.classList.add("sheet"); return; }
    pop.classList.remove("sheet");
    var r = a.getBoundingClientRect(), W = Math.min(520, window.innerWidth - 24);
    pop.style.width = W + "px";
    var left = Math.min(Math.max(12, r.left), window.innerWidth - W - 12), top = r.bottom + 6;
    var h = pop.offsetHeight; if (top + h > window.innerHeight - 8 && r.top - h - 6 > 8) top = r.top - h - 6;
    pop.style.left = left + "px"; pop.style.top = Math.max(8, Math.min(top, window.innerHeight - h - 8)) + "px";
  }
  function init() {
    if (document.body.dataset.page === "law") return;
    var main = document.querySelector("main") || document.body;
    link(main);
    main.addEventListener("click", function (e) {
      var a = e.target.closest(".lw-ref"); if (!a) return;
      e.preventDefault(); e.stopPropagation(); show(a);
    });
  }
  function go() { if (window.LAW) init(); else { var sc = document.createElement("script"); sc.src = "assets/law.js"; sc.onload = init; document.head.appendChild(sc); } }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
