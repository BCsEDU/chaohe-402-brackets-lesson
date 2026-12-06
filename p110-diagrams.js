(() => {
  "use strict";

  const STYLE_ID = "p110-diagrams-style";
  const CSS_TEXT = `
    .p106-wrap {
      display: flex;
      flex-direction: column;
      gap: 10px;
      width: 100%;
    }
    .p106-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
    }
    .p106-head-title {
      font-size: 18px;
      font-weight: 900;
      color: #1e3a8a;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .p106-legend {
      display: inline-flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
      font-size: 13.5px;
      font-weight: 800;
    }
    .p106-leg-dot {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 10px;
      border-radius: 999px;
    }
    .p106-leg-dot.blue { background: #eff6ff; border: 1.5px solid #2563eb; color: #1e40af; }
    .p106-leg-dot.box { background: #fef3c7; border: 1.5px dashed #d97706; color: #92400e; }
    .p106-leg-dot.red { background: #fef2f2; border: 1.5px solid #dc2626; color: #b91c1c; }
    .p106-leg-dot.ok { background: #dcfce7; border: 1.5px solid #16a34a; color: #166534; }

    .p106-stage {
      display: flex;
      align-items: stretch;
      justify-content: center;
      flex-wrap: wrap;
      gap: 12px;
      padding: 14px;
      background: #f8fbff;
      border: 2px solid #dbeafe;
      border-radius: 16px;
    }
    .p106-card {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 14px;
      border-radius: 16px;
      background: #ffffff;
      border: 2.5px solid #cbd5e1;
      transition: all 0.2s ease;
    }
    .p106-card.is-blue { background: #eff6ff; border-color: #2563eb; }
    .p106-card.is-box { background: #fef3c7; border: 3px dashed #d97706; }
    .p106-card.is-red {
      background: #fef2f2;
      border: 3px solid #dc2626;
      box-shadow: 0 0 0 4px rgba(220, 38, 38, 0.14);
    }
    .p106-card.is-ok {
      background: #f0fdf4;
      border: 3px solid #16a34a;
      box-shadow: 0 4px 12px rgba(22, 163, 74, 0.14);
    }
    .p106-card.is-dim { opacity: 0.45; }

    .p106-tag {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 11px;
      border-radius: 999px;
      font-size: 14.5px;
      font-weight: 900;
      white-space: nowrap;
    }
    .p106-tag.tag-blue { background: #dbeafe; color: #1e40af; }
    .p106-tag.tag-box { background: #fde68a; color: #92400e; border: 1.5px dashed #d97706; }
    .p106-tag.tag-red { background: #dc2626; color: #ffffff; }
    .p106-tag.tag-ok { background: #16a34a; color: #ffffff; }
    .p106-tag.tag-slate { background: #e2e8f0; color: #334155; }

    .p106-op {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      padding: 4px 8px;
      font-family: "SF Mono", "Menlo", monospace, sans-serif;
      font-size: clamp(24px, 2.6vw, 32px);
      font-weight: 900;
      color: #1e293b;
    }
    .p106-op-sub {
      font-family: -apple-system, BlinkMacSystemFont, "PingFang TC", sans-serif;
      font-size: 13.5px;
      font-weight: 900;
      color: #0369a1;
      background: #e0f2fe;
      padding: 2px 9px;
      border-radius: 999px;
      white-space: nowrap;
    }
    .p106-boxes-row {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 10px;
    }
    .p106-mini-group {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      padding: 8px 10px;
      border-radius: 12px;
      background: #ffffff;
      border: 2px solid #cbd5e1;
    }
    .p106-mini-group.is-box { background: #fef3c7; border: 2.5px dashed #d97706; }
    .p106-mini-group.is-red {
      background: #fef2f2;
      border: 2.5px solid #dc2626;
      box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.14);
    }
    .p106-mini-group.is-ok { background: #f0fdf4; border: 2.5px solid #16a34a; }
    .p106-big-num {
      font-family: "SF Mono", "Menlo", monospace, sans-serif;
      font-size: clamp(20px, 2.2vw, 27px);
      font-weight: 900;
      color: #0f172a;
    }
    .p106-caption {
      border-radius: 12px;
      padding: 10px 14px;
      background: #fffbeb;
      border: 2px solid #fcd34d;
      color: #78350f;
      font-size: clamp(16px, 1.7vw, 20px);
      font-weight: 800;
      line-height: 1.45;
      text-align: center;
    }
    .p106-caption.is-ok { background: #f0fdf4; border-color: #86efac; color: #14532d; }
    .p106-caption.is-bad { background: #fff1f2; border-color: #fda4af; color: #9f1239; }

    .p106-cmp-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
      width: 100%;
    }
    .p106-cmp-card {
      background: #ffffff;
      border: 2.5px solid #cbd5e1;
      border-radius: 16px;
      padding: 14px 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .p106-cmp-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding-bottom: 8px;
      border-bottom: 2px solid #e2e8f0;
    }
    .p106-cmp-expr {
      font-family: "SF Mono", "Menlo", monospace, sans-serif;
      font-size: clamp(21px, 2.2vw, 27px);
      font-weight: 900;
      color: #0f172a;
    }
    .p106-flow-step {
      padding: 10px 12px;
      border-radius: 12px;
      background: #f8fafc;
      border: 2px solid #e2e8f0;
      font-size: 16px;
      font-weight: 800;
      color: #334155;
      line-height: 1.45;
    }
    .p106-flow-step.is-red { background: #fef2f2; border: 2.5px solid #dc2626; color: #991b1b; }
    .p106-flow-step.is-ok { background: #f0fdf4; border: 2px solid #86efac; color: #14532d; }
    .p106-bar-box { margin-top: 2px; display: flex; flex-direction: column; gap: 4px; }
    .p106-bar-track {
      width: 100%;
      height: 22px;
      background: #e2e8f0;
      border-radius: 999px;
      overflow: hidden;
    }
    .p106-bar-fill {
      height: 100%;
      border-radius: 999px;
      background: #2563eb;
      transition: width 0.3s ease;
    }
    .p106-bar-fill.alt { background: #dc2626; }
    .p106-bar-fill.same { background: #16a34a; }

    @media (max-width: 820px) {
      .p106-cmp-grid { grid-template-columns: 1fr; }
    }
  `;

  function ensureStyles() {
    if (typeof document === "undefined" || !document || !document.head) return;
    if (
      document.getElementById("p106-diagrams-style") ||
      document.getElementById("p108-diagrams-style") ||
      document.getElementById(STYLE_ID)
    ) {
      return;
    }
    const styleEl = document.createElement("style");
    styleEl.id = STYLE_ID;
    styleEl.textContent = CSS_TEXT;
    document.head.appendChild(styleEl);
  }

  /* ================= 實物 inline SVG 輔助 ================= */
  function svgCrate(label = "36 箱", w = 64, h = 50) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 76 58" aria-hidden="true">
      <rect x="4" y="10" width="68" height="44" rx="7" fill="#fde68a" stroke="#b45309" stroke-width="2.4"/>
      <line x1="4" y1="24" x2="72" y2="24" stroke="#b45309" stroke-width="2"/>
      <line x1="4" y1="38" x2="72" y2="38" stroke="#d97706" stroke-width="1.6"/>
      <rect x="16" y="4" width="44" height="12" rx="4" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
      <text x="38" y="42" text-anchor="middle" font-size="13.5" font-weight="900" fill="#78350f">${label}</text>
    </svg>`;
  }

  function svgMelon(w = 34, h = 34) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="21" r="16" fill="#a3e635" stroke="#3f6212" stroke-width="2.2"/>
      <path d="M12 8 Q20 21 12 34" fill="none" stroke="#65a30d" stroke-width="1.8" stroke-dasharray="2.5 2"/>
      <path d="M20 5 L20 37" fill="none" stroke="#65a30d" stroke-width="1.8" stroke-dasharray="2.5 2"/>
      <path d="M28 8 Q20 21 28 34" fill="none" stroke="#65a30d" stroke-width="1.8" stroke-dasharray="2.5 2"/>
      <path d="M20 5 Q23 1 26 4" fill="none" stroke="#3f6212" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`;
  }

  function svgBill(amount) {
    const is500 = Number(amount) >= 500;
    const fill = is500 ? "#ffe4e6" : "#dbeafe";
    const stroke = is500 ? "#be123c" : "#1d4ed8";
    const inner = is500 ? "#fda4af" : "#93c5fd";
    const txt = is500 ? "#881337" : "#1e3a8a";
    return `<svg width="80" height="46" viewBox="0 0 96 54" aria-hidden="true">
      <rect x="3" y="4" width="90" height="46" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>
      <rect x="8" y="9" width="80" height="36" rx="4" fill="none" stroke="${inner}" stroke-width="1.8"/>
      <circle cx="25" cy="27" r="9" fill="${inner}" opacity="0.65"/>
      <text x="60" y="33" text-anchor="middle" font-size="17" font-weight="900" fill="${txt}">${amount}</text>
    </svg>`;
  }

  function svgCakeSplit(w = 66, h = 54) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 80 64" aria-hidden="true">
      <ellipse cx="40" cy="46" rx="30" ry="12" fill="#fbcfe8" stroke="#be185d" stroke-width="2.2"/>
      <rect x="10" y="24" width="60" height="22" rx="4" fill="#fce7f3" stroke="#be185d" stroke-width="2.2"/>
      <ellipse cx="40" cy="24" rx="30" ry="11" fill="#fff1f2" stroke="#be185d" stroke-width="2.2"/>
      <rect x="38" y="8" width="4" height="12" rx="1.5" fill="#facc15" stroke="#b45309" stroke-width="1.2"/>
      <path d="M40 3 Q43 7 40 9 Q37 7 40 3 Z" fill="#ef4444"/>
      <line x1="40" y1="13" x2="40" y2="59" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="4 3"/>
    </svg>`;
  }

  function svgBunBag(label = "14 袋", w = 54, h = 52) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 64 62" aria-hidden="true">
      <path d="M22 10 L18 5 L46 5 L42 10 L52 18 L50 55 Q50 58 46 58 L18 58 Q14 58 14 55 L12 18 Z"
            fill="#fef3c7" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="21" y="9" width="22" height="5" rx="2" fill="#ef4444"/>
      <circle cx="25" cy="28" r="6.5" fill="#fbbf24" stroke="#92400e" stroke-width="1.5"/>
      <circle cx="39" cy="28" r="6.5" fill="#fbbf24" stroke="#92400e" stroke-width="1.5"/>
      <text x="32" y="50" text-anchor="middle" font-size="13" font-weight="900" fill="#78350f">${label}</text>
    </svg>`;
  }

  function svgSanta(w = 46, h = 54) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 54 64" aria-hidden="true">
      <polygon points="27,4 8,30 46,30" fill="#ef4444" stroke="#991b1b" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="27" cy="6" r="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
      <rect x="7" y="27" width="40" height="7" rx="3.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
      <circle cx="27" cy="40" r="9" fill="#fed7aa" stroke="#c2410c" stroke-width="1.6"/>
      <path d="M13 43 Q27 60 41 43 L38 56 Q27 62 16 56 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6"/>
      <circle cx="23.5" cy="39" r="1.5" fill="#1e293b"/>
      <circle cx="30.5" cy="39" r="1.5" fill="#1e293b"/>
    </svg>`;
  }

  function svgStudent(color = "#60a5fa", w = 36, h = 42) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 44 50" aria-hidden="true">
      <circle cx="22" cy="14" r="9" fill="#fed7aa" stroke="#9a3412" stroke-width="1.8"/>
      <path d="M8 46 Q8 28 22 28 Q36 28 36 46 Z" fill="${color}" stroke="#1e293b" stroke-width="1.8"/>
    </svg>`;
  }

  function svgEggTray(broken = false, w = 68, h = 48) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 80 56" aria-hidden="true">
      <rect x="4" y="10" width="72" height="40" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="2.2"/>
      <ellipse cx="20" cy="24" rx="7" ry="9" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
      <ellipse cx="40" cy="24" rx="7" ry="9" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
      <ellipse cx="60" cy="24" rx="7" ry="9" fill="${broken ? "#fecaca" : "#fef3c7"}" stroke="${broken ? "#dc2626" : "#b45309"}" stroke-width="1.8"/>
      ${broken ? `<path d="M56 20 L61 25 L57 29 M54 18 L66 30" stroke="#dc2626" stroke-width="2.2" fill="none"/>` : ""}
      <ellipse cx="20" cy="40" rx="7" ry="8" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
      <ellipse cx="40" cy="40" rx="7" ry="8" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
      <ellipse cx="60" cy="40" rx="7" ry="8" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
    </svg>`;
  }

  function svgCoin(w = 34, h = 34) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="17" fill="#facc15" stroke="#b45309" stroke-width="2.5"/>
      <circle cx="20" cy="20" r="12.5" fill="none" stroke="#eab308" stroke-width="1.8"/>
      <text x="20" y="25.5" text-anchor="middle" font-size="16" font-weight="900" fill="#92400e">$</text>
    </svg>`;
  }

  function repeatHtml(count, fn) {
    let out = "";
    for (let i = 0; i < count; i++) out += fn(i);
    return out;
  }

  function wrapDiagram(title, stageHtml, captionText, captionTone = "") {
    return `
      <div class="p106-wrap">
        <div class="p106-head">
          <span class="p106-head-title">🖼️ ${title}</span>
          <div class="p106-legend">
            <span class="p106-leg-dot blue">已知單獨量</span>
            <span class="p106-leg-dot box">📦 先想這格</span>
            <span class="p106-leg-dot red">除法／(　) 先算</span>
            <span class="p106-leg-dot ok">算出結果</span>
          </div>
        </div>
        <div class="p106-stage">${stageHtml}</div>
        <div class="p106-caption ${captionTone}">${captionText}</div>
      </div>
    `;
  }

  /* ================= 應用題圖解：P.110–111 五題 ================= */
  function renderQ1Diagram(variant, phase, omitParen) {
    const noParenMode = variant === "omit" || omitParen;
    const rightCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
    const rightTag =
      phase === 0
        ? `<span class="p106-tag tag-box">📦 400 個可裝幾箱？</span>`
        : phase === 1
        ? `<span class="p106-tag tag-red">${noParenMode ? "除法先算：400 ÷ 8（括號可省）" : "先算：( 400 ÷ 8 )"}</span>`
        : `<span class="p106-tag tag-ok">✅ 今天裝成 50 箱</span>`;

    const stage = `
      <div class="p106-card is-blue">
        ${svgCrate("36 箱")}
        <span class="p106-tag tag-blue">昨天採收</span>
        <span class="p106-big-num">36 箱</span>
      </div>
      <div class="p106-op">
        <span>＋</span>
        <span class="p106-op-sub">單位同是「箱」才能加</span>
      </div>
      <div class="p106-card ${rightCls}">
        ${rightTag}
        <div style="display:flex; align-items:center; gap:8px;">
          <div class="p106-mini-group">${svgMelon(30, 30)}<span style="font-size:12.5px;font-weight:900;">共 400 個</span></div>
          <span style="font-size:18px;font-weight:900;">÷ 8 ＝</span>
          <div class="p106-mini-group">${svgCrate("幾箱？", 54, 42)}</div>
        </div>
      </div>
      ${
        phase >= 3
          ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">36 ＋ 50</span></div>
             <div class="p106-card is-ok">
               ${svgCrate("86 箱")}
               <span class="p106-tag tag-ok">共採收 ＝ 86 箱</span>
             </div>`
          : ""
      }
    `;

    const caps = [
      ["⚠️ 單位不同：「36 箱」不能直接加「400 個」！先把今天 400 個每 8 個裝箱，算成幾箱（放進紙箱 📦）！", ""],
      [
        noParenMode
          ? "✨ 同時有加和除時「先算除的部分」，寫成 36 ＋ 400 ÷ 8 不用括號也對！"
          : "📦 打開紙箱變 ( 400 ÷ 8 )！先把 400 個換算成箱數，單位統一再相加！",
        "",
      ],
      ["今天裝成 50 箱，加上昨天的 36 箱，兩邊現在都是「箱」囉！", ""],
      ["✅ 36 箱 ＋ 50 箱 ＝ 86 箱，兩天共採收了 86 箱！", "is-ok"],
    ];
    return wrapDiagram("① 哈密瓜裝箱圖解｜先換算成相同單位（先算除）", stage, caps[phase][0], caps[phase][1]);
  }

  function renderQ2Diagram(phase, omitParen) {
    const rightCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
    const rightTag =
      phase === 0
        ? `<span class="p106-tag tag-box">📦 1 人出幾元？（兩人＝÷2）</span>`
        : phase === 1
        ? `<span class="p106-tag tag-red">${omitParen ? "除法先算：360 ÷ 2（不需括號）" : "先算：360 ÷ 2"}</span>`
        : `<span class="p106-tag tag-ok">✅ 1 人出 180 元</span>`;

    const stage = `
      <div class="p106-card is-blue">
        ${svgBill(500)}
        <span class="p106-tag tag-blue">宇翔原有 500 元</span>
        <span class="p106-op-sub">⬇️ 站左邊不搬家！</span>
      </div>
      <div class="p106-op">
        <span>－</span>
        <span class="p106-op-sub">扣掉宇翔出的錢</span>
      </div>
      <div class="p106-card ${rightCls}">
        ${rightTag}
        <div style="display:flex; align-items:center; gap:8px;">
          ${svgCakeSplit(62, 50)}
          <div style="display:flex; flex-direction:column; gap:3px; font-weight:900; font-size:13.5px; color:#831843;">
            <span>蛋糕 360 元</span>
            <span style="color:#be123c;">宇翔＋姐姐＝2 人平分</span>
          </div>
        </div>
      </div>
      ${
        phase >= 3
          ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">500 － 180</span></div>
             <div class="p106-card is-ok">
               ${svgCoin(40, 40)}
               <span class="p106-tag tag-ok">還剩 ＝ 320 元</span>
             </div>`
          : ""
      }
    `;

    const caps = [
      ["👀 抓出隱藏數字！「宇翔和姐姐兩人出的錢一樣多」就是 ÷ 2，500 元站最左邊！", ""],
      [
        omitParen
          ? "✨ 寫成 500 － 360 ÷ 2 不用括號，一樣先算除法 360 ÷ 2！"
          : "🔴 算式中有減和除，先算右邊的除法 360 ÷ 2！左邊「500 －」照抄不搬家！",
        "",
      ],
      ["蛋糕平分後宇翔出了 180 元，接下來從 500 元扣掉 180 元！", ""],
      ["✅ 500 － 180 ＝ 320 元，宇翔還剩下 320 元！", "is-ok"],
    ];
    return wrapDiagram("② 買生日蛋糕找錢圖解｜「兩人＝÷2」，500 照抄放左邊", stage, caps[phase][0], caps[phase][1]);
  }

  function renderTryDiagram(phase, omitParen) {
    const leftCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
    const leftTag =
      phase === 0
        ? `<span class="p106-tag tag-box">📦 84 個共裝幾袋？</span>`
        : phase === 1
        ? `<span class="p106-tag tag-red">${omitParen ? "除法先算：84 ÷ 6（在左免括號）" : "先算：84 ÷ 6"}</span>`
        : `<span class="p106-tag tag-ok">✅ 共裝 14 袋</span>`;

    const stage = `
      <div class="p106-card ${leftCls}">
        ${leftTag}
        <div style="display:flex; align-items:center; gap:8px;">
          ${svgBunBag("84÷6")}
          <span style="font-size:13.5px;font-weight:900;color:#78350f;">每 6 個裝 1 袋</span>
        </div>
      </div>
      <div class="p106-op">
        <span>－</span>
        <span class="p106-op-sub">賣出 11 袋</span>
      </div>
      <div class="p106-card is-blue">
        ${svgBunBag("11 袋")}
        <span class="p106-tag tag-blue">賣出 11 袋</span>
      </div>
      ${
        phase >= 3
          ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">14 － 11</span></div>
             <div class="p106-card is-ok">
               ${svgBunBag("3 袋")}
               <span class="p106-tag tag-ok">還剩 ＝ 3 袋</span>
             </div>`
          : ""
      }
    `;

    const caps = [
      ["「84 個」還不是袋，不能減「11 袋」！先裝進紙箱算成幾袋 ( 84 ÷ 6 ) 📦！", ""],
      [
        omitParen
          ? "✨ 除法本身要先算，又站在最左邊，直接寫 84 ÷ 6 － 11 就好！"
          : "🔴 同時有除和減，先算左邊的除法 84 ÷ 6 換成袋數！",
        "",
      ],
      ["84 個一共裝成 14 袋，賣出 11 袋後兩邊單位都是「袋」！", ""],
      ["✅ 14 袋 － 11 袋 ＝ 3 袋，還剩下 3 袋小餐包！", "is-ok"],
    ];
    return wrapDiagram("做做看 賣小餐包圖解｜先算 84 ÷ 6 換成幾袋再減", stage, caps[phase][0], caps[phase][1]);
  }

  function renderQ3Diagram(phase) {
    const rightCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
    const rightTag =
      phase === 0
        ? `<span class="p106-tag tag-box">📦 兩班共有幾人？</span>`
        : phase === 1
        ? `<span class="p106-tag tag-red">🚨 必留紅括號：( 24 ＋ 26 )</span>`
        : `<span class="p106-tag tag-ok">✅ 共有 50 人</span>`;

    const stage = `
      <div class="p106-card is-blue">
        ${svgSanta()}
        <span class="p106-tag tag-blue">共摺 300 個</span>
        <span class="p106-op-sub">⬇️ 被分的 300 站左邊！</span>
      </div>
      <div class="p106-op">
        <span>÷</span>
        <span class="p106-op-sub">平分給全員</span>
      </div>
      <div class="p106-card ${rightCls}">
        ${rightTag}
        <div class="p106-boxes-row">
          <div class="p106-mini-group">${svgStudent("#3b82f6", 32, 38)}<span style="font-size:12.5px;font-weight:900;">甲班 24 人</span></div>
          <span style="font-size:18px;font-weight:900;">＋</span>
          <div class="p106-mini-group">${svgStudent("#f59e0b", 32, 38)}<span style="font-size:12.5px;font-weight:900;">乙班 26 人</span></div>
        </div>
      </div>
      ${
        phase >= 3
          ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">300 ÷ 50</span></div>
             <div class="p106-card is-ok">
               ${svgSanta(38, 44)}
               <span class="p106-tag tag-ok">每人 ＝ 6 個</span>
             </div>`
          : ""
      }
    `;

    const caps = [
      ["被平分的「300 個」一定要站最左邊！右邊紙箱要先算「甲乙兩班總人數」📦！（「一、二年級」是故事說明，不是數字喔）", ""],
      ["🚨 想先算加法 ( 24 ＋ 26 ) 再除，紅括號絕對不能省！（漏括號會變成先算 300÷24 除不盡！）", "is-bad"],
      ["兩班共有 50 人一起幫忙摺，再把 300 個平分給這 50 人！", ""],
      ["✅ 300 ÷ 50 ＝ 6 個，平均每人要摺 6 個聖誕老公公！", "is-ok"],
    ];
    return wrapDiagram("③ 摺聖誕老公公圖解｜先算總人數必加紅括號", stage, caps[phase][0], caps[phase][1]);
  }

  function renderQ4Diagram(phase) {
    const leftCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
    const leftTag =
      phase === 0
        ? `<span class="p106-tag tag-box">📦 扣掉破掉剩幾顆？</span>`
        : phase === 1
        ? `<span class="p106-tag tag-red">🚨 就算在左也必留：( 170 － 8 )</span>`
        : `<span class="p106-tag tag-ok">✅ 剩下 162 顆好蛋</span>`;

    const stage = `
      <div class="p106-card ${leftCls}">
        ${leftTag}
        <div style="display:flex; align-items:center; gap:8px;">
          ${svgEggTray(true)}
          <div style="display:flex; flex-direction:column; gap:3px; font-weight:900; font-size:13.5px;">
            <span style="color:#1e293b;">原有 170 顆</span>
            <span style="color:#dc2626;">－ 打破 8 顆</span>
          </div>
        </div>
      </div>
      <div class="p106-op">
        <span>÷</span>
        <span class="p106-op-sub">每 6 顆裝 1 盒</span>
      </div>
      <div class="p106-card is-blue">
        ${svgEggTray(false, 60, 44)}
        <span class="p106-tag tag-blue">每盒 6 顆</span>
      </div>
      ${
        phase >= 3
          ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">162 ÷ 6</span></div>
             <div class="p106-card is-ok">
               ${svgCrate("27 盒", 60, 46)}
               <span class="p106-tag tag-ok">裝成 ＝ 27 盒</span>
             </div>`
          : ""
      }
    `;

    const caps = [
      ["破掉的 8 顆不能賣！先把「剩下的好蛋」裝進左邊神秘紙箱算出來 ( 170 － 8 ) 📦！", ""],
      ["🚨 小心陷阱！減法就算在最左邊，後面有 ÷ 時一定要用紅括號鎖住 ( 170 － 8 )！（漏括號會先算 8÷6！）", "is-bad"],
      ["剩下的好蛋共有 162 顆，接下來每 6 顆裝成一盒！", ""],
      ["✅ 162 ÷ 6 ＝ 27 盒，一共可以裝成 27 盒！", "is-ok"],
    ];
    return wrapDiagram("④ 雞蛋打破裝盒圖解｜減法在左遇除號仍必留括號", stage, caps[phase][0], caps[phase][1]);
  }

  /* ================= 算式比一比（課本 ⑤ + ★ 類似題） ================= */
  const COMPARE_GROUPS = [
    {
      label: "課本 ①",
      same: true,
      conclusion: "✅ 答案相同！因為先除後加減，兩邊都是先算 120 ÷ 4 ＝ 30，括號可以省略！",
      left: {
        expr: "60 ＋ ( 120 ÷ 4 )",
        iconHtml: () => `${svgCrate("60+?", 52, 42)}`,
        step1Label: "① 有括號先算 ( 120 ÷ 4 )",
        step1Solved: "＝ 30（60 ＋ 照抄）",
        step2Label: "② 再算 60 ＋ 30",
        step2Solved: "90",
        pct: 100,
        ansText: "90",
      },
      right: {
        expr: "60 ＋ 120 ÷ 4",
        iconHtml: () => `${svgCrate("60+?", 52, 42)}`,
        step1Label: "① 沒括號先算除法 120 ÷ 4",
        step1Solved: "＝ 30（60 ＋ 照抄）",
        step2Label: "② 再算 60 ＋ 30",
        step2Solved: "90",
        pct: 100,
        ansText: "90",
      },
    },
    {
      label: "課本 ②",
      same: false,
      conclusion: "❌ 答案不相同！左邊先加再除等於 6；右邊沒括號變成先算 48 ÷ 3 ＝ 16，結果變 21！",
      left: {
        expr: "48 ÷ ( 3 ＋ 5 )",
        iconHtml: () => `${svgStudent("#3b82f6", 30, 36)}${svgStudent("#f59e0b", 30, 36)}`,
        step1Label: "① 有括號最大，先算 ( 3 ＋ 5 )",
        step1Solved: "＝ 8（48 ÷ 照抄）",
        step2Label: "② 再算 48 ÷ 8",
        step2Solved: "6",
        pct: 29,
        ansText: "6",
      },
      right: {
        expr: "48 ÷ 3 ＋ 5",
        iconHtml: () => `${svgSanta(34, 42)}${svgCoin(28, 28)}`,
        step1Label: "① 沒括號先算除法 48 ÷ 3",
        step1Solved: "＝ 16",
        step2Label: "② 再算 16 ＋ 5",
        step2Solved: "21",
        pct: 100,
        ansText: "21",
      },
    },
    {
      label: "課本 ③",
      same: false,
      conclusion: "❌ 答案不相同！左邊有括號先減再除得 9；右邊漏括號變成先算 16 ÷ 4 ＝ 4，結果變 48！",
      left: {
        expr: "( 52 － 16 ) ÷ 4",
        iconHtml: () => `${svgEggTray(true, 56, 40)}`,
        step1Label: "① 有括號最大，先算 ( 52 － 16 )",
        step1Solved: "＝ 36",
        step2Label: "② 再算 36 ÷ 4",
        step2Solved: "9",
        pct: 19,
        ansText: "9",
      },
      right: {
        expr: "52 － 16 ÷ 4",
        iconHtml: () => `${svgBill(500).replace("500", "52")}`,
        step1Label: "① 沒括號先算除法 16 ÷ 4",
        step1Solved: "＝ 4（52 － 照抄）",
        step2Label: "② 再算 52 － 4",
        step2Solved: "48",
        pct: 100,
        ansText: "48",
      },
    },
    {
      label: "★ 類似題",
      same: false,
      conclusion: "❌ 答案不相同！左邊先除 630÷30＝21 再減 9 得 12；右邊有括號先減 (30－9)＝21 再除變 30！",
      left: {
        expr: "630 ÷ 30 － 9",
        iconHtml: () => `${svgBunBag("630÷30", 46, 44)}`,
        step1Label: "① 沒括號先算除法 630 ÷ 30",
        step1Solved: "＝ 21",
        step2Label: "② 再算 21 － 9",
        step2Solved: "12",
        pct: 40,
        ansText: "12",
      },
      right: {
        expr: "630 ÷ ( 30 － 9 )",
        iconHtml: () => `${svgCrate("÷(30-9)", 54, 42)}`,
        step1Label: "① 有括號最大，先算 ( 30 － 9 )",
        step1Solved: "＝ 21（630 ÷ 照抄）",
        step2Label: "② 再算 630 ÷ 21",
        step2Solved: "30",
        pct: 100,
        ansText: "30",
      },
    },
  ];

  function renderCompareSideCard(side, title, barClass, underline, solved) {
    const step1Cls = underline ? "is-red" : "";
    const step2Cls = solved ? "is-ok" : "";
    return `
      <div class="p106-cmp-card">
        <div class="p106-cmp-head">
          <div style="display:flex; align-items:center; gap:8px;">
            ${side.iconHtml()}
            <div>
              <div style="font-size:14px; font-weight:900; color:#64748b;">${title}</div>
              <div class="p106-cmp-expr">${side.expr}</div>
            </div>
          </div>
          ${solved ? `<span class="p106-tag tag-ok" style="font-size:18px; padding:4px 12px;">${side.ansText}</span>` : ""}
        </div>
        <div class="p106-flow-step ${step1Cls}">
          <div>${side.step1Label}</div>
          ${solved ? `<div style="margin-top:4px; color:#15803d; font-size:18px; font-weight:900;">${side.step1Solved}</div>` : ""}
        </div>
        <div class="p106-flow-step ${step2Cls}">
          <div>${side.step2Label}</div>
          ${solved ? `<div style="margin-top:4px; color:#15803d; font-size:20px; font-weight:900;">➔ ${side.step2Solved}</div>` : ""}
        </div>
        ${
          solved
            ? `<div class="p106-bar-box">
                 <div style="font-size:13.5px; font-weight:900; color:#475569;">結果大小視覺條（${side.ansText}）</div>
                 <div class="p106-bar-track"><div class="p106-bar-fill ${barClass}" style="width:${side.pct}%;"></div></div>
               </div>`
            : ""
        }
      </div>
    `;
  }

  function renderCompareDiagram({ groupIdx = 0, underline = false, solved = false } = {}) {
    ensureStyles();
    const grp = COMPARE_GROUPS[groupIdx] || COMPARE_GROUPS[0];
    const rightBarCls = grp.same ? "same" : "alt";
    const leftBarCls = grp.same ? "same" : "";
    const stageHtml = `
      <div class="p106-cmp-grid">
        ${renderCompareSideCard(grp.left, "上方算式", leftBarCls, underline, solved)}
        ${renderCompareSideCard(grp.right, "下方算式", rightBarCls, underline, solved)}
      </div>
    `;
    const captionText = solved
      ? grp.conclusion
      : underline
      ? "🔴 先比對紅框！1. 找 (　) → 2. 沒括號找除法 ÷，先算誰一不一樣？"
      : "👀 按「🔴 畫先算底線」先檢查誰要第一個算，再按「⚡ 揭曉」對比結果長條！";
    const captionTone = solved ? (grp.same ? "is-ok" : "is-bad") : "";

    return `
      <div class="p106-wrap">
        <div class="p106-head">
          <span class="p106-head-title">🖼️ 算式比一比圖解｜${grp.label}</span>
          <div class="p106-legend">
            <span class="p106-leg-dot red">🔴 第一步先算</span>
            <span class="p106-leg-dot ok">🟩 算出結果與大小條</span>
          </div>
        </div>
        <div class="p106-stage">${stageHtml}</div>
        <div class="p106-caption ${captionTone}">${captionText}</div>
      </div>
    `;
  }

  function renderWordDiagram({ id, variant = "default", phase = 0, omitParen = false } = {}) {
    ensureStyles();
    const safePhase = Math.max(0, Math.min(3, Number(phase) || 0));
    if (id === "a4_q1") return renderQ1Diagram(variant, safePhase, Boolean(omitParen));
    if (id === "a4_q2") return renderQ2Diagram(safePhase, Boolean(omitParen));
    if (id === "a4_try") return renderTryDiagram(safePhase, Boolean(omitParen));
    if (id === "a4_q3") return renderQ3Diagram(safePhase);
    if (id === "a4_q4") return renderQ4Diagram(safePhase);
    return "";
  }

  window.P110Diagrams = {
    ensureStyles,
    renderWordDiagram,
    renderCompareDiagram,
    COMPARE_GROUPS,
  };
})();
