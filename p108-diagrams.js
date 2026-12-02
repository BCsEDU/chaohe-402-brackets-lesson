(() => {
  "use strict";

  const STYLE_ID = "p108-diagrams-style";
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
    if (document.getElementById("p106-diagrams-style") || document.getElementById(STYLE_ID)) return;
    const styleEl = document.createElement("style");
    styleEl.id = STYLE_ID;
    styleEl.textContent = CSS_TEXT;
    document.head.appendChild(styleEl);
  }

  /* ================= 實物 inline SVG 輔助 ================= */
  function svgTicket(kind, label) {
    const isAdult = kind === "adult";
    const fill = isAdult ? "#fed7aa" : "#bbf7d0";
    const stroke = isAdult ? "#c2410c" : "#15803d";
    const stripe = isAdult ? "#f97316" : "#22c55e";
    const txtColor = isAdult ? "#9a3412" : "#14532d";
    return `<svg width="68" height="46" viewBox="0 0 82 54" aria-hidden="true">
      <rect x="3" y="4" width="76" height="46" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>
      <rect x="3" y="4" width="16" height="46" rx="6" fill="${stripe}" stroke="${stroke}" stroke-width="2"/>
      <line x1="22" y1="9" x2="22" y2="45" stroke="${stroke}" stroke-width="1.8" stroke-dasharray="3 3"/>
      <text x="50" y="23" text-anchor="middle" font-size="11.5" font-weight="900" fill="${txtColor}">${label}</text>
      <text x="50" y="41" text-anchor="middle" font-size="14" font-weight="900" fill="${txtColor}">${isAdult ? "60元" : "30元"}</text>
    </svg>`;
  }

  function svgBill(amount) {
    const is1000 = Number(amount) === 1000;
    const fill = is1000 ? "#dbeafe" : "#ffe4e6";
    const stroke = is1000 ? "#1d4ed8" : "#be123c";
    const inner = is1000 ? "#93c5fd" : "#fda4af";
    const txt = is1000 ? "#1e3a8a" : "#881337";
    return `<svg width="80" height="46" viewBox="0 0 96 54" aria-hidden="true">
      <rect x="3" y="4" width="90" height="46" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>
      <rect x="8" y="9" width="80" height="36" rx="4" fill="none" stroke="${inner}" stroke-width="1.8"/>
      <circle cx="25" cy="27" r="9" fill="${inner}" opacity="0.65"/>
      <text x="60" y="33" text-anchor="middle" font-size="17" font-weight="900" fill="${txt}">${amount}</text>
    </svg>`;
  }

  function svgIceCream(w = 34, h = 54) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 44 68" aria-hidden="true">
      <polygon points="10,30 34,30 22,64" fill="#fbbf24" stroke="#b45309" stroke-width="2" stroke-linejoin="round"/>
      <line x1="15" y1="38" x2="27" y2="46" stroke="#d97706" stroke-width="1.5"/>
      <line x1="29" y1="38" x2="17" y2="46" stroke="#d97706" stroke-width="1.5"/>
      <circle cx="22" cy="22" r="13" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
      <circle cx="22" cy="12" r="9" fill="#fde68a" stroke="#d97706" stroke-width="1.8"/>
      <circle cx="22" cy="5" r="3.5" fill="#ef4444" stroke="#991b1b" stroke-width="1.2"/>
    </svg>`;
  }

  function svgTshirt(w = 48, h = 48) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 60 58" aria-hidden="true">
      <path d="M18 6 L24 11 Q30 14 36 11 L42 6 L56 15 L49 27 L43 23 L43 52 L17 52 L17 23 L11 27 L4 15 Z"
            fill="#60a5fa" stroke="#1e40af" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="30,22 32.5,27.5 38.5,28 34,32 35.5,38 30,35 24.5,38 26,32 21.5,28 27.5,27.5"
               fill="#fde047" stroke="#ca8a04" stroke-width="1.2"/>
    </svg>`;
  }

  function svgBento(w = 56, h = 44) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 70 54" aria-hidden="true">
      <rect x="4" y="6" width="62" height="42" rx="8" fill="#fef3c7" stroke="#92400e" stroke-width="2.2"/>
      <rect x="9" y="11" width="26" height="32" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <circle cx="22" cy="27" r="7" fill="#ef4444" opacity="0.25"/>
      <rect x="38" y="11" width="23" height="15" rx="4" fill="#fb923c" stroke="#c2410c" stroke-width="1.4"/>
      <rect x="38" y="29" width="23" height="14" rx="4" fill="#4ade80" stroke="#15803d" stroke-width="1.4"/>
    </svg>`;
  }

  function svgJuice(w = 34, h = 50) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 42 62" aria-hidden="true">
      <rect x="15" y="3" width="12" height="6" rx="2" fill="#ea580c" stroke="#9a3412" stroke-width="1.6"/>
      <path d="M13 10 L29 10 L34 18 L34 55 Q34 58 30 58 L12 58 Q8 58 8 55 L8 18 Z"
            fill="#fb923c" stroke="#c2410c" stroke-width="2" stroke-linejoin="round"/>
      <rect x="10" y="25" width="22" height="18" rx="3" fill="#fef3c7"/>
      <circle cx="21" cy="34" r="5.5" fill="#f97316"/>
    </svg>`;
  }

  function svgKeychain(w = 42, h = 52) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 50 62" aria-hidden="true">
      <circle cx="25" cy="11" r="7" fill="none" stroke="#64748b" stroke-width="3"/>
      <line x1="25" y1="18" x2="25" y2="25" stroke="#64748b" stroke-width="2.6"/>
      <rect x="11" y="25" width="28" height="32" rx="10" fill="#f472b6" stroke="#9d174d" stroke-width="2.2"/>
      <circle cx="20" cy="38" r="2.2" fill="#1e293b"/>
      <circle cx="30" cy="38" r="2.2" fill="#1e293b"/>
      <path d="M20 45 Q25 49 30 45" fill="none" stroke="#831843" stroke-width="2" stroke-linecap="round"/>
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
            <span class="p106-leg-dot red">乘法／(　) 先算</span>
            <span class="p106-leg-dot ok">算出結果</span>
          </div>
        </div>
        <div class="p106-stage">${stageHtml}</div>
        <div class="p106-caption ${captionTone}">${captionText}</div>
      </div>
    `;
  }

  /* ================= 應用題圖解：P.108–109 五題 ================= */
  function renderQ1_1Diagram(variant, phase, omitParen) {
    const noParenMode = variant === "noparen" || omitParen;
    const rightCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
    const rightTag =
      phase === 0
        ? `<span class="p106-tag tag-box">📦 2 張成人票幾元？</span>`
        : phase === 1
        ? `<span class="p106-tag tag-red">${noParenMode ? "乘法先算：60 × 2（括號可省）" : "先算：( 60 × 2 )"}</span>`
        : `<span class="p106-tag tag-ok">✅ 2 張成人票 ＝ 120 元</span>`;

    const stage = `
      <div class="p106-card is-blue">
        ${svgTicket("student", "學生票")}
        <span class="p106-tag tag-blue">1 張學生票</span>
        <span class="p106-big-num">30 元</span>
      </div>
      <div class="p106-op">
        <span>＋</span>
        <span class="p106-op-sub">再加上</span>
      </div>
      <div class="p106-card ${rightCls}">
        ${rightTag}
        <div class="p106-boxes-row">
          ${svgTicket("adult", "成人票")}
          ${svgTicket("adult", "成人票")}
        </div>
      </div>
      ${
        phase >= 3
          ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">30 ＋ 120</span></div>
             <div class="p106-card is-ok">
               ${svgCoin(40, 40)}
               <span class="p106-tag tag-ok">共付 ＝ 150 元</span>
             </div>`
          : ""
      }
    `;

    const caps = [
      ["1 張學生票 30 元在左邊，加上右邊「2 張成人票幾元」的神秘紙箱 📦！", ""],
      [
        noParenMode
          ? "✨ 乘法天生自帶隱形括號！寫成 30 ＋ 60 × 2 也會先算 60 × 2！"
          : "📦 打開紙箱變 ( 60 × 2 )！當算式裡有加和乘時，要先算乘的部分！",
        "",
      ],
      ["先算出 2 張成人票 ＝ 120 元，再和 1 張學生票 30 元合起來！", ""],
      ["✅ 30 元 ＋ 120 元 ＝ 150 元，爸爸共要付 150 元！", "is-ok"],
    ];
    return wrapDiagram("①(1) 動物園買票圖解｜先算 2 張成人票", stage, caps[phase][0], caps[phase][1]);
  }

  function renderQ1_2Diagram(phase, omitParen) {
    const rightCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
    const rightTag =
      phase === 0
        ? `<span class="p106-tag tag-box">📦 3 個冰淇淋幾元？</span>`
        : phase === 1
        ? `<span class="p106-tag tag-red">${omitParen ? "乘法先算：65 × 3（不需括號）" : "先算：65 × 3"}</span>`
        : `<span class="p106-tag tag-ok">✅ 3 個 ＝ 195 元</span>`;

    const stage = `
      <div class="p106-card is-blue">
        ${svgBill(500)}
        <span class="p106-tag tag-blue">付 500 元鈔票</span>
        <span class="p106-op-sub">⬇️ 站左邊不搬家！</span>
      </div>
      <div class="p106-op">
        <span>－</span>
        <span class="p106-op-sub">扣掉花費</span>
      </div>
      <div class="p106-card ${rightCls}">
        ${rightTag}
        <div class="p106-boxes-row">
          ${repeatHtml(
            3,
            () => `<div class="p106-mini-group">${svgIceCream(30, 48)}<span style="font-size:13px;font-weight:900;">65 元</span></div>`
          )}
        </div>
      </div>
      ${
        phase >= 3
          ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">500 － 195</span></div>
             <div class="p106-card is-ok">
               ${svgCoin(40, 40)}
               <span class="p106-tag tag-ok">找回 ＝ 305 元</span>
             </div>`
          : ""
      }
    `;

    const caps = [
      ["付出去的「500 元鈔票」一定要站最左邊！右邊紙箱裝著「3 個冰淇淋共幾元」📦！", ""],
      [
        omitParen
          ? "✨ 寫成 500 － 65 × 3 不用括號，一樣會先算乘法 65 × 3！"
          : "🔴 算式中有減和乘，先算右邊的乘法 65 × 3！左邊「500 －」照抄不搬家！",
        "",
      ],
      ["3 個冰淇淋共花了 195 元，再用 500 元減掉 195 元！", ""],
      ["✅ 500 － 195 ＝ 305 元，會找回 305 元！", "is-ok"],
    ];
    return wrapDiagram("①(2) 冰淇淋找錢圖解｜付 500 元站左邊，先算乘法", stage, caps[phase][0], caps[phase][1]);
  }

  function renderTryDiagram(phase, omitParen) {
    const rightCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
    const rightTag =
      phase === 0
        ? `<span class="p106-tag tag-box">📦 3 件 T 恤幾元？</span>`
        : phase === 1
        ? `<span class="p106-tag tag-red">${omitParen ? "乘法先算：249 × 3（不需括號）" : "先算：249 × 3"}</span>`
        : `<span class="p106-tag tag-ok">✅ 3 件 ＝ 747 元</span>`;

    const stage = `
      <div class="p106-card is-blue">
        ${svgBill(1000)}
        <span class="p106-tag tag-blue">付 1000 元鈔票</span>
        <span class="p106-op-sub">⬇️ 站左邊不搬家！</span>
      </div>
      <div class="p106-op">
        <span>－</span>
        <span class="p106-op-sub">扣掉衣服</span>
      </div>
      <div class="p106-card ${rightCls}">
        ${rightTag}
        <div class="p106-boxes-row">
          ${repeatHtml(
            3,
            () => `<div class="p106-mini-group">${svgTshirt(42, 42)}<span style="font-size:13px;font-weight:900;">249 元</span></div>`
          )}
        </div>
      </div>
      ${
        phase >= 3
          ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">1000 － 747</span></div>
             <div class="p106-card is-ok">
               ${svgCoin(40, 40)}
               <span class="p106-tag tag-ok">找回 ＝ 253 元</span>
             </div>`
          : ""
      }
    `;

    const caps = [
      ["付出去的「1000 元鈔票」站最左邊！右邊紙箱裝著「3 件紀念 T 恤共幾元」📦！", ""],
      [
        omitParen
          ? "✨ 寫成 1000 － 249 × 3 不用括號，一樣先算乘法 249 × 3！"
          : "🔴 同時有減和乘，先算乘法 249 × 3！左邊「1000 －」要原位照抄！",
        "",
      ],
      ["3 件紀念 T 恤共花 747 元，接下來用 1000 － 747 找錢！", ""],
      ["✅ 1000 － 747 ＝ 253 元，可以找回 253 元！", "is-ok"],
    ];
    return wrapDiagram("做做看 紀念 T 恤圖解｜1000 元站左邊，先算乘法", stage, caps[phase][0], caps[phase][1]);
  }

  function renderQ1_3Diagram(variant, phase, omitParen) {
    if (variant === "nini") {
      // 妮妮：湊套餐 (85 ＋ 30) × 3
      const comboCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
      const comboTag =
        phase === 0
          ? `<span class="p106-tag tag-box">📦 1 份套餐幾元？</span>`
          : phase === 1
          ? `<span class="p106-tag tag-red">先算：( 85 ＋ 30 )</span>`
          : `<span class="p106-tag tag-ok">✅ 1 份 ＝ 115 元</span>`;

      const stage = `
        <div class="p106-card ${comboCls}">
          ${comboTag}
          <div style="display:flex; align-items:center; gap:8px;">
            <div style="display:flex; flex-direction:column; align-items:center;">
              ${svgBento(50, 38)}
              <span style="font-size:13px;font-weight:900;">便當 85 元</span>
            </div>
            <span style="font-size:20px;font-weight:900;">＋</span>
            <div style="display:flex; flex-direction:column; align-items:center;">
              ${svgJuice(30, 42)}
              <span style="font-size:13px;font-weight:900;">果汁 30 元</span>
            </div>
          </div>
          <span class="p106-op-sub">🍱＋🧃 裝成第 1 組套餐</span>
        </div>
        <div class="p106-op">
          <span>×</span>
          <span class="p106-op-sub">買了 3 組</span>
        </div>
        <div class="p106-card is-blue">
          <span class="p106-tag tag-blue">一模一樣共有 3 組</span>
          <div class="p106-boxes-row">
            ${repeatHtml(
              3,
              (i) => `<div class="p106-mini-group ${phase >= 2 ? "is-ok" : ""}">
                <span style="font-size:12px;font-weight:900;">第 ${i + 1} 組</span>
                <div style="display:flex;align-items:center;gap:2px;">${svgBento(34, 26)}${svgJuice(20, 28)}</div>
                ${phase >= 2 ? `<span style="font-size:12.5px;font-weight:900;color:#15803d;">115 元</span>` : ""}
              </div>`
            )}
          </div>
        </div>
        ${
          phase >= 3
            ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">115 × 3</span></div>
               <div class="p106-card is-ok">
                 ${svgCoin(40, 40)}
                 <span class="p106-tag tag-ok">共花 ＝ 345 元</span>
               </div>`
            : ""
        }
      `;
      const caps = [
        ["妮妮把「1 個便當 ＋ 1 瓶果汁」先配成一套，裝進神秘紙箱 📦，再買 3 組！", ""],
        ["🚨 想先算加法 ( 85 ＋ 30 ) 再乘以 3，括號絕對不能省！（拿掉會變成只買 1 個便當＋3 瓶果汁）", "is-bad"],
        ["1 份便當加果汁組合是 115 元，買 3 份就是 115 × 3！", ""],
        ["✅ 115 元 × 3 ＝ 345 元，一共花了 345 元！", "is-ok"],
      ];
      return wrapDiagram("①(3) 便當與果汁圖解｜妮妮先配「1 份套餐」", stage, caps[phase][0], caps[phase][1]);
    }

    // 奇奇：分開算 (85 × 3) ＋ (30 × 3)
    const leftCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
    const rightCls = leftCls;
    const leftTag =
      phase === 0
        ? `<span class="p106-tag tag-box">📦 3 個便當幾元？</span>`
        : phase === 1
        ? `<span class="p106-tag tag-red">${omitParen ? "乘法先算：85 × 3" : "先算：( 85 × 3 )"}</span>`
        : `<span class="p106-tag tag-ok">✅ 3 個便當 ＝ 255 元</span>`;
    const rightTag =
      phase === 0
        ? `<span class="p106-tag tag-box">📦 3 瓶果汁幾元？</span>`
        : phase === 1
        ? `<span class="p106-tag tag-red">${omitParen ? "乘法先算：30 × 3" : "先算：( 30 × 3 )"}</span>`
        : `<span class="p106-tag tag-ok">✅ 3 瓶果汁 ＝ 90 元</span>`;

    const stage = `
      <div class="p106-card ${leftCls}">
        ${leftTag}
        <div class="p106-boxes-row">
          ${repeatHtml(3, () => `<div class="p106-mini-group">${svgBento(42, 32)}<span style="font-size:12.5px;font-weight:900;">85元</span></div>`)}
        </div>
      </div>
      <div class="p106-op">
        <span>＋</span>
        <span class="p106-op-sub">分開算再相加</span>
      </div>
      <div class="p106-card ${rightCls}">
        ${rightTag}
        <div class="p106-boxes-row">
          ${repeatHtml(3, () => `<div class="p106-mini-group">${svgJuice(28, 40)}<span style="font-size:12.5px;font-weight:900;">30元</span></div>`)}
        </div>
      </div>
      ${
        phase >= 3
          ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">255 ＋ 90</span></div>
             <div class="p106-card is-ok">
               ${svgCoin(40, 40)}
               <span class="p106-tag tag-ok">共花 ＝ 345 元</span>
             </div>`
          : ""
      }
    `;

    const caps = [
      ["奇奇各買各的！左邊紙箱算「3 個便當幾元」，右邊紙箱算「3 瓶果汁幾元」📦！", ""],
      [
        omitParen
          ? "✂️ 括號拆掉寫成 85 × 3 ＋ 30 × 3！因為先乘後加減，兩邊乘法本來就會先算！"
          : "📦 打開兩個紙箱：( 85 × 3 ) ＋ ( 30 × 3 )，因為都是先乘後加，這兩個括號都可以省略！",
        "",
      ],
      ["3 個便當是 255 元，3 瓶果汁是 90 元，再把它們加起來！", ""],
      ["✅ 255 元 ＋ 90 元 ＝ 345 元，一共花了 345 元！", "is-ok"],
    ];
    return wrapDiagram("①(3) 便當與果汁圖解｜奇奇「分開算再加起來」", stage, caps[phase][0], caps[phase][1]);
  }

  function renderQ1_4Diagram(variant, phase, omitParen) {
    if (variant === "total") {
      // 另法：69 × 4 － 54 × 4
      const boxCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
      const leftTag =
        phase === 0
          ? `<span class="p106-tag tag-box">📦 原價 4 個幾元？</span>`
          : phase === 1
          ? `<span class="p106-tag tag-red">${omitParen ? "乘法先算：69 × 4" : "先算：( 69 × 4 )"}</span>`
          : `<span class="p106-tag tag-ok">✅ 原價 ＝ 276 元</span>`;
      const rightTag =
        phase === 0
          ? `<span class="p106-tag tag-box">📦 特價 4 個幾元？</span>`
          : phase === 1
          ? `<span class="p106-tag tag-red">${omitParen ? "乘法先算：54 × 4" : "先算：( 54 × 4 )"}</span>`
          : `<span class="p106-tag tag-ok">✅ 特價 ＝ 216 元</span>`;

      const stage = `
        <div class="p106-card ${boxCls}">
          ${leftTag}
          <div class="p106-boxes-row">
            ${repeatHtml(4, () => `<div class="p106-mini-group">${svgKeychain(30, 38)}<span style="font-size:12px;font-weight:900;">原 69</span></div>`)}
          </div>
        </div>
        <div class="p106-op">
          <span>－</span>
          <span class="p106-op-sub">相差多少</span>
        </div>
        <div class="p106-card ${boxCls}">
          ${rightTag}
          <div class="p106-boxes-row">
            ${repeatHtml(4, () => `<div class="p106-mini-group">${svgKeychain(30, 38)}<span style="font-size:12px;font-weight:900;color:#be123c;">特 54</span></div>`)}
          </div>
        </div>
        ${
          phase >= 3
            ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">276 － 216</span></div>
               <div class="p106-card is-ok">
                 ${svgCoin(40, 40)}
                 <span class="p106-tag tag-ok">共省 ＝ 60 元</span>
               </div>`
            : ""
        }
      `;
      const caps = [
        ["分別算出「原價 4 個要幾元」減掉「特價 4 個只要幾元」📦！", ""],
        [
          omitParen
            ? "✂️ 寫成 69 × 4 － 54 × 4 不用括號，一樣會先算兩邊的乘法再相減！"
            : "🔴 先算兩邊乘法 ( 69 × 4 ) 與 ( 54 × 4 )，括號都可以省略！",
          "",
        ],
        ["原價 4 個要 276 元，特價 4 個只要 216 元！", ""],
        ["✅ 276 － 216 ＝ 60 元，一共省了 60 元！", "is-ok"],
      ];
      return wrapDiagram("①(4) 鑰匙圈特價圖解｜分開算總價再相減", stage, caps[phase][0], caps[phase][1]);
    }

    // 課本做法：先算 1 個省幾元 (69 － 54) × 4
    const leftCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
    const leftTag =
      phase === 0
        ? `<span class="p106-tag tag-box">📦 1 個省幾元？</span>`
        : phase === 1
        ? `<span class="p106-tag tag-red">先算：( 69 － 54 )</span>`
        : `<span class="p106-tag tag-ok">✅ 1 個省 15 元</span>`;

    const stage = `
      <div class="p106-card ${leftCls}">
        ${leftTag}
        <div style="display:flex; align-items:center; gap:10px;">
          ${svgKeychain(40, 50)}
          <div style="display:flex; flex-direction:column; gap:4px; font-weight:900; font-size:15px;">
            <span style="color:#64748b; text-decoration:line-through;">原價 69 元</span>
            <span style="color:#be123c; font-size:18px;">特價 54 元</span>
          </div>
        </div>
      </div>
      <div class="p106-op">
        <span>×</span>
        <span class="p106-op-sub">買了 4 個</span>
      </div>
      <div class="p106-card is-blue">
        <span class="p106-tag tag-blue">一共買 4 個鑰匙圈</span>
        <div class="p106-boxes-row">
          ${repeatHtml(
            4,
            () => `<div class="p106-mini-group ${phase >= 2 ? "is-ok" : ""}">
              ${svgKeychain(30, 38)}
              ${phase >= 2 ? `<span style="font-size:12.5px;font-weight:900;color:#15803d;">省 15 元</span>` : ""}
            </div>`
          )}
        </div>
      </div>
      ${
        phase >= 3
          ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">15 × 4</span></div>
             <div class="p106-card is-ok">
               ${svgCoin(40, 40)}
               <span class="p106-tag tag-ok">共省 ＝ 60 元</span>
             </div>`
          : ""
      }
    `;

    const caps = [
      ["先算「買 1 個省幾元」（放進紙箱 📦），品妍買了 4 個再乘以 4！", ""],
      ["🚨 想先算減法 ( 69 － 54 ) 再乘以 4，括號絕對不能省！（不加括號會變成只扣掉特價 4 次）", "is-bad"],
      ["每個鑰匙圈便宜 15 元，買 4 個每個都省 15 元！", ""],
      ["✅ 15 元 × 4 ＝ 60 元，總共省了 60 元！", "is-ok"],
    ];
    return wrapDiagram("①(4) 鑰匙圈特價圖解｜課本寫法：先算 1 個省幾元", stage, caps[phase][0], caps[phase][1]);
  }

  /* ================= 算式比一比（課本 ② + ★ 防呆複習） ================= */
  const COMPARE_GROUPS = [
    {
      label: "課本 ①",
      same: false,
      conclusion: "❌ 答案不相同！左邊每組「20＋3」買 5 組是 115；右邊只有「3×5」沒有加括號變 35！",
      left: {
        expr: "( 20 ＋ 3 ) × 5",
        iconHtml: () => `${svgBento(42, 34)}${svgCoin(30, 30)}`,
        step1Label: "① 有括號最大，先算 ( 20 ＋ 3 )",
        step1Solved: "＝ 每份 23",
        step2Label: "② 再算 23 × 5",
        step2Solved: "115",
        pct: 100,
        ansText: "115",
      },
      right: {
        expr: "20 ＋ 3 × 5",
        iconHtml: () => `${svgBento(42, 34)}${svgIceCream(22, 34)}`,
        step1Label: "① 沒括號先算乘法 3 × 5",
        step1Solved: "＝ 15（20 照抄放左邊）",
        step2Label: "② 再算 20 ＋ 15",
        step2Solved: "35",
        pct: 30,
        ansText: "35",
      },
    },
    {
      label: "課本 ②",
      same: true,
      conclusion: "✅ 答案相同！因為先乘後加減，兩邊都是先算 2 × 42 ＝ 84，括號可以省略！",
      left: {
        expr: "100 － 2 × 42",
        iconHtml: () => `${svgBill(500).replace("500", "100")}`,
        step1Label: "① 沒括號先算乘法 2 × 42",
        step1Solved: "＝ 84（100 － 照抄）",
        step2Label: "② 再算 100 － 84",
        step2Solved: "16",
        pct: 100,
        ansText: "16",
      },
      right: {
        expr: "100 － ( 2 × 42 )",
        iconHtml: () => `${svgBill(500).replace("500", "100")}`,
        step1Label: "① 有括號先算 ( 2 × 42 )",
        step1Solved: "＝ 84（100 － 照抄）",
        step2Label: "② 再算 100 － 84",
        step2Solved: "16",
        pct: 100,
        ansText: "16",
      },
    },
    {
      label: "課本 ③",
      same: false,
      conclusion: "❌ 答案不相同！左邊先減後乘等於 64；右邊沒括號先算 18 × 2 ＝ 36，只剩 14！",
      left: {
        expr: "( 50 － 18 ) × 2",
        iconHtml: () => `${svgKeychain(30, 38)}${svgKeychain(30, 38)}`,
        step1Label: "① 有括號最大，先算 ( 50 － 18 )",
        step1Solved: "＝ 32",
        step2Label: "② 再算 32 × 2",
        step2Solved: "64",
        pct: 100,
        ansText: "64",
      },
      right: {
        expr: "50 － 18 × 2",
        iconHtml: () => `${svgCoin(32, 32)}${svgKeychain(28, 36)}`,
        step1Label: "① 沒括號先算乘法 18 × 2",
        step1Solved: "＝ 36（50 － 照抄）",
        step2Label: "② 再算 50 － 36",
        step2Solved: "14",
        pct: 22,
        ansText: "14",
      },
    },
    {
      label: "★ 防呆複習",
      same: false,
      conclusion: "❌ 答案不相同！左邊「只有乘除、沒括號」要由左而右先算 48÷3＝16；可不能誤先算 3×2！",
      left: {
        expr: "48 ÷ 3 × 2",
        iconHtml: () => `${svgTicket("student", "只有乘除")}`,
        step1Label: "① 只有乘和除，由左而右先算 48 ÷ 3",
        step1Solved: "＝ 16",
        step2Label: "② 再算 16 × 2",
        step2Solved: "32",
        pct: 100,
        ansText: "32",
      },
      right: {
        expr: "48 ÷ ( 3 × 2 )",
        iconHtml: () => `${svgTicket("adult", "有括號")}`,
        step1Label: "① 有括號要先算 ( 3 × 2 )",
        step1Solved: "＝ 6（48 ÷ 照抄）",
        step2Label: "② 再算 48 ÷ 6",
        step2Solved: "8",
        pct: 25,
        ansText: "8",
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
      ? "🔴 先比對紅框！1. 找 (　) → 2. 沒括號找乘法 ×（只有乘除由左而右），先算誰一不一樣？"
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
    if (id === "a3_q1_1") return renderQ1_1Diagram(variant, safePhase, Boolean(omitParen));
    if (id === "a3_q1_2") return renderQ1_2Diagram(safePhase, Boolean(omitParen));
    if (id === "a3_try") return renderTryDiagram(safePhase, Boolean(omitParen));
    if (id === "a3_q1_3") return renderQ1_3Diagram(variant, safePhase, Boolean(omitParen));
    if (id === "a3_q1_4") return renderQ1_4Diagram(variant, safePhase, Boolean(omitParen));
    return "";
  }

  window.P108Diagrams = {
    ensureStyles,
    renderWordDiagram,
    renderCompareDiagram,
    COMPARE_GROUPS,
  };
})();
