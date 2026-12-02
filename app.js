(() => {
  "use strict";

  /* ==================== 1. WAYPOINTS DATA (Slides 4, 5, 6) ==================== */
  const STAGE_DATA = {
    academic: {
      orgs: ["中正地環、中央太遙中心", "中央氣象署地震測報中心"],
      works: ["即時資料傳輸", "地表變形分析", "地震前兆研究"],
      questions: ["資料如何取得？", "數據可信嗎？", "這個現象怎麼解釋？"],
      summary: "專研地科領域，從資料現地觀測一路處理到分析報告產出。",
      expectation: "講求資料的使用",
    },
    gov: {
      orgs: ["興創知能（課長／專案經理）"],
      works: ["資訊系統開發", "模型設計應用", "尋找解決方案"],
      questions: ["這個案子怎麼交付？", "怎麼驗收？", "符不符合規範？"],
      summary: "從地球科學延伸到各領域公共工程，搞懂政府專案的生態。",
      expectation: "期待技術要落地",
    },
    biz: {
      orgs: ["和雲行動服務 (iRent)", "永聯物流開發 (ALP)"],
      works: ["駕駛行為研究", "商業標籤應用", "配送路線優化"],
      questions: ["這件事能不能省成本？", "能不能增加營收？", "明天就能用嗎？"],
      summary: "比起數據與技術，更在乎眼前的商業課題與落地應用場景。",
      expectation: "得要能轉化應用",
    },
  };

  function renderStageDetail(stageKey) {
    const data = STAGE_DATA[stageKey];
    const panel = document.getElementById("stageDetailPanel");
    if (!data || !panel) return;

    panel.innerHTML = `
      <div class="detail-col">
        <h4>歷練與實務</h4>
        <ul>${data.orgs.map((o) => `<li><strong>${o}</strong></li>`).join("")}</ul>
        <ul style="margin-top:0.5rem;">${data.works.map((w) => `<li>${w}</li>`).join("")}</ul>
      </div>
      <div class="detail-col">
        <h4>客戶／場域的提問方式</h4>
        <ul>${data.questions.map((q) => `<li>${q}</li>`).join("")}</ul>
      </div>
      <div class="detail-col">
        <h4>場景核心與期待</h4>
        <p style="margin:0; font-size:0.92rem; color:var(--ink-muted);">${data.summary}</p>
        <span class="expectation-pill">${data.expectation}</span>
      </div>
    `;
  }

  const waypointBtns = document.querySelectorAll(".waypoint-btn");
  waypointBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      waypointBtns.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderStageDetail(btn.dataset.stage);
    });
  });
  renderStageDetail("academic");

  /* ==================== 2. PIPELINE ROLES (Slides 7 & 8) ==================== */
  const PIPELINE_ROLES = {
    academic: {
      footnote: "學術上往往由一個人，或少少的兩三人，完成每個元件的工作。",
      roles: [{ name: "研究人員（一人多工）", start: 1, end: 5, sub: false }],
    },
    commercial: {
      footnote: "商業應用將同一條流程拆成更細的分工；點擊任一角色，可查看它負責的流程區段。",
      roles: [
        { name: "專案管理師", start: 1, end: 5, sub: false },
        { name: "資料科學家", start: 2, end: 5, sub: false },
        { name: "機器學習工程師", start: 2, end: 4, sub: false },
        { name: "商業分析師", start: 5, end: 5, sub: true },
        { name: "資料工程師", start: 1, end: 2, sub: false },
        { name: "爬蟲工程師", start: 1, end: 1, sub: true },
        { name: "資料分析師", start: 2, end: 2, sub: true },
        { name: "資料庫工程師", start: 1, end: 1, sub: true },
        { name: "系統開發（架構／軟體）", start: 4, end: 5, sub: false },
        { name: "資料架構師／系統分析師", start: 4, end: 4, sub: true },
        { name: "系統架構師／軟體工程師", start: 5, end: 5, sub: true },
      ],
    },
  };

  function highlightPipeColumns(start, end) {
    document.querySelectorAll("#pipelineStages .pipe-step").forEach((step) => {
      const col = Number(step.dataset.col);
      step.classList.toggle("is-highlighted", col >= start && col <= end);
    });
  }

  function renderPipeline(mode) {
    const config = PIPELINE_ROLES[mode];
    const container = document.getElementById("pipelineRolesView");
    const footnote = document.getElementById("pipelineFootnote");
    if (!config || !container) return;

    container.innerHTML = "";
    highlightPipeColumns(0, 0);

    config.roles.forEach((role, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `role-bar ${role.sub ? "is-sub" : ""}`;
      btn.textContent = role.name;
      btn.style.gridColumn = `${role.start} / ${role.end + 1}`;
      btn.addEventListener("click", () => {
        container.querySelectorAll(".role-bar").forEach((b) => b.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        highlightPipeColumns(role.start, role.end);
      });
      if (idx === 0) {
        btn.classList.add("is-selected");
        highlightPipeColumns(role.start, role.end);
      }
      container.appendChild(btn);
    });

    if (footnote) footnote.textContent = config.footnote;
  }

  document.querySelectorAll("[data-pipeline]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-pipeline]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderPipeline(btn.dataset.pipeline);
    });
  });
  renderPipeline("academic");

  /* ==================== 3. ROUTINE REFLECTION (Slide 9) ==================== */
  const ROUTINE_NOTES = {
    req: "「接需求」往往決定整件事會不會做白工——問錯問題，後面模型再準也沒有意義。",
    clean: "「洗資料」是資料人最常投入大量時間的真實日常：缺值、異常點、格式不一與時空對齊，正是經驗累積所在。",
    schedule: "「看排程」關係到資料管線能否穩定在日常維運中自動跑起來，確保每天產出如期交付。",
    code: "「寫程式」在 AI 工具普及後加速最多，但程式能執行，不代表邏輯或資料邊界條件正確。",
    chart: "「畫圖表」是把複雜時空現象翻譯給決策者聽的最後一哩路，需要理解資料與閱讀對象。",
  };

  const routineCards = document.querySelectorAll(".routine-card");
  const routineFeedback = document.getElementById("routineFeedback");
  routineCards.forEach((card) => {
    card.addEventListener("click", () => {
      routineCards.forEach((c) => c.classList.remove("is-picked"));
      card.classList.add("is-picked");
      if (routineFeedback) {
        routineFeedback.hidden = false;
        routineFeedback.innerHTML = `<strong>演講思考：</strong>${ROUTINE_NOTES[card.dataset.task] || ""}`;
      }
    });
  });

  /* ==================== 4. COURSE MAP LENS (Slides 10 & 11) ==================== */
  const toggleCourseLensBtn = document.getElementById("toggleCourseLens");
  const courseMapWrapper = document.getElementById("courseMapWrapper");
  const courseMapHeading = document.getElementById("courseMapHeading");
  const courseMapFootnote = document.getElementById("courseMapFootnote");
  let isLensOn = false;

  function clearCourseFilter() {
    document.querySelectorAll(".course-col li").forEach((li) => li.classList.remove("is-match"));
    document.querySelectorAll(".lens-node").forEach((n) => n.classList.remove("is-active"));
  }

  if (toggleCourseLensBtn && courseMapWrapper) {
    toggleCourseLensBtn.addEventListener("click", () => {
      isLensOn = !isLensOn;
      courseMapWrapper.classList.toggle("is-lens-on", isLensOn);
      toggleCourseLensBtn.textContent = isLensOn
        ? "切回「修課清單」原始視角"
        : "切換為「時間 × 空間」共通視角";
      if (courseMapHeading) {
        courseMapHeading.textContent = isLensOn
          ? "找到學科共通點：時間 vs 空間"
          : "好像都會一點？好像不夠專精？";
      }
      if (courseMapFootnote) {
        courseMapFootnote.textContent = isLensOn
          ? "點擊上方「實地觀測」、「資料處理」或「數據分析」，觀察各科如何收斂到同一套方法論。"
          : "夾在地科和生科（環工）之間，以後怎麼辦？試著點擊右上角切換視角。";
      }
      if (!isLensOn) clearCourseFilter();
    });
  }

  document.querySelectorAll(".lens-node").forEach((node) => {
    node.addEventListener("click", () => {
      const targetFlow = node.dataset.filter;
      const alreadyActive = node.classList.contains("is-active");
      clearCourseFilter();
      if (!alreadyActive) {
        node.classList.add("is-active");
        document.querySelectorAll(`.course-col li[data-flow="${targetFlow}"]`).forEach((li) => {
          li.classList.add("is-match");
        });
      }
    });
  });

  /* ==================== 5. HONEYCOMB DOMAINS (Slide 13) ==================== */
  const DOMAINS = [
    { name: "測量", cat: "earth", note: "高精度空間坐標獲取與地形變形量測，地科人熟悉的空間基準起點。" },
    { name: "環境", cat: "earth", note: "空氣、水質與生態感測資料的長期監測與時序異常分析。" },
    { name: "工程顧問", cat: "earth", note: "結合現地調查、數值模擬與報告交付的跨領域技術整合。" },
    { name: "營建", cat: "earth", note: "工地環境監測、土方與地理條件評估。" },
    { name: "航測", cat: "earth", note: "結合無人機與衛星遙測影像進行空間判釋與建模。" },
    { name: "水利", cat: "earth", note: "流域降雨、水位時間序列分析與淹水風險模擬。" },
    { name: "土木", cat: "earth", note: "邊坡與地表位移偵測、基礎設施空間配置。" },
    { name: "水保", cat: "earth", note: "坡地災害潛勢分析與衛星影像變遷追蹤。" },
    { name: "地震", cat: "earth", note: "即時感測資料串流傳輸、震波訊號處理與前兆研究。" },
    { name: "農業", cat: "earth", note: "微氣候觀測、遙測植被指數與產量時空預測。" },
    { name: "林業", cat: "earth", note: "森林覆蓋度遙測監測、碳匯估計與生態空間分布。" },
    { name: "政府部門", cat: "public", note: "以規範、交付與公共效益為核心的政策資料系統與決策支援。" },
    { name: "能源", cat: "public", note: "太陽能與風場資源的氣象時空預測與電網負載分析。" },
    { name: "國營事業", cat: "public", note: "大型管網、電力與水資源的空間維運與風險管理。" },
    { name: "防災", cat: "public", note: "整合氣象、地震與地形資料，建立即時預警與應變系統。" },
    { name: "氣象", cat: "earth", note: "大尺度時序氣壓、風場與降雨觀測資料分析。" },
    { name: "交通", cat: "biz", note: "車流時空熱區、道路壅塞預測與智慧號誌分析。" },
    { name: "運輸", cat: "biz", note: "跨區運能調度、站點佈局與移動軌跡分析。" },
    { name: "永續", cat: "public", note: "ESG 盤查、環境變遷衝擊評估與氣候風險揭露。" },
    { name: "教育", cat: "public", note: "科學資料視覺化、空間素養教學與知識轉譯。" },
    { name: "物流", cat: "biz", note: "配送路線優化、倉儲選址與貨況時空追蹤（如 ALP 實務）。" },
    { name: "資訊", cat: "tech", note: "把物理與空間規則寫進系統架構與資料管線之中。" },
    { name: "DAAS", cat: "tech", note: "Data as a Service：將清洗與標註後的時空資料封裝成可用服務。" },
    { name: "SAAS", cat: "tech", note: "Software as a Service：為特定產業打造雲端空間與分析工具。" },
    { name: "旅遊", cat: "biz", note: "人流時空分布、景點熱度與遊程動線推薦。" },
    { name: "行銷", cat: "biz", note: "商圈人潮輪廓、地理圍欄與消費行為標籤應用。" },
    { name: "PAAS", cat: "tech", note: "Platform as a Service：支援大規模感測與空間運算的平台基礎。" },
    { name: "軟體服務", cat: "tech", note: "將演算法與空間邏輯轉譯成使用者每天打開的產品功能。" },
    { name: "APP", cat: "tech", note: "行動定位服務、共享移動（如 iRent）的即時互動應用。" },
    { name: "GIS", cat: "tech", note: "地理資訊系統：貫穿產官學的共同空間語言與核心底層。" },
    { name: "WEB", cat: "tech", note: "互動地圖視覺化與線上時空儀表板呈現。" },
  ];

  const hexCloud = document.getElementById("hexCloud");
  const hexInspector = document.getElementById("hexInspector");
  let activeHexCat = "all";
  let selectedDomain = null;

  function renderHexCloud() {
    if (!hexCloud) return;
    hexCloud.innerHTML = "";
    DOMAINS.forEach((d) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hex-pill";
      if (activeHexCat !== "all" && d.cat !== activeHexCat) {
        btn.classList.add("is-dimmed");
      }
      if (selectedDomain === d.name) {
        btn.classList.add("is-selected");
      }
      btn.textContent = d.name;
      btn.addEventListener("click", () => {
        selectedDomain = d.name;
        renderHexCloud();
        if (hexInspector) {
          hexInspector.innerHTML = `
            <span class="inspector-tag">領域筆記 · ${d.name}</span>
            <p>${d.note}</p>
          `;
        }
      });
      hexCloud.appendChild(btn);
    });
  }

  document.querySelectorAll("#hexFilters .filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#hexFilters .filter-chip").forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      activeHexCat = chip.dataset.cat;
      renderHexCloud();
    });
  });
  renderHexCloud();

  /* ==================== 6. GEOCODING CASE STEPPER (Slide 17) ==================== */
  const CASE_STEPS = {
    1: {
      title: "Step 01｜我給任務：請 AI 把店舖地址轉經緯度",
      desc: "手邊有一批店舖地址清單，我們請 AI 協助批次轉換為地理坐標（Geocoding）。此時資料尚未送出，看似是個單純的工程任務。",
      pins: [],
    },
    2: {
      title: "Step 02｜交出結果：AI 順利打完 API，交回經緯度",
      desc: "程式順利跑完、沒有報錯，每一列地址都填上了經緯度欄位。如果不檢查直接往下做分析，一切看起來「非常正常」。",
      pins: [
        { x: 65, y: 58, warn: false },
        { x: 135, y: 92, warn: false },
        { x: 225, y: 66, warn: false },
        { x: 280, y: 122, warn: false },
      ],
    },
    3: {
      title: "Step 03｜發現問題：畫上地圖後，驚見多間店舖重疊在同一個點！",
      desc: "地科人的習慣是「把空間資料畫出來看」。結果在地圖上一疊圖，立刻發現數間實際位置不同的店舖，竟然全部擠在同一個行政區中心點。",
      pins: [
        { x: 65, y: 58, warn: false },
        { x: 185, y: 86, warn: true, label: "× 5 間重疊" },
        { x: 280, y: 122, warn: false },
      ],
    },
    4: {
      title: "Step 04｜得到答案：地址品質不好，AI 沒發現也沒有事先提醒",
      desc: "回頭追查原始資料才發現部分地址缺漏或格式混亂，API 退回預設中心點。AI 只管把程式跑通，不會主動質疑「這在真實世界合理嗎？」",
      pins: [
        { x: 65, y: 58, warn: false },
        { x: 185, y: 86, warn: true, label: "異常退回點" },
        { x: 280, y: 122, warn: false },
      ],
    },
  };

  function renderCaseStep(stepNum) {
    const info = CASE_STEPS[stepNum];
    const pinsLayer = document.getElementById("mapPinsLayer");
    const narrative = document.getElementById("caseNarrative");
    if (!info || !pinsLayer || !narrative) return;

    narrative.innerHTML = `<h4>${info.title}</h4><p>${info.desc}</p>`;
    pinsLayer.innerHTML = info.pins
      .map((p) => {
        if (p.warn) {
          return `
            <g transform="translate(${p.x}, ${p.y})">
              <circle r="18" fill="rgba(204, 115, 87, 0.24)" />
              <circle r="8" fill="#cc7357" stroke="#fff" stroke-width="2" />
              <text x="14" y="4" font-size="11" font-weight="600" fill="#9c432c">${p.label}</text>
            </g>
          `;
        }
        return `
          <g transform="translate(${p.x}, ${p.y})">
            <circle r="6" fill="#4e8c93" stroke="#fff" stroke-width="1.8" />
          </g>
        `;
      })
      .join("");
  }

  document.querySelectorAll("#caseStepper .case-step").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#caseStepper .case-step").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderCaseStep(Number(btn.dataset.step));
    });
  });
  renderCaseStep(1);

  /* ==================== 7. AI AMPLIFIER TOGGLE (Slide 18) ==================== */
  document.querySelectorAll("[data-amp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-amp]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const mode = btn.dataset.amp;
      document.querySelectorAll("#amplifierGrid .amp-card").forEach((card) => {
        if (mode === "compare") {
          card.classList.remove("is-muted");
        } else {
          card.classList.toggle("is-muted", card.dataset.type !== mode);
        }
      });
    });
  });

  /* ==================== 8. INFOBESITY DOT MATRIX (Slide 19) ==================== */
  document.querySelectorAll(".dot-grid").forEach((grid) => {
    const count = Number(grid.dataset.dots) || 0;
    const cols = Number(grid.dataset.cols) || 4;
    grid.style.gridTemplateColumns = `repeat(${cols}, auto)`;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i += 1) {
      const dot = document.createElement("span");
      dot.className = "matrix-dot";
      frag.appendChild(dot);
    }
    grid.appendChild(frag);
  });

  const matrixBefore = document.getElementById("matrixBefore");
  const matrixAfter = document.getElementById("matrixAfter");
  document.querySelectorAll("[data-matrix]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-matrix]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const mode = btn.dataset.matrix;
      if (matrixBefore && matrixAfter) {
        matrixBefore.classList.toggle("is-hidden", mode === "after");
        matrixAfter.classList.toggle("is-hidden", mode === "before");
      }
    });
  });

  /* ==================== 9. ACTION PLEDGE BUILDER (Slides 20 & 21) ==================== */
  let chosenMedium = "一份簡報";
  const topicInput = document.getElementById("topicInput");
  const pledgeText = document.getElementById("pledgeText");
  const copyPledgeBtn = document.getElementById("copyPledgeBtn");

  function updatePledge() {
    if (!pledgeText) return;
    const rawTopic = topicInput ? topicInput.value.trim() : "";
    const topicPhrase = rawTopic ? `「${rawTopic}」這個議題` : "一個好奇的議題";
    pledgeText.innerHTML = `我決定挑選${topicPhrase}，透過深度對談與動手實作，用<strong>「${chosenMedium}」</strong>記錄探索過程，累積屬於自己的直覺與判斷力。`;
  }

  document.querySelectorAll("#mediumChips .medium-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#mediumChips .medium-chip").forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      chosenMedium = chip.dataset.medium;
      updatePledge();
    });
  });

  if (topicInput) {
    topicInput.addEventListener("input", updatePledge);
  }

  if (copyPledgeBtn && pledgeText) {
    copyPledgeBtn.addEventListener("click", async () => {
      const textToCopy = `${pledgeText.textContent.trim()}\n——《走一條沒被定義的路》留痕筆記`;
      try {
        await navigator.clipboard.writeText(textToCopy);
        copyPledgeBtn.textContent = "已複製到剪貼簿 ✓";
      } catch {
        copyPledgeBtn.textContent = "請手動選取複製";
      }
      setTimeout(() => {
        copyPledgeBtn.textContent = "複製這張行動卡";
      }, 2200);
    });
  }

  /* ==================== 10. REFLECTION FOCUS FILTER (心得區) ==================== */
  const reflectionChips = document.querySelectorAll("#reflectionFilters .filter-chip");
  const reflectionParas = document.querySelectorAll("#reflectionBody .reflection-para");

  reflectionChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      reflectionChips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      const targetRef = chip.dataset.ref;

      reflectionParas.forEach((para) => {
        if (targetRef === "all") {
          para.classList.remove("is-focused", "is-dimmed");
        } else {
          const isMatch = para.dataset.ref === targetRef;
          para.classList.toggle("is-focused", isMatch);
          para.classList.toggle("is-dimmed", !isMatch);
        }
      });
    });
  });

  /* ==================== 11. NOTES MODE, SCROLL REVEAL & PROGRESS ==================== */
  const toggleNotesBtn = document.getElementById("toggleNotesMode");
  if (toggleNotesBtn) {
    toggleNotesBtn.addEventListener("click", () => {
      const isOn = document.body.classList.toggle("notes-mode");
      toggleNotesBtn.classList.toggle("is-on", isOn);
    });
  }

  const revealTargets = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  const chapters = document.querySelectorAll(".chapter-section[data-chapter]");
  const railProgress = document.getElementById("railProgress");

  function updateScrollNavigation() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (railProgress && docHeight > 0) {
      const ratio = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      railProgress.style.height = `${ratio}%`;
    }

    let currentChapter = "1";
    const anchorY = window.scrollY + window.innerHeight * 0.35;
    chapters.forEach((sec) => {
      if (sec.offsetTop <= anchorY) {
        currentChapter = sec.dataset.chapter;
      }
    });

    document.querySelectorAll(".nav-pill, .rail-item").forEach((item) => {
      item.classList.toggle("is-active", item.dataset.chapter === currentChapter);
    });
  }

  window.addEventListener("scroll", updateScrollNavigation, { passive: true });
  updateScrollNavigation();
})();
