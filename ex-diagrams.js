(() => {
  "use strict";

  const STYLE_ID = "ex-diagrams-style";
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
      gap: 8px;
    }
    .p106-mini-group {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      padding: 7px 10px;
      border-radius: 12px;
      background: #ffffff;
      border: 2px solid #cbd5e1;
    }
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
  `;

  function ensureStyles() {
    if (typeof document === "undefined" || !document || !document.head) return;
    if (
      document.getElementById("p106-diagrams-style") ||
      document.getElementById("p108-diagrams-style") ||
      document.getElementById("p110-diagrams-style") ||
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
  function svgPaperPack(label = "1 包", w = 44, h = 40) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 56 50" aria-hidden="true">
      <rect x="8" y="10" width="40" height="32" rx="4" fill="#ffffff" stroke="#2563eb" stroke-width="2.2"/>
      <rect x="4" y="6" width="40" height="32" rx="4" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>
      <line x1="10" y1="16" x2="38" y2="16" stroke="#93c5fd" stroke-width="2"/>
      <text x="24" y="31" text-anchor="middle" font-size="11.5" font-weight="900" fill="#1e3a8a">${label}</text>
    </svg>`;
  }

  function svgClothesBag(label = "25 件", w = 48, h = 50) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 60 62" aria-hidden="true">
      <path d="M16 14 L21 6 L39 6 L44 14 L52 20 L50 54 Q50 58 46 58 L14 58 Q10 58 10 54 L8 20 Z"
            fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="19" y="10" width="22" height="5" rx="2" fill="#2563eb"/>
      <path d="M22 26 L26 23 L34 23 L38 26 L42 32 L38 35 L35 33 L35 42 L25 42 L25 33 L22 35 L18 32 Z"
            fill="#ffffff" stroke="#1e40af" stroke-width="1.6" stroke-linejoin="round"/>
      <text x="30" y="54" text-anchor="middle" font-size="11.5" font-weight="900" fill="#1e3a8a">${label}</text>
    </svg>`;
  }

  function svgShirt(w = 40, h = 40) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 56 54" aria-hidden="true">
      <path d="M16 6 L22 11 Q28 14 34 11 L40 6 L52 14 L46 25 L40 21 L40 48 L16 48 L16 21 L10 25 L4 14 Z"
            fill="#fde68a" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
    </svg>`;
  }

  function svgGiftBox(w = 50, h = 50) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 60 60" aria-hidden="true">
      <rect x="10" y="22" width="40" height="32" rx="5" fill="#fecaca" stroke="#dc2626" stroke-width="2.2"/>
      <rect x="7" y="15" width="46" height="10" rx="4" fill="#fca5a5" stroke="#dc2626" stroke-width="2.2"/>
      <rect x="27" y="15" width="6" height="39" fill="#facc15" stroke="#ca8a04" stroke-width="1.2"/>
      <path d="M30 15 Q20 4 17 11 Q17 15 30 15 Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.5"/>
      <path d="M30 15 Q40 4 43 11 Q43 15 30 15 Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.5"/>
    </svg>`;
  }

  function svgGreetingCard(w = 46, h = 44) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 54 50" aria-hidden="true">
      <rect x="6" y="7" width="42" height="36" rx="5" fill="#fef9c3" stroke="#ca8a04" stroke-width="2.2"/>
      <path d="M27 32 C17 25 16 17 22 15 C25 14 27 18 27 18 C27 18 29 14 32 15 C38 17 37 25 27 32 Z"
            fill="#ef4444" stroke="#991b1b" stroke-width="1.4"/>
    </svg>`;
  }

  function svgPerson(color = "#3b82f6", w = 32, h = 38) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 44 50" aria-hidden="true">
      <circle cx="22" cy="14" r="9" fill="#fed7aa" stroke="#9a3412" stroke-width="1.8"/>
      <path d="M8 46 Q8 28 22 28 Q36 28 36 46 Z" fill="${color}" stroke="#1e293b" stroke-width="1.8"/>
    </svg>`;
  }

  function svgOilBottle(kind = "avocado", w = 40, h = 58) {
    const isAvo = kind === "avocado";
    const bodyFill = isAvo ? "#bbf7d0" : "#fef08a";
    const stroke = isAvo ? "#15803d" : "#a16207";
    const cap = isAvo ? "#16a34a" : "#ca8a04";
    const lbl = isAvo ? "酪梨" : "橄欖";
    return `<svg width="${w}" height="${h}" viewBox="0 0 48 68" aria-hidden="true">
      <rect x="18" y="4" width="12" height="8" rx="2" fill="${cap}" stroke="${stroke}" stroke-width="1.8"/>
      <path d="M18 12 L30 12 L36 24 L36 60 Q36 64 31 64 L17 64 Q12 64 12 60 L12 24 Z"
            fill="${bodyFill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="14" y="30" width="20" height="20" rx="3" fill="#ffffff" stroke="${stroke}" stroke-width="1.4"/>
      <text x="24" y="44" text-anchor="middle" font-size="9.5" font-weight="900" fill="${stroke}">${lbl}</text>
    </svg>`;
  }

  function svgBlender(w = 50, h = 60) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 60 72" aria-hidden="true">
      <rect x="17" y="5" width="26" height="6" rx="3" fill="#334155"/>
      <polygon points="15,11 45,11 41,42 19,42" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="13" y="42" width="34" height="24" rx="6" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.2"/>
      <circle cx="30" cy="54" r="5.5" fill="#facc15" stroke="#ffffff" stroke-width="1.6"/>
      <path d="M45 16 Q54 16 53 28 Q53 36 42 36" fill="none" stroke="#1d4ed8" stroke-width="3" stroke-linecap="round"/>
    </svg>`;
  }

  function svgPiggyBank(w = 56, h = 48) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 70 58" aria-hidden="true">
      <ellipse cx="34" cy="32" rx="24" ry="17" fill="#fbcfe8" stroke="#be185d" stroke-width="2.2"/>
      <circle cx="56" cy="31" r="6" fill="#f9a8d4" stroke="#be185d" stroke-width="2"/>
      <rect x="26" y="13" width="14" height="4" rx="2" fill="#831843"/>
      <rect x="20" y="46" width="7" height="8" rx="2" fill="#f9a8d4" stroke="#be185d" stroke-width="1.8"/>
      <rect x="42" y="46" width="7" height="8" rx="2" fill="#f9a8d4" stroke="#be185d" stroke-width="1.8"/>
      <circle cx="48" cy="27" r="2.2" fill="#831843"/>
      <circle cx="33" cy="8" r="6" fill="#facc15" stroke="#b45309" stroke-width="1.8"/>
    </svg>`;
  }

  function svgCoin(w = 34, h = 34) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="17" fill="#facc15" stroke="#b45309" stroke-width="2.5"/>
      <circle cx="20" cy="20" r="12.5" fill="none" stroke="#eab308" stroke-width="1.8"/>
      <text x="20" y="25.5" text-anchor="middle" font-size="16" font-weight="900" fill="#92400e">$</text>
    </svg>`;
  }

  function wrapDiagram(title, stageHtml, captionText, captionTone = "", topBannerHtml = "") {
    return `
      <div class="p106-wrap">
        <div class="p106-head">
          <span class="p106-head-title">🖼️ ${title}</span>
          <div class="p106-legend">
            <span class="p106-leg-dot blue">已知條件</span>
            <span class="p106-leg-dot box">📦 先想這格</span>
            <span class="p106-leg-dot red">🔴 第一步先算</span>
            <span class="p106-leg-dot ok">🟩 算出結果</span>
          </div>
        </div>
        ${topBannerHtml}
        <div class="p106-stage">${stageHtml}</div>
        <div class="p106-caption ${captionTone}">${captionText}</div>
      </div>
    `;
  }

  /* ================= 考卷 5 題逐步互動圖解 ================= */
  function renderExQ1Diagram(phase, omitParen) {
    const leftCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
    const leftTag =
      phase === 0
        ? `<span class="p106-tag tag-box">📦 1 包有幾張？</span>`
        : phase === 1
        ? `<span class="p106-tag tag-red">${omitParen ? "由左而右先算：1000 ÷ 25" : "先算：1000 ÷ 25"}</span>`
        : `<span class="p106-tag tag-ok">✅ 1 包 ＝ 40 張</span>`;

    const stage = `
      <div class="p106-card ${leftCls}">
        ${leftTag}
        <div style="display:flex; align-items:center; gap:8px;">
          ${svgPaperPack("1000張", 54, 46)}
          <div style="display:flex; flex-direction:column; gap:2px; font-weight:900; font-size:13.5px; color:#1e3a8a;">
            <span>1000 張平分裝成 25 包</span>
            <span style="color:#475569;">${phase >= 2 ? "➔ 每包 40 張" : "➔ 先求 1 包幾張"}</span>
          </div>
        </div>
      </div>
      <div class="p106-op">
        <span>×</span>
        <span class="p106-op-sub">進貨 6 包</span>
      </div>
      <div class="p106-card is-blue">
        <span class="p106-tag tag-blue">誠誠書局進貨 6 包</span>
        <div class="p106-boxes-row">
          ${svgPaperPack("40?", 34, 30)}${svgPaperPack("40?", 34, 30)}${svgPaperPack("40?", 34, 30)}
          ${svgPaperPack("40?", 34, 30)}${svgPaperPack("40?", 34, 30)}${svgPaperPack("40?", 34, 30)}
        </div>
      </div>
      ${
        phase >= 3
          ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">40 × 6</span></div>
             <div class="p106-card is-ok">
               ${svgPaperPack("240張", 56, 46)}
               <span class="p106-tag tag-ok">共進貨 ＝ 240 張</span>
             </div>`
          : ""
      }
    `;

    const caps = [
      ["💡 先想：題目給 25 包共 1000 張，書局進貨 6 包！先把「1 包有幾張」放進左邊神秘紙箱 📦！", ""],
      ["🔴 算式 1000 ÷ 25 × 6 只有乘和除、沒有括號，由左而右先算 1000 ÷ 25！", ""],
      ["🟩 算出 1 包有 40 張！接下來書局進貨 6 包，就是 40 × 6！", ""],
      ["✨ 只有乘除在最左邊原本就先算，寫成 1000 ÷ 25 × 6 不用加括號，算完 ＝ 240 張！", "is-ok"],
      ["✅ 40 張 × 6 包 ＝ 240 張，誠誠書局共進貨 240 張圖畫紙！", "is-ok"],
    ];
    return wrapDiagram("① 圖畫紙進貨圖解｜先算 1 包幾張，再乘 6 包", stage, caps[phase][0], caps[phase][1]);
  }

  function renderExQ2Diagram(phase, omitParen) {
    const leftCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
    const leftTag =
      phase === 0
        ? `<span class="p106-tag tag-box">📦 33 袋共有幾件？</span>`
        : phase === 1
        ? `<span class="p106-tag tag-red">${omitParen ? "乘法先算：25 × 33" : "先算：25 × 33"}</span>`
        : `<span class="p106-tag tag-ok">✅ 33 袋 ＝ 825 件</span>`;

    const stage = `
      <div class="p106-card ${leftCls}">
        ${leftTag}
        <div style="display:flex; align-items:center; gap:8px;">
          ${svgClothesBag("25件", 46, 48)}
          <span style="font-size:18px;font-weight:900;">× 33 袋</span>
        </div>
      </div>
      <div class="p106-op">
        <span>＋</span>
        <span class="p106-op-sub">還多出用「加」</span>
      </div>
      <div class="p106-card is-blue">
        ${svgShirt(42, 42)}
        <span class="p106-tag tag-blue">散裝還多出</span>
        <span class="p106-big-num">17 件</span>
      </div>
      ${
        phase >= 3
          ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">825 ＋ 17</span></div>
             <div class="p106-card is-ok">
               ${svgClothesBag("842件", 52, 52)}
               <span class="p106-tag tag-ok">共有成衣 ＝ 842 件</span>
             </div>`
          : ""
      }
    `;

    const caps = [
      ["⚠️ 單位不同：「33 袋」不能直接加「17 件」！先把 33 袋算成總件數，放進左邊神秘紙箱 📦！", ""],
      ["🔴 先算裝袋的件數 25 × 33！同時有乘和加時「先算乘法」，不用加括號！", ""],
      ["🟩 33 袋共有 825 件！再加上多出來的 17 件（看清楚「還多出」是要加回去喔！）。", ""],
      ["✨ 單位都變成「件」了！25 × 33 ＋ 17 ＝ 825 ＋ 17 ＝ 842 件！", "is-ok"],
      ["✅ 825 件 ＋ 17 件 ＝ 842 件，這批成衣共有 842 件！", "is-ok"],
    ];
    return wrapDiagram("② 成衣裝袋圖解｜先算 33 袋幾件，再加多出的 17 件", stage, caps[phase][0], caps[phase][1]);
  }

  function renderExQ3Diagram(phase) {
    const leftCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
    const leftTag =
      phase === 0
        ? `<span class="p106-tag tag-box">📦 禮物＋卡片共幾元？</span>`
        : phase === 1
        ? `<span class="p106-tag tag-red">🚨 必留紅括號：( 754 ＋ 35 )</span>`
        : `<span class="p106-tag tag-ok">✅ 合買總價 ＝ 789 元</span>`;

    const stage = `
      <div class="p106-card ${leftCls}">
        ${leftTag}
        <div style="display:flex; align-items:center; gap:8px;">
          <div style="display:flex; flex-direction:column; align-items:center;">
            ${svgGiftBox(42, 42)}
            <span style="font-size:12.5px;font-weight:900;">禮物 754 元</span>
          </div>
          <span style="font-size:20px;font-weight:900;">＋</span>
          <div style="display:flex; flex-direction:column; align-items:center;">
            ${svgGreetingCard(40, 38)}
            <span style="font-size:12.5px;font-weight:900;">卡片 35 元</span>
          </div>
        </div>
      </div>
      <div class="p106-op">
        <span>÷</span>
        <span class="p106-op-sub">平均分攤</span>
      </div>
      <div class="p106-card is-blue">
        <span class="p106-tag tag-blue">兄妹共 3 人 ＝ ÷ 3</span>
        <div class="p106-boxes-row">
          ${svgPerson("#2563eb", 28, 34)}${svgPerson("#f59e0b", 28, 34)}${svgPerson("#ec4899", 28, 34)}
        </div>
      </div>
      ${
        phase >= 3
          ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">789 ÷ 3</span></div>
             <div class="p106-card is-ok">
               ${svgCoin(40, 40)}
               <span class="p106-tag tag-ok">每人分攤 ＝ 263 元</span>
             </div>`
          : ""
      }
    `;

    const caps = [
      ["👀 抓出隱藏數字！「兄妹共三人合買」沒有寫阿拉伯數字 3，就是要 ÷ 3！先把「共花幾元」裝進左邊紙箱 📦！", ""],
      ["🚨 陷阱警報！想先算加法 ( 754 ＋ 35 ) 再除以 3，就算在最左邊也絕對不能省紅括號！（漏括號會變先算 35÷3）", "is-bad"],
      ["🟩 禮物加卡片一共 789 元，接下來平均分攤給兄妹 3 個人！", ""],
      ["✅ ( 754 ＋ 35 ) ÷ 3 ＝ 789 ÷ 3 ＝ 263 元，括號一定要留著才算得對！", "is-ok"],
      ["✅ 平均一人要分攤 263 元！", "is-ok"],
    ];
    return wrapDiagram("③ 兄妹合買禮物圖解｜「三人＝÷3」，加法在左遇除必加括號", stage, caps[phase][0], caps[phase][1]);
  }

  function renderExQ4Diagram(phase) {
    const rightCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
    const rightTag =
      phase === 0
        ? `<span class="p106-tag tag-box">📦 橄欖油 1 瓶幾元？</span>`
        : phase === 1
        ? `<span class="p106-tag tag-red">先算：( 580 － 130 )</span>`
        : `<span class="p106-tag tag-ok">✅ 橄欖油 ＝ 450 元</span>`;

    const stage = `
      <div class="p106-card is-blue">
        ${svgOilBottle("avocado", 36, 52)}
        <span class="p106-tag tag-blue">酪梨油 1 瓶</span>
        <span class="p106-big-num">580 元</span>
        <span class="p106-op-sub">🔁 580 會用到 2 次！</span>
      </div>
      <div class="p106-op">
        <span>＋</span>
        <span class="p106-op-sub">各買一瓶</span>
      </div>
      <div class="p106-card ${rightCls}">
        ${rightTag}
        <div style="display:flex; align-items:center; gap:8px;">
          ${svgOilBottle("olive", 34, 50)}
          <div style="display:flex; flex-direction:column; gap:4px; font-weight:900; font-size:13px;">
            <div style="background:#dcfce7; border:1.5px solid #16a34a; border-radius:6px; padding:2px 8px; color:#166534;">酪梨油：580 元</div>
            <div style="background:#fef9c3; border:1.5px solid #ca8a04; border-radius:6px; padding:2px 8px; color:#854d0e;">橄欖油：少 130 元</div>
          </div>
        </div>
      </div>
      ${
        phase >= 3
          ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">580 ＋ 450</span></div>
             <div class="p106-card is-ok">
               ${svgCoin(40, 40)}
               <span class="p106-tag tag-ok">共要付 ＝ 1030 元</span>
             </div>`
          : ""
      }
    `;

    const caps = [
      ["💡 題目問「各買一瓶共要付多少元」，需要酪梨油＋橄欖油！先把不知價格的「橄欖油」裝進紙箱 📦！", ""],
      ["🔴 橄欖油比 580 元「便宜 130 元」＝ ( 580 － 130 )，注意原本酪梨油的「580 ＋」還要留在左邊！", ""],
      ["🟩 算出橄欖油一瓶 450 元囉！⚠️ 別算到 450 元就停下來，題目問的是「各買一瓶共要付幾元」！", ""],
      ["✅ 寫成 580 ＋ ( 580 － 130 ) ＝ 580 ＋ 450 ＝ 1030 元（全都是加減時，580＋580－130 雖同值但多一層思考，用括號語意最清楚）！", "is-ok"],
      ["✅ 580 元 ＋ 450 元 ＝ 1030 元，兩瓶各買一瓶共要付 1030 元！", "is-ok"],
    ];
    return wrapDiagram("④ 酪梨油與橄欖油圖解｜580 重複出現，算完橄欖油別忘相加", stage, caps[phase][0], caps[phase][1]);
  }

  function renderExQ5Diagram(phase, omitParen) {
    const rightCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
    const rightTag =
      phase === 0
        ? `<span class="p106-tag tag-box">📦 18 個月共存幾元？</span>`
        : phase === 1
        ? `<span class="p106-tag tag-red">${omitParen ? "乘法先算：250 × 18" : "先算：250 × 18"}</span>`
        : `<span class="p106-tag tag-ok">✅ 已經存了 4500 元</span>`;

    const topBanner = `
      <div style="display:flex; align-items:center; justify-content:center; flex-wrap:wrap; gap:8px; padding:8px 12px; border-radius:12px; background:#eff6ff; border:2px dashed #2563eb; font-size:15.5px; font-weight:900; color:#1e3a8a;">
        <span>🗓️ 隱藏時間換算卡：</span>
        <span style="background:#ffffff; padding:2px 10px; border-radius:8px; border:1.5px solid #93c5fd;">1 年 ＝ 12 個月</span>
        <span>＋</span>
        <span style="background:#ffffff; padding:2px 10px; border-radius:8px; border:1.5px solid #93c5fd;">半年 ＝ 6 個月</span>
        <span>＝</span>
        <span style="background:#fef08a; padding:2px 10px; border-radius:8px; border:1.5px solid #ca8a04; color:#713f12;">一年半 ＝ 18 個月！</span>
      </div>
    `;

    const stage = `
      <div class="p106-card is-blue">
        ${svgBlender(46, 54)}
        <span class="p106-tag tag-blue">果汁機 6000 元</span>
        <span class="p106-op-sub">⬇️ 站左邊不搬家！</span>
      </div>
      <div class="p106-op">
        <span>－</span>
        <span class="p106-op-sub">扣掉已存的錢</span>
      </div>
      <div class="p106-card ${rightCls}">
        ${rightTag}
        <div style="display:flex; align-items:center; gap:8px;">
          ${svgPiggyBank(52, 44)}
          <div style="display:flex; flex-direction:column; gap:2px; font-weight:900; font-size:13.5px; color:#831843;">
            <span>每個月存 250 元</span>
            <span style="color:#be123c;">× 一年半 (18 個月)</span>
          </div>
        </div>
      </div>
      ${
        phase >= 3
          ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">6000 － 4500</span></div>
             <div class="p106-card is-ok">
               ${svgCoin(40, 40)}
               <span class="p106-tag tag-ok">還差 ＝ 1500 元</span>
             </div>`
          : ""
      }
    `;

    const caps = [
      ["🗓️ 先看上方換算卡：「一年半 ＝ 12＋6 ＝ 18 個月」！目標 6000 元放左邊，減掉右邊「18 個月已存幾元」的紙箱 📦！", ""],
      ["🔴 同時有減和乘時「先算乘法」250 × 18！左邊「6000 －」原位照抄，千萬別寫反成 4500 － 6000！", ""],
      ["🟩 智興已經存了 4500 元！接下來用目標 6000 元減掉 4500 元！", ""],
      ["✨ 寫成 6000 － 250 × 18 不用括號一樣先算乘法，6000 － 4500 ＝ 1500 元！", "is-ok"],
      ["✅ 還差 1500 元就能買到這臺果汁機！", "is-ok"],
    ];
    return wrapDiagram("⑤ 存錢買果汁機圖解｜一年半＝18個月，6000站左邊照抄", stage, caps[phase][0], caps[phase][1], topBanner);
  }

  function renderWordDiagram({ id, variant = "default", phase = 0, omitParen = false } = {}) {
    ensureStyles();
    const safePhase = Math.max(0, Math.min(4, Number(phase) || 0));
    if (id === "ex_q1") return renderExQ1Diagram(safePhase, Boolean(omitParen));
    if (id === "ex_q2") return renderExQ2Diagram(safePhase, Boolean(omitParen));
    if (id === "ex_q3") return renderExQ3Diagram(safePhase);
    if (id === "ex_q4") return renderExQ4Diagram(safePhase);
    if (id === "ex_q5") return renderExQ5Diagram(safePhase, Boolean(omitParen));
    return "";
  }

  window.ExDiagrams = {
    ensureStyles,
    renderWordDiagram,
  };
})();
