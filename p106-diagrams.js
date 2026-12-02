(() => {
  "use strict";

  const STYLE_ID = "p106-diagrams-style";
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
    .p106-card.is-blue {
      background: #eff6ff;
      border-color: #2563eb;
    }
    .p106-card.is-box {
      background: #fef3c7;
      border: 3px dashed #d97706;
    }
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
    .p106-card.is-dim {
      opacity: 0.45;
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

    .p106-grid-pencils {
      display: grid;
      grid-template-columns: repeat(6, auto);
      gap: 3px 4px;
      padding: 6px 8px;
      background: #ffffff;
      border: 1.5px solid #cbd5e1;
      border-radius: 10px;
    }
    .p106-boxes-row {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 10px;
    }
    .p106-groups-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(112px, 1fr));
      gap: 8px;
    }
    .p106-groups-grid.four-col {
      grid-template-columns: repeat(4, minmax(110px, 1fr));
    }
    .p106-mini-group {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      padding: 7px 8px;
      border-radius: 12px;
      background: #ffffff;
      border: 2px solid #cbd5e1;
    }
    .p106-mini-group.is-box {
      background: #fef3c7;
      border: 2.5px dashed #d97706;
    }
    .p106-mini-group.is-red {
      background: #fef2f2;
      border: 2.5px solid #dc2626;
      box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.14);
    }
    .p106-mini-group.is-ok {
      background: #f0fdf4;
      border: 2.5px solid #16a34a;
    }
    .p106-mini-group.is-dim {
      opacity: 0.48;
    }
    .p106-kids-row {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 2px;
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
    .p106-caption.is-ok {
      background: #f0fdf4;
      border-color: #86efac;
      color: #14532d;
    }
    .p106-caption.is-bad {
      background: #fff1f2;
      border-color: #fda4af;
      color: #9f1239;
    }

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
    .p106-flow-step.is-red {
      background: #fef2f2;
      border: 2.5px solid #dc2626;
      color: #991b1b;
    }
    .p106-flow-step.is-ok {
      background: #f0fdf4;
      border: 2px solid #86efac;
      color: #14532d;
    }
    .p106-bar-box {
      margin-top: 2px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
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
    .p106-bar-fill.alt {
      background: #dc2626;
    }
    .p106-bar-fill.same {
      background: #16a34a;
    }

    @media (max-width: 820px) {
      .p106-groups-grid,
      .p106-groups-grid.four-col {
        grid-template-columns: repeat(2, minmax(110px, 1fr));
      }
      .p106-cmp-grid {
        grid-template-columns: 1fr;
      }
    }
  `;

  function ensureStyles() {
    if (typeof document === "undefined" || !document || !document.head) return;
    if (document.getElementById(STYLE_ID)) return;
    const styleEl = document.createElement("style");
    styleEl.id = STYLE_ID;
    styleEl.textContent = CSS_TEXT;
    document.head.appendChild(styleEl);
  }

  /* ================= 具體實物 SVG 繪圖輔助 ================= */
  function svgPencil(w = 13, h = 40) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 18 54" aria-hidden="true">
      <rect x="4" y="2" width="10" height="7" rx="2.5" fill="#f472b6" stroke="#be185d" stroke-width="1.3"/>
      <rect x="4" y="8" width="10" height="4" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
      <rect x="4" y="12" width="10" height="28" fill="#facc15" stroke="#ca8a04" stroke-width="1.3"/>
      <line x1="9" y1="12" x2="9" y2="40" stroke="#eab308" stroke-width="1.2"/>
      <polygon points="4,40 14,40 9,52" fill="#fed7aa" stroke="#c2410c" stroke-width="1.2"/>
      <polygon points="7,47 11,47 9,52" fill="#1e293b"/>
    </svg>`;
  }

  function svgPaperStack(w = 66, h = 50) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 80 60" aria-hidden="true">
      <rect x="10" y="24" width="58" height="28" rx="4" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
      <rect x="14" y="18" width="58" height="28" rx="4" fill="#4ade80" stroke="#15803d" stroke-width="2"/>
      <rect x="18" y="12" width="58" height="28" rx="4" fill="#facc15" stroke="#a16207" stroke-width="2"/>
      <rect x="6" y="6" width="58" height="28" rx="4" fill="#fb7185" stroke="#be123c" stroke-width="2"/>
      <line x1="14" y1="15" x2="54" y2="15" stroke="#ffe4e6" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
  }

  function svgKid(w = 22, h = 22) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 28 28" aria-hidden="true">
      <circle cx="14" cy="14" r="12.5" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>
      <path d="M3.5 11 C5 3.5 23 3.5 24.5 11 C21 8.5 16 7.5 14 7.5 C12 7.5 7 8.5 3.5 11 Z" fill="#1e3a8a"/>
      <circle cx="10" cy="14" r="1.5" fill="#1e293b"/>
      <circle cx="18" cy="14" r="1.5" fill="#1e293b"/>
      <path d="M10.5 18.5 Q14 21.5 17.5 18.5" fill="none" stroke="#b91c1c" stroke-width="1.7" stroke-linecap="round"/>
    </svg>`;
  }

  function svgBattery(w = 24, h = 38) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 32 50" aria-hidden="true">
      <rect x="10" y="2" width="12" height="5" rx="1.5" fill="#94a3b8" stroke="#475569" stroke-width="1.4"/>
      <rect x="4" y="7" width="24" height="40" rx="4.5" fill="#fef08a" stroke="#15803d" stroke-width="2"/>
      <rect x="4" y="7" width="24" height="20" rx="4" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
      <line x1="16" y1="12" x2="16" y2="21" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="11.5" y1="16.5" x2="20.5" y2="16.5" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`;
  }

  function svgTanghulu(w = 24, h = 66) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 32 88" aria-hidden="true">
      <line x1="16" y1="8" x2="16" y2="85" stroke="#a16207" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="16" cy="12" r="7" fill="#ef4444" stroke="#991b1b" stroke-width="1.4"/>
      <circle cx="16" cy="25" r="7" fill="#ef4444" stroke="#991b1b" stroke-width="1.4"/>
      <circle cx="16" cy="38" r="7" fill="#ef4444" stroke="#991b1b" stroke-width="1.4"/>
      <circle cx="16" cy="51" r="7" fill="#ef4444" stroke="#991b1b" stroke-width="1.4"/>
      <circle cx="16" cy="64" r="7" fill="#ef4444" stroke="#991b1b" stroke-width="1.4"/>
      <circle cx="13.5" cy="9.5" r="1.6" fill="#fecaca"/>
      <circle cx="13.5" cy="22.5" r="1.6" fill="#fecaca"/>
      <circle cx="13.5" cy="35.5" r="1.6" fill="#fecaca"/>
      <circle cx="13.5" cy="48.5" r="1.6" fill="#fecaca"/>
      <circle cx="13.5" cy="61.5" r="1.6" fill="#fecaca"/>
    </svg>`;
  }

  function svgTomatoBasket(w = 70, h = 52) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 90 66" aria-hidden="true">
      <circle cx="24" cy="22" r="11" fill="#ef4444" stroke="#991b1b" stroke-width="1.8"/>
      <circle cx="44" cy="18" r="11" fill="#dc2626" stroke="#991b1b" stroke-width="1.8"/>
      <circle cx="64" cy="22" r="11" fill="#ef4444" stroke="#991b1b" stroke-width="1.8"/>
      <circle cx="34" cy="28" r="11" fill="#f87171" stroke="#991b1b" stroke-width="1.8"/>
      <circle cx="55" cy="28" r="11" fill="#ef4444" stroke="#991b1b" stroke-width="1.8"/>
      <path d="M10 30 L80 30 L70 58 L20 58 Z" fill="#d97706" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="15" y1="40" x2="75" y2="40" stroke="#92400e" stroke-width="2"/>
      <line x1="18" y1="49" x2="72" y2="49" stroke="#92400e" stroke-width="2"/>
    </svg>`;
  }

  function svgSticker(w = 48, h = 40) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 60 50" aria-hidden="true">
      <rect x="6" y="10" width="44" height="34" rx="6" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
      <rect x="12" y="5" width="44" height="34" rx="6" fill="#fde047" stroke="#a16207" stroke-width="2"/>
      <polygon points="34,11 37,19 45,19 39,24 41,32 34,27 27,32 29,24 23,19 31,19" fill="#f97316" stroke="#c2410c" stroke-width="1.4"/>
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
            <span class="p106-leg-dot blue">已知總量</span>
            <span class="p106-leg-dot box">📦 先想這格</span>
            <span class="p106-leg-dot red">(　) 先算</span>
            <span class="p106-leg-dot ok">算出結果</span>
          </div>
        </div>
        <div class="p106-stage">${stageHtml}</div>
        <div class="p106-caption ${captionTone}">${captionText}</div>
      </div>
    `;
  }

  /* ================= 應用題圖解：題 3 ~ 題 5 ================= */
  function renderQ3Diagram(variant, phase, omitParen) {
    const pencils12 = `<div class="p106-grid-pencils">${repeatHtml(12, () => svgPencil(12, 36))}</div>`;

    if (variant === "nini") {
      // 妮妮：144 ÷ ( 12 × 2 )
      const rightCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
      const rightTag =
        phase === 0
          ? `<span class="p106-tag tag-box">📦 2 打共幾枝？</span>`
          : phase === 1
          ? `<span class="p106-tag tag-red">先算：( 12 × 2 )</span>`
          : `<span class="p106-tag tag-ok">✅ 2 打共 24 枝</span>`;

      const stage = `
        <div class="p106-card is-blue">
          ${svgCoin(42, 42)}
          <span class="p106-tag tag-blue">要平分的總價</span>
          <span class="p106-big-num">144 元</span>
        </div>
        <div class="p106-op">
          <span>÷</span>
          <span class="p106-op-sub">平分給幾枝</span>
        </div>
        <div class="p106-card ${rightCls}">
          ${rightTag}
          <div class="p106-boxes-row">
            <div style="display:flex; flex-direction:column; align-items:center; gap:4px;">
              ${pencils12}
              <span class="p106-tag tag-slate">第 1 打（12 枝）</span>
            </div>
            <div style="display:flex; flex-direction:column; align-items:center; gap:4px;">
              ${pencils12}
              <span class="p106-tag tag-slate">第 2 打（12 枝）</span>
            </div>
          </div>
        </div>
        ${
          phase >= 3
            ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">144 ÷ 24</span></div>
               <div class="p106-card is-ok">
                 ${svgPencil(22, 60)}
                 <span class="p106-tag tag-ok">1 枝 ＝ 6 元</span>
               </div>`
            : ""
        }
      `;

      const caps = [
        ["先把「144 元」放最左邊，除以右邊裝著「2 打共幾枝」的神秘紙箱 📦！", ""],
        ["📦 打開紙箱變紅括號 ( 12 × 2 )！因為紙箱在右邊，一定要留括號先把 24 枝算出來！", ""],
        ["1 打 12 枝，2 打共有 24 枝！再用 144 元平分給 24 枝。", ""],
        ["✅ 144 元 ÷ 24 枝 ＝ 6 元，每一枝鉛筆要 6 元！", "is-ok"],
      ];
      return wrapDiagram("③ 買鉛筆圖解｜妮妮先算「2 打共幾枝」", stage, caps[phase][0], caps[phase][1]);
    }

    // 奇奇：144 ÷ 2 ÷ 12
    const box1Cls = phase === 0 ? "is-box" : phase === 1 ? "is-red" : "is-ok";
    const box1Tag =
      phase === 0
        ? `<span class="p106-tag tag-box">📦 第 1 打幾元？</span>`
        : phase === 1
        ? `<span class="p106-tag tag-red">${omitParen ? "由左而右先算：144 ÷ 2" : "先算：144 ÷ 2"}</span>`
        : `<span class="p106-tag tag-ok">1 打 ＝ 72 元（12 枝）</span>`;

    const stage = `
      <div class="p106-card is-blue" style="min-width:160px;">
        ${svgCoin(40, 40)}
        <span class="p106-tag tag-blue">共付 144 元</span>
        <span class="p106-op-sub">✂️ 先平分成 2 打</span>
      </div>
      <div class="p106-op"><span>➔</span></div>
      <div class="p106-card ${box1Cls}">
        ${box1Tag}
        ${pencils12}
      </div>
      <div class="p106-card ${phase >= 2 ? "is-dim" : ""}">
        <span class="p106-tag tag-slate">${phase >= 2 ? "第 2 打也是 72 元" : "第 2 打（12 枝）"}</span>
        ${pencils12}
      </div>
      ${
        phase >= 3
          ? `<div class="p106-op"><span>÷ 12 枝</span><span class="p106-op-sub">72 ÷ 12</span></div>
             <div class="p106-card is-ok">
               ${svgPencil(22, 60)}
               <span class="p106-tag tag-ok">1 枝 ＝ 6 元</span>
             </div>`
          : ""
      }
    `;
    const caps = [
      ["奇奇把 144 元直接平分成 2 打，先想第 1 盒「1 打幾元」（紙箱在最左邊 📦）！", ""],
      [
        omitParen
          ? "✂️ 拆掉括號寫成 144 ÷ 2 ÷ 12，由左而右還是先算左邊的 144 ÷ 2！"
          : "📦 打開紙箱先算 144 ÷ 2，算出 1 打幾元再分給 12 枝！",
        "",
      ],
      ["1 打鉛筆是 72 元，裡面剛好有 12 枝，接下來平分給 12 枝！", ""],
      ["✅ 72 元 ÷ 12 枝 ＝ 6 元，一枝鉛筆要 6 元！", "is-ok"],
    ];
    return wrapDiagram("③ 買鉛筆圖解｜奇奇先算「1 打幾元」", stage, caps[phase][0], caps[phase][1]);
  }

  function renderTryDiagram(variant, phase, omitParen) {
    const kidsFive = `<div class="p106-kids-row">${repeatHtml(5, () => svgKid(20, 20))}</div>`;

    if (variant === "totalPeople") {
      // 先算共有幾人：90 ÷ ( 5 × 6 )
      const rightCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
      const rightTag =
        phase === 0
          ? `<span class="p106-tag tag-box">📦 班上共有幾人？</span>`
          : phase === 1
          ? `<span class="p106-tag tag-red">先算：( 5 × 6 )</span>`
          : `<span class="p106-tag tag-ok">✅ 全班共 30 人</span>`;

      const groupsHtml = repeatHtml(
        6,
        (i) => `
          <div class="p106-mini-group">
            <span style="font-size:13px; font-weight:900; color:#334155;">第 ${i + 1} 組（5 人）</span>
            ${kidsFive}
          </div>
        `
      );

      const stage = `
        <div class="p106-card is-blue">
          ${svgPaperStack(64, 48)}
          <span class="p106-tag tag-blue">要平分的色紙</span>
          <span class="p106-big-num">90 張</span>
        </div>
        <div class="p106-op">
          <span>÷</span>
          <span class="p106-op-sub">平分給全班</span>
        </div>
        <div class="p106-card ${rightCls}">
          ${rightTag}
          <div class="p106-groups-grid">${groupsHtml}</div>
        </div>
        ${
          phase >= 3
            ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">90 ÷ 30</span></div>
               <div class="p106-card is-ok">
                 <div style="display:flex; align-items:center; gap:6px;">${svgKid(32, 32)}${svgPaperStack(42, 32)}</div>
                 <span class="p106-tag tag-ok">1 人 ＝ 3 張</span>
               </div>`
            : ""
        }
      `;
      const caps = [
        ["90 張色紙站最左邊，除以右邊「班上共有幾人」的大紙箱 📦！", ""],
        ["📦 打開紙箱變紅括號 ( 5 × 6 )！在右邊一定要用括號先把 6 組共幾人算出來！", ""],
        ["每組 5 人有 6 組，全班共有 30 人！接下來把 90 張色紙平分給 30 人。", ""],
        ["✅ 90 張 ÷ 30 人 ＝ 3 張，一人分到 3 張色紙！", "is-ok"],
      ];
      return wrapDiagram("做做看 分色紙圖解｜先算「班上共有幾人」", stage, caps[phase][0], caps[phase][1]);
    }

    // 先算每組幾張：90 ÷ 6 ÷ 5
    const groupsHtml = repeatHtml(6, (i) => {
      let cls = "";
      let badge = `第 ${i + 1} 組`;
      if (i === 0) {
        if (phase === 0) {
          cls = "is-box";
          badge = "📦 第 1 組幾張？";
        } else if (phase === 1) {
          cls = "is-red";
          badge = omitParen ? "由左先算 90÷6" : "先算：90 ÷ 6";
        } else {
          cls = "is-ok";
          badge = "第 1 組：15 張";
        }
      } else if (phase >= 2) {
        cls = "is-dim";
        badge = `第 ${i + 1} 組：15 張`;
      }
      return `
        <div class="p106-mini-group ${cls}">
          <span style="font-size:12.5px; font-weight:900; color:#1e293b;">${badge}</span>
          ${kidsFive}
        </div>
      `;
    });

    const stage = `
      <div class="p106-card is-blue">
        ${svgPaperStack(64, 48)}
        <span class="p106-tag tag-blue">90 張色紙</span>
        <span class="p106-op-sub">✂️ 先平分給 6 組</span>
      </div>
      <div class="p106-op"><span>➔</span></div>
      <div class="p106-card">
        <span class="p106-tag tag-slate">每組都有 5 個人</span>
        <div class="p106-groups-grid">${groupsHtml}</div>
      </div>
      ${
        phase >= 3
          ? `<div class="p106-op"><span>÷ 5 人</span><span class="p106-op-sub">15 ÷ 5</span></div>
             <div class="p106-card is-ok">
               <div style="display:flex; align-items:center; gap:6px;">${svgKid(32, 32)}${svgPaperStack(42, 32)}</div>
               <span class="p106-tag tag-ok">1 人 ＝ 3 張</span>
             </div>`
          : ""
      }
    `;
    const caps = [
      ["先把 90 張色紙平分給 6 個組，先算出「每組拿到幾張」（紙箱在最左邊 📦）！", ""],
      [
        omitParen
          ? "✂️ 拆掉括號寫成 90 ÷ 6 ÷ 5，沒有括號時由左而右一樣會先算 90 ÷ 6！"
          : "📦 打開紙箱先算 90 ÷ 6，看看每一組能拿到幾張色紙！",
        "",
      ],
      ["每組分到 15 張色紙！再把這 15 張平分給第 1 組裡的 5 個小朋友。", ""],
      ["✅ 15 張 ÷ 5 人 ＝ 3 張，一人分到 3 張色紙！", "is-ok"],
    ];
    return wrapDiagram("做做看 分色紙圖解｜先算「每組分到幾張」", stage, caps[phase][0], caps[phase][1]);
  }

  function renderQ4Diagram(phase) {
    // 240 ÷ ( 48 ÷ 6 )
    const rightCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
    const rightTag =
      phase === 0
        ? `<span class="p106-tag tag-box">📦 48 人每 6 人一組，共編成幾組？</span>`
        : phase === 1
        ? `<span class="p106-tag tag-red">先算：( 48 ÷ 6 )</span>`
        : `<span class="p106-tag tag-ok">✅ 共編成 8 組</span>`;

    const kidsSix = `<div class="p106-kids-row">${repeatHtml(6, () => svgKid(16, 16))}</div>`;
    const groupsHtml = repeatHtml(8, (i) => {
      const grpCls = phase >= 2 ? "is-ok" : "";
      const batBadge =
        phase >= 3
          ? `<div style="display:inline-flex; align-items:center; gap:3px; font-size:13px; font-weight:900; color:#15803d;">${svgBattery(14, 22)} 30 顆</div>`
          : "";
      return `
        <div class="p106-mini-group ${grpCls}">
          <span style="font-size:12.5px; font-weight:900; color:#1e293b;">${phase >= 2 ? `第 ${i + 1} 組` : "6 人一組"}</span>
          ${kidsSix}
          ${batBadge}
        </div>
      `;
    });

    const stage = `
      <div class="p106-card is-blue" style="min-width:155px;">
        <div style="display:flex; gap:4px;">${svgBattery(24, 38)}${svgBattery(24, 38)}${svgBattery(24, 38)}</div>
        <span class="p106-tag tag-blue">要平分的電池</span>
        <span class="p106-big-num">240 顆</span>
      </div>
      <div class="p106-op">
        <span>÷</span>
        <span class="p106-op-sub">平分給每組</span>
      </div>
      <div class="p106-card ${rightCls}">
        ${rightTag}
        <div class="p106-groups-grid four-col">${groupsHtml}</div>
      </div>
      ${
        phase >= 3
          ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">240 ÷ 8</span></div>
             <div class="p106-card is-ok">
               ${svgBattery(30, 46)}
               <span class="p106-tag tag-ok">每組 ＝ 30 顆</span>
             </div>`
          : ""
      }
    `;

    const caps = [
      ["⚠️ 被平分的「240 顆電池」一定站最左邊！右邊紙箱裝著「48 人每 6 人一組，共幾組？」", ""],
      ["📦 打開紙箱變紅括號 ( 48 ÷ 6 )！在右邊一定要留括號，先算出組數才能分電池！", ""],
      ["數一數！48 個小朋友每 6 人圈一團，剛好編成 8 組！", ""],
      ["✅ 240 顆電池 ÷ 8 組 ＝ 30 顆，每一組分到 30 顆電池！", "is-ok"],
    ];
    return wrapDiagram("④ 分電池圖解｜先把小朋友分組，再分電池", stage, caps[phase][0], caps[phase][1]);
  }

  function renderQ5Diagram(variant, phase, omitParen) {
    // ⑤ 糖葫蘆：textbook => 35 × (150 ÷ 5), alt => (150 ÷ 5) × 35
    const isAlt = variant === "alt";
    const boxCls = phase === 0 ? "is-box" : phase >= 2 ? "is-ok" : "is-red";
    const boxTag =
      phase === 0
        ? `<span class="p106-tag tag-box">📦 共串成幾串？</span>`
        : phase === 1
        ? `<span class="p106-tag tag-red">${isAlt && omitParen ? "由左而右先算：150 ÷ 5" : "先算：( 150 ÷ 5 )"}</span>`
        : `<span class="p106-tag tag-ok">✅ 共串成 30 串</span>`;

    const tanghuluVisual = `
      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; justify-content:center;">
        <div style="display:flex; flex-direction:column; align-items:center; gap:3px;">
          ${svgTomatoBasket(68, 50)}
          <span class="p106-tag tag-slate">150 顆番茄</span>
        </div>
        <span style="font-size:18px; font-weight:900; color:#475569;">➔ 每 5 顆一串 ➔</span>
        <div style="display:flex; align-items:center; gap:5px;">
          ${svgTanghulu(22, 60)}${svgTanghulu(22, 60)}${svgTanghulu(22, 60)}
          <span style="font-size:20px; font-weight:900; color:#991b1b;">⋯</span>
          ${svgTanghulu(22, 60)}
        </div>
      </div>
    `;

    const priceCard = `
      <div class="p106-card is-blue" style="min-width:145px;">
        <div style="display:flex; align-items:center; gap:8px;">
          ${svgTanghulu(22, 58)}
          ${svgCoin(34, 34)}
        </div>
        <span class="p106-tag tag-blue">每串賣 35 元</span>
      </div>
    `;

    const boxCard = `
      <div class="p106-card ${boxCls}">
        ${boxTag}
        ${tanghuluVisual}
      </div>
    `;

    const opHtml = `<div class="p106-op"><span>×</span></div>`;
    const pairHtml = isAlt ? `${boxCard}${opHtml}${priceCard}` : `${priceCard}${opHtml}${boxCard}`;

    const stage = `
      ${pairHtml}
      ${
        phase >= 3
          ? `<div class="p106-op"><span>＝</span><span class="p106-op-sub">${isAlt ? "30 × 35" : "35 × 30"}</span></div>
             <div class="p106-card is-ok">
               ${svgCoin(42, 42)}
               <span class="p106-tag tag-ok">共賣 1050 元</span>
             </div>`
          : ""
      }
    `;

    const caps = isAlt
      ? [
          ["另法把「共串成幾串」的紙箱 📦 放最左邊，算出來再乘以每串 35 元！", ""],
          [
            omitParen
              ? "✂️ 拆掉括號寫成 150 ÷ 5 × 35，沒有括號由左而右一樣先算 150 ÷ 5！"
              : "📦 打開紙箱先算 150 ÷ 5，看 150 顆番茄共能串出幾串糖葫蘆！",
            "",
          ],
          ["150 ÷ 5 ＝ 30 串！每串賣 35 元，接下來算 30 × 35。", ""],
          ["✅ 30 串 × 每串 35 元 ＝ 1050 元，共賣得 1050 元！", "is-ok"],
        ]
      : [
          ["課本把「每串 35 元」放最左邊，乘以右邊裝著「共串成幾串」的紙箱 📦！", ""],
          ["📦 打開紙箱變紅括號 ( 150 ÷ 5 )！紙箱在右邊，先用括號把總串數算出來！", ""],
          ["150 顆每 5 顆串一串，共串成 30 串！接下來算 35 × 30。", ""],
          ["✅ 每串 35 元 × 30 串 ＝ 1050 元，全部賣完共賣得 1050 元！", "is-ok"],
        ];

    return wrapDiagram(
      `⑤ 糖葫蘆圖解｜${isAlt ? "另法：串數放左邊" : "課本寫法：單價放左邊"}`,
      stage,
      caps[phase][0],
      caps[phase][1]
    );
  }

  /* ================= 算式比一比（課本 ⑥） ================= */
  const COMPARE_GROUPS = [
    {
      label: "課本 ①",
      same: false,
      conclusion: "❌ 答案不相同！左邊算出「每人 10 張」，右邊算出「每組 40 張」，差了 4 倍！",
      left: {
        expr: "480 ÷ 24 ÷ 2",
        iconHtml: () => `${svgSticker(46, 38)}`,
        step1Label: "① 先算 480 ÷ 24（480 張平分 24 組）",
        step1Solved: "＝ 每組 20 張",
        step2Label: "② 再算 ÷ 2（1 組 2 人平分）",
        step2Solved: "每人 10 張",
        pct: 25,
        ansText: "10",
      },
      right: {
        expr: "480 ÷ ( 24 ÷ 2 )",
        iconHtml: () => `${svgKid(24, 24)}${svgKid(24, 24)}`,
        step1Label: "① 先算 ( 24 ÷ 2 )（24 人每 2 人一組）",
        step1Solved: "＝ 變成 12 組",
        step2Label: "② 再算 480 ÷ 12（480 張分給 12 組）",
        step2Solved: "每組 40 張",
        pct: 100,
        ansText: "40",
      },
    },
    {
      label: "課本 ②",
      same: false,
      conclusion: "❌ 答案不相同！右邊漏掉括號變成「先除以 12 再乘 4」，金額差了 16 倍（20 元 ≠ 320 元）！",
      left: {
        expr: "960 ÷ ( 12 × 4 )",
        iconHtml: () => `${svgPencil(16, 42)}${svgCoin(34, 34)}`,
        step1Label: "① 先算 ( 12 × 4 )（4 盒共幾枝）",
        step1Solved: "＝ 共有 48 枝",
        step2Label: "② 再算 960 ÷ 48（960 元分給 48 枝）",
        step2Solved: "每枝 20 元",
        pct: 8,
        ansText: "20",
      },
      right: {
        expr: "960 ÷ 12 × 4",
        iconHtml: () => `${svgCoin(34, 34)}${svgCoin(34, 34)}`,
        step1Label: "① 先算 960 ÷ 12（1 份 12 個共 960 元）",
        step1Solved: "＝ 1 個 80 元",
        step2Label: "② 再算 × 4（又多買 4 個的錢）",
        step2Solved: "共花 320 元",
        pct: 100,
        ansText: "320",
      },
    },
    {
      label: "★ 反例 ①",
      same: true,
      conclusion: "✅ 答案相同！兩邊第一步都是先算最左邊的 480 ÷ 24 ＝ 20，再除以 2，長條完全一樣長！",
      left: {
        expr: "( 480 ÷ 24 ) ÷ 2",
        iconHtml: () => `${svgSticker(46, 38)}`,
        step1Label: "① 先算括號 ( 480 ÷ 24 )",
        step1Solved: "＝ 每組 20 張",
        step2Label: "② 再算 20 ÷ 2",
        step2Solved: "每人 10 張",
        pct: 100,
        ansText: "10",
      },
      right: {
        expr: "480 ÷ 24 ÷ 2",
        iconHtml: () => `${svgSticker(46, 38)}`,
        step1Label: "① 沒括號由左而右，一樣先算 480 ÷ 24",
        step1Solved: "＝ 每組 20 張",
        step2Label: "② 再算 20 ÷ 2",
        step2Solved: "每人 10 張",
        pct: 100,
        ansText: "10",
      },
    },
    {
      label: "★ 反例 ②",
      same: true,
      conclusion: "✅ 答案相同！兩邊第一步都是先算最左邊的 960 ÷ 12 ＝ 80，再乘以 4，長條完全一樣長！",
      left: {
        expr: "( 960 ÷ 12 ) × 4",
        iconHtml: () => `${svgCoin(34, 34)}${svgPencil(16, 42)}`,
        step1Label: "① 先算括號 ( 960 ÷ 12 )",
        step1Solved: "＝ 80",
        step2Label: "② 再算 80 × 4",
        step2Solved: "320",
        pct: 100,
        ansText: "320",
      },
      right: {
        expr: "960 ÷ 12 × 4",
        iconHtml: () => `${svgCoin(34, 34)}${svgPencil(16, 42)}`,
        step1Label: "① 沒括號由左而右，一樣先算 960 ÷ 12",
        step1Solved: "＝ 80",
        step2Label: "② 再算 80 × 4",
        step2Solved: "320",
        pct: 100,
        ansText: "320",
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
        ${renderCompareSideCard(grp.left, "左邊算式", leftBarCls, underline, solved)}
        ${renderCompareSideCard(grp.right, "右邊算式", rightBarCls, underline, solved)}
      </div>
    `;
    const captionText = solved
      ? grp.conclusion
      : underline
      ? "🔴 看紅框！比較兩邊「第一步先算誰」一不一樣，先算的不一樣，結果就可能完全不同！"
      : "👀 先比對兩邊誰要「先算」，再按「🔴 畫先算」或「⚡ 揭曉答案」看長條差別！";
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
    if (id === "a2b_q3") return renderQ3Diagram(variant, safePhase, Boolean(omitParen));
    if (id === "a2b_try") return renderTryDiagram(variant, safePhase, Boolean(omitParen));
    if (id === "a2b_q4") return renderQ4Diagram(safePhase);
    if (id === "a2b_q5") return renderQ5Diagram(variant, safePhase, Boolean(omitParen));
    return "";
  }

  window.P106Diagrams = {
    ensureStyles,
    renderWordDiagram,
    renderCompareDiagram,
    COMPARE_GROUPS,
  };
})();
