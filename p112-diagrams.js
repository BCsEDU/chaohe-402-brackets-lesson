(() => {
  "use strict";

  const ROUTE_META = {
    all: {
      title: "🗺️ 四則混合計算的約定｜三條路總整理",
      badge: "課本 P.112 官方決策樹",
    },
    paren: {
      title: "① 先走第一關：看到 (　) 最最大！",
      badge: "🔴 路線 1：先算括號內的算式",
    },
    lr: {
      title: "② 再走第二關：同一國就排隊！",
      badge: "🔵 路線 2：只有加減 或 只有乘除 → 由左而右",
    },
    md: {
      title: "③ 走到第三關：不同國要禮讓！",
      badge: "🟠 路線 3：加減乘除混合 → 先乘除，後加減",
    },
  };

  function routeOpacity(activeRoute, target) {
    if (!activeRoute || activeRoute === "all") return "1";
    return activeRoute === target ? "1" : "0.26";
  }

  function routeNoParenOpacity(activeRoute) {
    if (!activeRoute || activeRoute === "all") return "1";
    return activeRoute === "lr" || activeRoute === "md" ? "1" : "0.26";
  }

  function renderDecisionTreeSvg({ activeRoute = "all", exprLabel = "", stepHint = "" } = {}) {
    const route = ROUTE_META[activeRoute] ? activeRoute : "all";
    const meta = ROUTE_META[route];

    const opParen = routeOpacity(route, "paren");
    const opNoParen = routeNoParenOpacity(route);
    const opLr = routeOpacity(route, "lr");
    const opMd = routeOpacity(route, "md");

    const swParen = route === "paren" ? "4" : "2.4";
    const swLr = route === "lr" ? "4" : "2.4";
    const swMd = route === "md" ? "4" : "2.4";

    const footerBanner =
      exprLabel || stepHint
        ? `<div style="margin-top:10px; padding:10px 14px; border-radius:12px; background:${
            route === "paren" ? "#fef2f2" : route === "lr" ? "#eff6ff" : route === "md" ? "#fffbeb" : "#f8fafc"
          }; border:2px solid ${
            route === "paren" ? "#fca5a5" : route === "lr" ? "#93c5fd" : route === "md" ? "#fcd34d" : "#cbd5e1"
          }; display:flex; align-items:center; justify-content:center; flex-wrap:wrap; gap:10px; font-size:18px; font-weight:900; color:#0f172a;">
             ${
               exprLabel
                 ? `<span style="font-family:'SF Mono','Menlo',monospace; font-size:21px; padding:3px 12px; border-radius:8px; background:#ffffff; border:2px solid #94a3b8;">${exprLabel}</span>`
                 : ""
             }
             ${stepHint ? `<span>${stepHint}</span>` : ""}
           </div>`
        : "";

    return `
      <div style="width:100%;">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <span style="font-size:18px; font-weight:900; color:#1e3a8a;">${meta.title}</span>
          <span style="font-size:14px; font-weight:900; padding:4px 12px; border-radius:999px; background:#e0e7ff; color:#1e3a8a;">${meta.badge}</span>
        </div>
        <div style="background:#f8fbff; border:2px solid #dbeafe; border-radius:16px; padding:10px;">
          <svg viewBox="0 0 860 310" width="100%" role="img" aria-label="四則混合計算的約定樹狀圖" style="display:block; max-height:320px;">
            <!-- 根節點連線 -->
            <path d="M 218 145 L 252 145 L 252 62 L 290 62" fill="none" stroke="#dc2626" stroke-width="${swParen}" stroke-linecap="round" opacity="${opParen}"/>
            <path d="M 218 145 L 252 145 L 252 214 L 290 214" fill="none" stroke="#334155" stroke-width="2.8" stroke-linecap="round" opacity="${opNoParen}"/>

            <!-- 沒有括號分支連線 -->
            <path d="M 488 214 L 516 214 L 516 155 L 552 155" fill="none" stroke="#2563eb" stroke-width="${swLr}" stroke-linecap="round" opacity="${opLr}"/>
            <path d="M 488 214 L 516 214 L 516 254 L 552 254" fill="none" stroke="#d97706" stroke-width="${swMd}" stroke-linecap="round" opacity="${opMd}"/>

            <!-- 上支到結論連線 -->
            <line x1="488" y1="62" x2="552" y2="62" stroke="#dc2626" stroke-width="${swParen}" stroke-linecap="round" opacity="${opParen}"/>

            <!-- 根節點 -->
            <g>
              <rect x="16" y="106" width="202" height="78" rx="16" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/>
              <text x="117" y="139" text-anchor="middle" font-size="22" font-weight="900" fill="#713f12">四則混合計算</text>
              <text x="117" y="168" text-anchor="middle" font-size="22" font-weight="900" fill="#713f12">的約定</text>
            </g>

            <!-- 上支：有 (　) -->
            <g opacity="${opParen}">
              <rect x="290" y="26" width="198" height="72" rx="15" fill="#fef2f2" stroke="#dc2626" stroke-width="${swParen}"/>
              <text x="389" y="57" text-anchor="middle" font-size="19" font-weight="900" fill="#991b1b">① 有 (　)</text>
              <text x="389" y="83" text-anchor="middle" font-size="19" font-weight="900" fill="#7f1d1d">的算式</text>

              <rect x="552" y="22" width="290" height="80" rx="16" fill="#dc2626" stroke="#991b1b" stroke-width="${swParen}"/>
              <text x="697" y="69" text-anchor="middle" font-size="23" font-weight="900" fill="#ffffff">先算括號內的算式</text>
            </g>

            <!-- 下支母節點：沒有 (　) -->
            <g opacity="${opNoParen}">
              <rect x="290" y="176" width="198" height="76" rx="15" fill="#f1f5f9" stroke="#475569" stroke-width="2.6"/>
              <text x="389" y="208" text-anchor="middle" font-size="20" font-weight="900" fill="#0f172a">沒有 (　)</text>
              <text x="389" y="236" text-anchor="middle" font-size="20" font-weight="900" fill="#334155">的算式</text>
            </g>

            <!-- 中支：只有加減或只有乘除 -->
            <g opacity="${opLr}">
              <rect x="552" y="114" width="290" height="82" rx="15" fill="#eff6ff" stroke="#2563eb" stroke-width="${swLr}"/>
              <text x="697" y="142" text-anchor="middle" font-size="17" font-weight="900" fill="#1e40af">② 只有加減 或 只有乘除</text>
              <rect x="572" y="152" width="250" height="34" rx="10" fill="#2563eb"/>
              <text x="697" y="176" text-anchor="middle" font-size="20" font-weight="900" fill="#ffffff">由左而右計算</text>
            </g>

            <!-- 底支：加減乘除混合 -->
            <g opacity="${opMd}">
              <rect x="552" y="212" width="290" height="84" rx="15" fill="#fffbeb" stroke="#d97706" stroke-width="${swMd}"/>
              <text x="697" y="241" text-anchor="middle" font-size="18" font-weight="900" fill="#92400e">③ 加減乘除混合</text>
              <rect x="572" y="251" width="250" height="35" rx="10" fill="#d97706"/>
              <text x="697" y="276" text-anchor="middle" font-size="20" font-weight="900" fill="#ffffff">先乘除，後加減</text>
            </g>
          </svg>
        </div>
        ${footerBanner}
      </div>
    `;
  }

  window.P112Diagrams = {
    renderDecisionTreeSvg,
  };
})();
