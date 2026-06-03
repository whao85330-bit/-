const pages = [
  { id: 1, name: "首页 - 首屏", status: "待上传" },
  { id: 2, name: "登录弹窗", status: "待上传" },
  { id: 3, name: "订单列表", status: "待上传" },
];

const DEFAULT_FIGMA_URL =
  "https://www.figma.com/design/9gWyZL5a2uHaFJbBgxZ0I8/%E6%99%A8%E8%BE%89%C2%B7%E8%AE%BE%E8%AE%A1%E6%80%BB%E6%96%87%E6%A1%A3?node-id=3-31&t=53ePuDMRzCjeJXXx-4";

let activePageId = 1;
let selectedPoint = null;
let issues = [];
let autoDetectTimer = null;
let currentFigmaUrl = "";
let currentFigmaLink = null;
let activeDimension = "layout";
let activeIssueIndex = 0;
let activeAnnotationIndex = 0;
let qaStructure = {
  modules: [],
  components: [],
  ignoreRegions: [],
  dynamicRegions: [],
};

const els = {
  pageList: document.querySelector("#pageList"),
  homePage: document.querySelector("#homePage"),
  homeParticleCanvas: document.querySelector("#homeParticleCanvas"),
  workspacePage: document.querySelector("#workspacePage"),
  enterWorkspaceBtn: document.querySelector("#enterWorkspaceBtn"),
  navEnterWorkspaceBtn: document.querySelector("#navEnterWorkspaceBtn"),
  backHomeBtn: document.querySelector("#backHomeBtn"),
  workspaceTabs: document.querySelectorAll("[data-workspace-tab]"),
  workspacePages: document.querySelectorAll("[data-workspace-page]"),
  currentPageTitle: document.querySelector("#currentPageTitle"),
  designUpload: document.querySelector("#designUpload"),
  devUpload: document.querySelector("#devUpload"),
  designFileName: document.querySelector("#designFileName"),
  devFileName: document.querySelector("#devFileName"),
  designImage: document.querySelector("#designImage"),
  designPinsLayer: document.querySelector("#designPinsLayer"),
  designUploadCta: document.querySelector("#designUploadCta"),
  devUploadCta: document.querySelector("#devUploadCta"),
  figmaDesignPreview: document.querySelector("#figmaDesignPreview"),
  figmaStructurePreview: document.querySelector("#figmaStructurePreview"),
  figmaFrameNote: document.querySelector("#figmaFrameNote"),
  devImage: document.querySelector("#devImage"),
  overlayFigma: document.querySelector("#overlayFigma"),
  overlayDesign: document.querySelector("#overlayDesign"),
  overlayDev: document.querySelector("#overlayDev"),
  designFrame: document.querySelector("#designFrame"),
  devFrame: document.querySelector("#devFrame"),
  overlayFrame: document.querySelector("#overlayFrame"),
  designMeta: document.querySelector("#designMeta"),
  devMeta: document.querySelector("#devMeta"),
  pinsLayer: document.querySelector("#pinsLayer"),
  issueList: document.querySelector("#issueList"),
  issueCount: document.querySelector("#issueCount"),
  passCount: document.querySelector("#passCount"),
  riskCount: document.querySelector("#riskCount"),
  scoreValue: document.querySelector("#scoreValue"),
  scoreBar: document.querySelector("#scoreBar"),
  issueType: document.querySelector("#issueType"),
  issueText: document.querySelector("#issueText"),
  issuePriority: document.querySelector("#issuePriority"),
  addIssueBtn: document.querySelector("#addIssueBtn"),
  clearIssuesBtn: document.querySelector("#clearIssuesBtn"),
  addPageBtn: document.querySelector("#addPageBtn"),
  runCheckBtn: document.querySelector("#runCheckBtn"),
  exportBtn: document.querySelector("#exportBtn"),
  designTokenInput: document.querySelector("#designTokenInput"),
  devTokenInput: document.querySelector("#devTokenInput"),
  devTokenFilesInput: document.querySelector("#devTokenFilesInput"),
  chooseDevTokenFilesBtn: document.querySelector("#chooseDevTokenFilesBtn"),
  compareTokensBtn: document.querySelector("#compareTokensBtn"),
  tokenCompareResult: document.querySelector("#tokenCompareResult"),
  figmaUrlInput: document.querySelector("#figmaUrlInput"),
  figmaTokenInput: document.querySelector("#figmaTokenInput"),
  parseFigmaBtn: document.querySelector("#parseFigmaBtn"),
  readFigmaTokensBtn: document.querySelector("#readFigmaTokensBtn"),
  figmaInfo: document.querySelector("#figmaInfo"),
  figmaTokenPanel: document.querySelector("#figmaTokenPanel"),
  checkStatus: document.querySelector("#checkStatus"),
  workflowTitle: document.querySelector("#workflowTitle"),
  workflowHint: document.querySelector("#workflowHint"),
  readinessDesign: document.querySelector("#readinessDesign"),
  readinessDev: document.querySelector("#readinessDev"),
  readinessMode: document.querySelector("#readinessMode"),
  primaryActionBtn: document.querySelector("#primaryActionBtn"),
  conclusionTitle: document.querySelector("#conclusionTitle"),
  conclusionText: document.querySelector("#conclusionText"),
  conclusionChips: document.querySelector("#conclusionChips"),
  dimensionTitle: document.querySelector("#dimensionTitle"),
  dimensionHint: document.querySelector("#dimensionHint"),
  dimensionTabs: document.querySelectorAll(".dimension-tabs button"),
  layoutIssueCount: document.querySelector("#layoutIssueCount"),
  contentIssueCount: document.querySelector("#contentIssueCount"),
  styleIssueCount: document.querySelector("#styleIssueCount"),
  allIssueCount: document.querySelector("#allIssueCount"),
  densitySlider: document.querySelector("#densitySlider"),
  opacitySlider: document.querySelector("#opacitySlider"),
  diffGrid: document.querySelector("#diffGrid"),
  flowSteps: document.querySelectorAll(".flow-step"),
  moduleMapCount: document.querySelector("#moduleMapCount"),
  moduleMapList: document.querySelector("#moduleMapList"),
  componentMapCount: document.querySelector("#componentMapCount"),
  componentMapList: document.querySelector("#componentMapList"),
  confidenceSummary: document.querySelector("#confidenceSummary"),
  confidenceList: document.querySelector("#confidenceList"),
  cssQaStatus: document.querySelector("#cssQaStatus"),
  runCssQaBtn: document.querySelector("#runCssQaBtn"),
  exportCssQaBtn: document.querySelector("#exportCssQaBtn"),
  cssDevFilesInput: document.querySelector("#cssDevFilesInput"),
  chooseCssDevFilesBtn: document.querySelector("#chooseCssDevFilesBtn"),
  cssDesignTokenInput: document.querySelector("#cssDesignTokenInput"),
  cssDevInput: document.querySelector("#cssDevInput"),
  spacingToleranceInput: document.querySelector("#spacingToleranceInput"),
  radiusToleranceInput: document.querySelector("#radiusToleranceInput"),
  fontToleranceInput: document.querySelector("#fontToleranceInput"),
  colorToleranceInput: document.querySelector("#colorToleranceInput"),
  cssPreviewStatus: document.querySelector("#cssPreviewStatus"),
  cssDesignPreviewMeta: document.querySelector("#cssDesignPreviewMeta"),
  cssDevPreviewMeta: document.querySelector("#cssDevPreviewMeta"),
  cssDesignPreview: document.querySelector("#cssDesignPreview"),
  cssDevPreview: document.querySelector("#cssDevPreview"),
  cssIssueSummary: document.querySelector("#cssIssueSummary"),
  cssIssueList: document.querySelector("#cssIssueList"),
  annotationStatus: document.querySelector("#annotationStatus"),
  annotationRunBtn: document.querySelector("#annotationRunBtn"),
  annotationExportBtn: document.querySelector("#annotationExportBtn"),
  annotationDesignMeta: document.querySelector("#annotationDesignMeta"),
  annotationDevMeta: document.querySelector("#annotationDevMeta"),
  annotationDesignFrame: document.querySelector("#annotationDesignFrame"),
  annotationDevFrame: document.querySelector("#annotationDevFrame"),
  annotationDesignImage: document.querySelector("#annotationDesignImage"),
  annotationDevImage: document.querySelector("#annotationDevImage"),
  annotationDesignPins: document.querySelector("#annotationDesignPins"),
  annotationDevPins: document.querySelector("#annotationDevPins"),
  annotationIssueSummary: document.querySelector("#annotationIssueSummary"),
  annotationIssueList: document.querySelector("#annotationIssueList"),
};

function setFlowStep(index) {
  els.flowSteps.forEach((step, stepIndex) => {
    step.classList.toggle("active", stepIndex === index);
    step.classList.toggle("done", stepIndex < index);
  });
}

function showWorkspace() {
  els.homePage.classList.add("is-hidden");
  els.workspacePage.classList.add("is-visible");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showHome() {
  els.workspacePage.classList.remove("is-visible");
  els.homePage.classList.remove("is-hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function switchWorkspaceTab(tab) {
  const nextTab = tab === "annotation" ? "visual" : tab;
  els.workspaceTabs.forEach((button) => {
    button.classList.toggle("active", button.dataset.workspaceTab === nextTab);
  });
  els.workspacePages.forEach((page) => {
    page.classList.toggle("active", page.dataset.workspacePage === nextTab);
  });
}

function initHomeParticles() {
  const canvas = els.homeParticleCanvas;
  if (!canvas) return;
  const context = canvas.getContext("2d");
  const pointer = { x: 0, y: 0, active: false };
  let particles = [];
  let animationId = null;

  const resize = () => {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(window.innerWidth * ratio);
    canvas.height = Math.round(window.innerHeight * ratio);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(150, Math.max(78, Math.round((window.innerWidth * window.innerHeight) / 14000)));
    particles = Array.from({ length: count }, (_, index) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.16,
      vy: (Math.random() - 0.5) * 0.16,
      size: index % 9 === 0 ? 1.6 : 1,
      phase: Math.random() * Math.PI * 2,
    }));
  };

  const draw = (time = 0) => {
    if (els.homePage.classList.contains("is-hidden")) {
      animationId = requestAnimationFrame(draw);
      return;
    }

    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    context.fillStyle = "rgba(8, 9, 10, 0.2)";
    context.fillRect(0, 0, window.innerWidth, window.innerHeight);

    for (const particle of particles) {
      const driftX = Math.cos(time * 0.00035 + particle.phase) * 0.08;
      const driftY = Math.sin(time * 0.00028 + particle.phase) * 0.08;
      particle.x += particle.vx + driftX;
      particle.y += particle.vy + driftY;

      if (pointer.active) {
        const dx = pointer.x - particle.x;
        const dy = pointer.y - particle.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 190) {
          const force = (1 - distance / 190) * 0.72;
          particle.x += (dx / Math.max(distance, 1)) * force;
          particle.y += (dy / Math.max(distance, 1)) * force;
        }
      }

      if (particle.x < -20) particle.x = window.innerWidth + 20;
      if (particle.x > window.innerWidth + 20) particle.x = -20;
      if (particle.y < -20) particle.y = window.innerHeight + 20;
      if (particle.y > window.innerHeight + 20) particle.y = -20;
    }

    for (let i = 0; i < particles.length; i += 1) {
      const a = particles[i];
      for (let j = i + 1; j < particles.length; j += 1) {
        const b = particles[j];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance > 112) continue;
        const alpha = (1 - distance / 112) * 0.11;
        context.strokeStyle = `rgba(140, 152, 255, ${alpha})`;
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }
    }

    if (pointer.active) {
      for (const particle of particles) {
        const distance = Math.hypot(pointer.x - particle.x, pointer.y - particle.y);
        if (distance > 170) continue;
        context.strokeStyle = `rgba(142, 246, 212, ${(1 - distance / 170) * 0.22})`;
        context.beginPath();
        context.moveTo(pointer.x, pointer.y);
        context.lineTo(particle.x, particle.y);
        context.stroke();
      }
    }

    for (const particle of particles) {
      const glow = 0.22 + Math.sin(time * 0.001 + particle.phase) * 0.08;
      context.fillStyle = `rgba(247, 248, 248, ${glow})`;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      context.fill();
    }

    animationId = requestAnimationFrame(draw);
  };

  els.homePage.addEventListener("pointermove", (event) => {
    if (event.target.closest("button, a, textarea, input, .home-preview article, .brand")) {
      pointer.active = false;
      return;
    }
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  });
  els.homePage.addEventListener("pointerleave", () => {
    pointer.active = false;
  });
  window.addEventListener("resize", resize);
  resize();
  animationId = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(animationId);
}

function hasDesignImage() {
  return Boolean(els.designImage.src && els.designImage.naturalWidth > 0);
}

function hasDevImage() {
  return Boolean(els.devImage.src && els.devImage.naturalWidth > 0);
}

function issueDimension(issue) {
  const text = `${issue.type} ${issue.text}`.toLowerCase();
  if (issue.type.includes("内容") || issue.type.includes("文案") || issue.type.includes("图标") || issue.type.includes("图片")) {
    return "content";
  }
  if (
    issue.type.includes("位置") ||
    issue.type.includes("错位") ||
    text.includes("x ") ||
    text.includes(" y ") ||
    text.includes("margin") ||
    text.includes("padding") ||
    text.includes("left") ||
    text.includes("top")
  ) {
    return "layout";
  }
  return "style";
}

function getVisibleIssues() {
  if (activeDimension === "all") return issues;
  return issues.filter((issue) => issueDimension(issue) === activeDimension);
}

function getDimensionMeta() {
  const visibleIssues = getVisibleIssues();
  if (activeDimension === "layout") {
    return {
      title: "各模块错位像素差异标注",
      hint:
        visibleIssues.length > 0
          ? "当前只展示位置、间距、X/Y 偏移类问题，适合单独给开发核对布局。"
          : "这一页暂无错位类问题，检测后会把 X/Y 偏移、模块位置、间距问题收在这里。",
    };
  }
  if (activeDimension === "style") {
    return {
      title: "样式差异标注",
      hint:
        visibleIssues.length > 0
          ? "当前只展示颜色、圆角、透明度、阴影等样式问题，避免和位置问题混在一起。"
          : "这一页暂无样式类问题，颜色、圆角、透明度、阴影差异会收在这里。",
    };
  }
  if (activeDimension === "content") {
    return {
      title: "内容差异标注",
      hint:
        visibleIssues.length > 0
          ? "当前只展示文案、图标、图片内容不一致问题，已排除单纯位置偏移。"
          : "这一页暂无内容类问题，文案、图标、图片不一致会收在这里。",
    };
  }
  return {
    title: "全部问题总览",
    hint: "总览页用于快速浏览问题数量，最终以右侧开发截图标注和问题清单为准。",
  };
}

function updateDimensionState() {
  const layoutCount = issues.filter((issue) => issueDimension(issue) === "layout").length;
  const contentCount = issues.filter((issue) => issueDimension(issue) === "content").length;
  const styleCount = issues.filter((issue) => issueDimension(issue) === "style").length;
  els.layoutIssueCount.textContent = layoutCount;
  els.contentIssueCount.textContent = contentCount;
  els.styleIssueCount.textContent = styleCount;
  els.allIssueCount.textContent = issues.length;
  els.dimensionTabs.forEach((button) => {
    button.classList.toggle("active", button.dataset.dimension === activeDimension);
  });
  const meta = getDimensionMeta();
  els.dimensionTitle.textContent = meta.title;
  els.dimensionHint.textContent = meta.hint;
}

function updateWorkflowState() {
  const designImageReady = hasDesignImage();
  const devReady = hasDevImage();
  const figmaReady = hasFigmaDesignReference();
  const tokenReady = els.designTokenInput.value.trim() && els.devTokenInput.value.trim();
  const highCount = issues.filter((issue) => issue.priority === "高").length;

  els.readinessDesign.textContent = designImageReady ? "设计截图已就绪" : figmaReady ? "Figma 已预览" : "设计稿缺失";
  els.readinessDev.textContent = devReady ? "开发截图已就绪" : "开发截图缺失";
  els.readinessMode.textContent =
    designImageReady && devReady
      ? "可自动检测"
      : figmaReady && devReady
        ? "可叠加人工验收"
        : tokenReady
          ? "可做 token 比对"
          : "自动检测未就绪";

  if (!designImageReady && !figmaReady) {
    els.workflowTitle.textContent = "先导入设计稿";
    els.workflowHint.textContent = "最省事的方式是上传设计稿图片；这样可以直接和开发截图做自动检测、差异标注和报告导出。";
    els.primaryActionBtn.textContent = "选择设计稿截图";
  } else if (!devReady) {
    els.workflowTitle.textContent = "再上传开发截图";
    els.workflowHint.textContent = "开发给到页面截图后，平台会把截图放到右侧，并准备自动检测或人工标注。";
    els.primaryActionBtn.textContent = "选择开发截图";
  } else if (designImageReady) {
    els.workflowTitle.textContent = issues.length > 0 ? "复核检测结果" : "开始自动检测";
    els.workflowHint.textContent =
      issues.length > 0
        ? "已生成问题标注，可以逐条复核；点击开发截图可继续补充漏检问题。"
        : "设计截图和开发截图都已就绪，可以生成差异热区、标注序号和验收问题清单。";
    els.primaryActionBtn.textContent = issues.length > 0 ? "导出验收报告" : "开始验收";
  } else if (figmaReady) {
    els.workflowTitle.textContent = "进入叠加人工验收";
    els.workflowHint.textContent = "当前设计来源是 Figma 预览，浏览器无法直接读取 iframe 像素。请用叠加视图调透明度，并在开发截图上点击添加精确问题。";
    els.primaryActionBtn.textContent = "打开叠加视图";
  } else {
    els.workflowTitle.textContent = "补充验收材料";
    els.workflowHint.textContent = "上传截图或补充 token 后，可以继续生成验收结论。";
    els.primaryActionBtn.textContent = "继续补充";
  }

  if (!designImageReady && !figmaReady && !devReady) {
    els.conclusionTitle.textContent = "等待材料";
    els.conclusionText.textContent = "导入设计稿和开发截图后，这里会汇总可验收范围、发现的问题和下一步建议。";
  } else if (figmaReady && devReady && !designImageReady) {
    els.conclusionTitle.textContent = "可人工验收";
    els.conclusionText.textContent =
      "已识别 Figma 预览和开发截图。当前可做叠加对照、手动标注；若需要自动像素检测，请补充设计稿截图或通过 Figma API 导出画板图。";
  } else if (designImageReady && devReady && issues.length === 0) {
    els.conclusionTitle.textContent = "待检测";
    els.conclusionText.textContent = "两张截图已就绪，点击开始验收后会生成差异热区和问题清单。";
  } else if (issues.length > 0) {
    els.conclusionTitle.textContent = highCount > 0 ? "需开发修正" : "存在视觉偏差";
    els.conclusionText.textContent = `当前发现 ${issues.length} 个问题，其中高优 ${highCount} 个。建议先复核顶部栏、关键按钮和卡片间距，再导出报告给开发。`;
  } else {
    els.conclusionTitle.textContent = "材料未完整";
    els.conclusionText.textContent = "继续补充设计稿、开发截图或 token 后，可以生成更完整的验收结论。";
  }

  const chips = [
    designImageReady ? "设计截图" : figmaReady ? "Figma 预览" : "缺设计稿",
    devReady ? "开发截图" : "缺开发截图",
    issues.length > 0 ? `${issues.length} 个问题` : "暂无问题",
  ];
  els.conclusionChips.innerHTML = chips.map((chip) => `<span>${chip}</span>`).join("");
}

function buildModuleTree() {
  return [
    { id: "top_left", type: "Header", name: "顶部左侧信息区", bbox: [0.02, 0.035, 0.18, 0.105], dynamic: true },
    { id: "top_center", type: "Header", name: "顶部中部信息区", bbox: [0.22, 0.04, 0.13, 0.11], dynamic: true },
    { id: "top_action_1", type: "Navigation", name: "顶部操作区 1", bbox: [0.36, 0.05, 0.21, 0.09] },
    { id: "top_action_2", type: "ButtonGroup", name: "顶部操作区 2", bbox: [0.61, 0.05, 0.16, 0.09] },
    { id: "top_action_3", type: "ButtonGroup", name: "顶部操作区 3", bbox: [0.8, 0.05, 0.17, 0.09] },
    { id: "content_left_primary", type: "Banner", name: "内容左侧主区域", bbox: [0.028, 0.2, 0.309, 0.58], dynamic: true },
    { id: "content_card_1", type: "Card", name: "内容卡片区 1", bbox: [0.357, 0.205, 0.308, 0.267] },
    { id: "content_card_2", type: "Card", name: "内容卡片区 2", bbox: [0.682, 0.205, 0.303, 0.267], dynamic: true },
    { id: "content_card_3", type: "Card", name: "内容卡片区 3", bbox: [0.357, 0.525, 0.308, 0.267] },
    { id: "content_card_4", type: "Card", name: "内容卡片区 4", bbox: [0.682, 0.525, 0.303, 0.267], dynamic: true },
    { id: "bottom_left", type: "Avatar", name: "底部左侧区域", bbox: [0.02, 0.84, 0.12, 0.14], dynamic: true },
    { id: "bottom_content", type: "Feed", name: "底部内容区", bbox: [0.14, 0.86, 0.6, 0.11], dynamic: true },
  ];
}

function recognizeComponents(modules) {
  return modules.map((module) => {
    const typeMap = {
      Header: "Text",
      Navigation: "Button",
      ButtonGroup: "Button",
      Banner: "Card",
      Card: "Card",
      Avatar: "Avatar",
      Feed: "Text",
    };
    return {
      id: `${module.id}_component`,
      moduleId: module.id,
      componentType: typeMap[module.type] || "Unknown",
      componentName: module.name,
      bbox: module.bbox,
    };
  });
}

function bboxToPercentBox(bbox) {
  return {
    x: Math.round((bbox[0] + bbox[2] / 2) * 100),
    y: Math.round((bbox[1] + bbox[3] / 2) * 100),
    width: Math.round(bbox[2] * 100),
    height: Math.round(bbox[3] * 100),
  };
}

function renderStructureQa(structure = qaStructure, currentIssues = issues) {
  els.moduleMapCount.textContent = `${structure.modules.length} modules`;
  els.componentMapCount.textContent = `${structure.components.length} components`;
  els.moduleMapList.innerHTML = structure.modules
    .map(
      (module) => `
        <div class="structure-item ${module.dynamic ? "muted" : ""}">
          <strong>${module.name}</strong>
          <span>${module.type} · anchor ${module.id}${module.dynamic ? " · 动态区域" : ""}</span>
        </div>
      `,
    )
    .join("");
  els.componentMapList.innerHTML = structure.components
    .map(
      (component) => `
        <div class="structure-item">
          <strong>${component.componentName}</strong>
          <span>${component.componentType} · ${component.moduleId}</span>
        </div>
      `,
    )
    .join("");
  const highConfidence = currentIssues.filter((issue) => (issue.confidence || 0) >= 0.95).length;
  const reviewNeeded = currentIssues.filter((issue) => (issue.confidence || 0) >= 0.7 && (issue.confidence || 0) < 0.95).length;
  const lowConfidence = currentIssues.filter((issue) => (issue.confidence || 0) < 0.7).length;
  els.confidenceSummary.textContent = `${highConfidence} 高可信`;
  els.confidenceList.innerHTML = `
    <div class="structure-item"><strong>高可信</strong><span>${highConfidence} 个 · 直接进入问题清单</span></div>
    <div class="structure-item"><strong>需复核</strong><span>${reviewNeeded} 个 · 建议人工确认</span></div>
    <div class="structure-item muted"><strong>低可信</strong><span>${lowConfidence} 个 · 默认折叠或过滤</span></div>
  `;
}

function parseFigmaUrl(rawUrl) {
  let url;
  try {
    url = new URL(rawUrl.trim());
  } catch {
    return null;
  }

  if (!url.hostname.includes("figma.com")) return null;

  const parts = url.pathname.split("/").filter(Boolean);
  const fileType = parts[0] || "";
  const fileKey = parts[1] || "";
  const nodeParam = url.searchParams.get("node-id");
  const nodeId = nodeParam ? nodeParam.replace(/-/g, ":") : "";
  const pageName = url.searchParams.get("page-id") || "";
  const supportedTypes = ["design", "file", "proto"];

  if (!supportedTypes.includes(fileType) || !fileKey) return null;

  return {
    fileType,
    fileKey,
    nodeId,
    pageName,
    url: url.href,
    fileName: parts[2] || "Imported",
  };
}

function buildFigmaEmbedUrl(result) {
  const type = result.fileType === "file" ? "file" : "design";
  const fileName = result.fileName || "Imported";
  const url = new URL(`https://embed.figma.com/${type}/${result.fileKey}/${fileName}`);
  if (result.nodeId) url.searchParams.set("node-id", result.nodeId.replace(/:/g, "-"));
  url.searchParams.set("embed-host", "share");
  return url.href;
}

function renderFigmaInfo(result) {
  if (!result) {
    els.figmaInfo.innerHTML = `
      <span class="figma-error">无法识别该链接。请粘贴 figma.com/design/... 或 figma.com/file/... 链接。</span>
    `;
    els.checkStatus.textContent = "Figma 链接识别失败";
    updateWorkflowState();
    return;
  }

  const embedUrl = buildFigmaEmbedUrl(result);
  currentFigmaLink = result;
  currentFigmaUrl = result.url;
  els.figmaDesignPreview.src = embedUrl;
  els.overlayFigma.src = embedUrl;
  els.designFrame.classList.add("has-figma");
  els.designFrame.classList.remove("has-image");
  document.querySelector("#compareView").classList.add("figma-compare");
  els.overlayFrame.classList.add("has-figma");
  if (els.devImage.src) els.overlayFrame.classList.add("has-image");
  els.designFileName.textContent = "Figma 画板";
  els.designMeta.textContent = result.nodeId ? `节点 ${result.nodeId}` : "Figma 文件预览";
  els.figmaFrameNote.textContent = "正在加载 Figma 画板预览...";
  setFlowStep(1);
  switchView("compare");

  window.setTimeout(() => {
    if (!els.designFrame.classList.contains("has-figma")) return;
    els.figmaFrameNote.textContent =
      "如果仍为空，请点击左侧打开源文件；当前浏览器可能限制本地 file:// 页面内嵌 Figma。";
  }, 3200);

  els.figmaInfo.innerHTML = `
    <dl>
      <div><dt>文件类型</dt><dd>${result.fileType}</dd></div>
      <div><dt>File key</dt><dd>${result.fileKey}</dd></div>
      <div><dt>Node id</dt><dd>${result.nodeId || "未指定，默认读取页面"}</dd></div>
      <div><dt>可用于验收</dt><dd>颜色 token、字号、坐标、组件尺寸、圆角、间距</dd></div>
    </dl>
    <button type="button" class="figma-open-button" id="openFigmaSourceBtn">打开 Figma 源文件</button>
    <p class="figma-source-url">${result.url}</p>
    <p>视觉预览已放入中间「设计稿」区域，并可在「叠加」视图中与开发截图人工对照。自动像素检测需要先把 Figma 画板截图化，后续可通过 Figma API 或 Codex Figma 工具接入。</p>
  `;
  document.querySelector("#openFigmaSourceBtn")?.addEventListener("click", openCurrentFigmaSource);
  els.checkStatus.textContent = result.nodeId ? "已识别 Figma 节点" : "已识别 Figma 文件";
  updateWorkflowState();
}

function openCurrentFigmaSource() {
  if (!currentFigmaUrl) return;
  const opened = window.open(currentFigmaUrl, "_blank", "noopener,noreferrer");
  if (!opened) {
    navigator.clipboard?.writeText(currentFigmaUrl);
    els.checkStatus.textContent = "浏览器拦截新窗口，已展示源文件链接";
    els.figmaInfo.querySelector(".figma-source-url")?.classList.add("visible");
  }
}

function handleParseFigmaUrl() {
  const result = parseFigmaUrl(els.figmaUrlInput.value);
  renderFigmaInfo(result);
}

function paintToHex(paint) {
  if (!paint || paint.type !== "SOLID" || !paint.color) return null;
  const alpha = paint.opacity ?? paint.color.a ?? 1;
  const r = Math.round((paint.color.r ?? 0) * 255);
  const g = Math.round((paint.color.g ?? 0) * 255);
  const b = Math.round((paint.color.b ?? 0) * 255);
  const hex = `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b
    .toString(16)
    .padStart(2, "0")}`.toUpperCase();
  return alpha < 1 ? `${hex} / ${Math.round(alpha * 100)}%` : hex;
}

function collectFigmaTokens(root) {
  const tokens = {
    colors: new Map(),
    typography: new Map(),
    sizes: [],
    radii: new Map(),
    spacing: new Map(),
    effects: new Map(),
  };

  const addMap = (map, key, label) => {
    if (!key && key !== 0) return;
    const value = String(key);
    map.set(value, { value, count: (map.get(value)?.count || 0) + 1, label });
  };

  const walk = (node) => {
    if (!node) return;
    const label = node.name || node.type || "Layer";

    for (const paint of [...(node.fills || []), ...(node.strokes || [])]) {
      const hex = paintToHex(paint);
      if (hex) addMap(tokens.colors, hex, label);
    }

    if (node.style) {
      if (node.style.fontSize) addMap(tokens.typography, `${node.style.fontSize}px`, label);
      if (node.style.fontFamily) addMap(tokens.typography, node.style.fontFamily, label);
      if (node.style.fontWeight) addMap(tokens.typography, `weight ${node.style.fontWeight}`, label);
      if (node.style.lineHeightPx) addMap(tokens.typography, `line-height ${Math.round(node.style.lineHeightPx)}px`, label);
    }

    if (node.absoluteBoundingBox) {
      const box = node.absoluteBoundingBox;
      tokens.sizes.push({
        name: label,
        x: Math.round(box.x),
        y: Math.round(box.y),
        width: Math.round(box.width),
        height: Math.round(box.height),
      });
    }

    if (typeof node.cornerRadius === "number") addMap(tokens.radii, `${node.cornerRadius}px`, label);
    for (const key of ["paddingLeft", "paddingRight", "paddingTop", "paddingBottom", "itemSpacing"]) {
      if (typeof node[key] === "number") addMap(tokens.spacing, `${key}: ${node[key]}px`, label);
    }

    for (const effect of node.effects || []) {
      if (effect.visible === false) continue;
      const shadow = effect.type === "DROP_SHADOW" || effect.type === "INNER_SHADOW";
      if (shadow) {
        addMap(
          tokens.effects,
          `${effect.type} x${effect.offset?.x || 0} y${effect.offset?.y || 0} blur${effect.radius || 0}`,
          label,
        );
      }
    }

    (node.children || []).forEach(walk);
  };

  walk(root);
  return tokens;
}

function tokenMapToHtml(title, map) {
  const entries = [...map.values()].sort((a, b) => b.count - a.count).slice(0, 18);
  if (entries.length === 0) return `<section><h3>${title}</h3><p>未读取到</p></section>`;
  return `
    <section>
      <h3>${title}</h3>
      <div class="token-list">
        ${entries
          .map(
            (item) => `
              <div class="token-item">
                <strong>${item.value}</strong>
                <span>${item.count} 处 · ${item.label || ""}</span>
              </div>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderFigmaTokens(tokens) {
  const sizes = tokens.sizes.slice(0, 16);
  els.figmaTokenPanel.innerHTML = `
    ${tokenMapToHtml("颜色", tokens.colors)}
    ${tokenMapToHtml("字体 / 字号", tokens.typography)}
    ${tokenMapToHtml("圆角", tokens.radii)}
    ${tokenMapToHtml("间距", tokens.spacing)}
    ${tokenMapToHtml("阴影", tokens.effects)}
    <section>
      <h3>坐标 / 尺寸</h3>
      <div class="token-list">
        ${sizes
          .map(
            (item) => `
              <div class="token-item">
                <strong>${item.name}</strong>
                <span>x ${item.x}, y ${item.y}, w ${item.width}, h ${item.height}</span>
              </div>
            `,
          )
          .join("") || "<p>未读取到</p>"}
      </div>
    </section>
  `;
}

function figmaPaintToCss(paints, fallback = "transparent") {
  const visiblePaint = (paints || []).find((paint) => paint.visible !== false);
  if (!visiblePaint) return fallback;
  if (visiblePaint.type === "SOLID" && visiblePaint.color) {
    const alpha = visiblePaint.opacity ?? visiblePaint.color.a ?? 1;
    const r = Math.round((visiblePaint.color.r ?? 0) * 255);
    const g = Math.round((visiblePaint.color.g ?? 0) * 255);
    const b = Math.round((visiblePaint.color.b ?? 0) * 255);
    return alpha < 1 ? `rgba(${r}, ${g}, ${b}, ${alpha})` : `rgb(${r}, ${g}, ${b})`;
  }
  if ((visiblePaint.type || "").includes("GRADIENT")) return fallback;
  return fallback;
}

function figmaNodeBox(node) {
  return node.absoluteBoundingBox || node.absoluteRenderBounds || null;
}

function figmaRootBounds(root) {
  const box = figmaNodeBox(root);
  if (box) return box;
  const childBoxes = (root.children || []).map(figmaNodeBox).filter(Boolean);
  if (childBoxes.length === 0) return { x: 0, y: 0, width: 360, height: 640 };
  const minX = Math.min(...childBoxes.map((item) => item.x));
  const minY = Math.min(...childBoxes.map((item) => item.y));
  const maxX = Math.max(...childBoxes.map((item) => item.x + item.width));
  const maxY = Math.max(...childBoxes.map((item) => item.y + item.height));
  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
}

function figmaLayerStyle(node, rootBox) {
  const box = figmaNodeBox(node);
  if (!box) return "";
  const fill = figmaPaintToCss(node.fills);
  const stroke = figmaPaintToCss(node.strokes);
  const radius = typeof node.cornerRadius === "number" ? node.cornerRadius : 0;
  const opacity = typeof node.opacity === "number" ? node.opacity : 1;
  return [
    `left:${Math.round(box.x - rootBox.x)}px`,
    `top:${Math.round(box.y - rootBox.y)}px`,
    `width:${Math.max(1, Math.round(box.width))}px`,
    `height:${Math.max(1, Math.round(box.height))}px`,
    fill !== "transparent" ? `background:${fill}` : "",
    stroke !== "transparent" ? `border:1px solid ${stroke}` : "",
    radius ? `border-radius:${radius}px` : "",
    opacity < 1 ? `opacity:${opacity}` : "",
  ]
    .filter(Boolean)
    .join(";");
}

function renderFigmaNode(node, rootBox, depth = 0) {
  if (!node || node.visible === false || !figmaNodeBox(node)) return "";
  const type = node.type || "";
  const style = figmaLayerStyle(node, rootBox);
  if (type === "TEXT") {
    const textStyle = node.style || {};
    const color = figmaPaintToCss(node.fills, "#111");
    return `
      <div class="figma-render-layer figma-render-text" style="${style}; color:${color}; font-size:${textStyle.fontSize || 12}px; font-weight:${
        textStyle.fontWeight || 400
      }; line-height:${textStyle.lineHeightPx || Math.round((textStyle.fontSize || 12) * 1.25)}px;">
        ${escapeHtml(node.characters || node.name || "")}
      </div>
    `;
  }

  const hasVisualFill = figmaPaintToCss(node.fills) !== "transparent" || figmaPaintToCss(node.strokes) !== "transparent";
  const children = (node.children || []).slice(0, 220).map((child) => renderFigmaNode(child, rootBox, depth + 1)).join("");
  if (children) return `${hasVisualFill ? `<div class="figma-render-layer" style="${style}"></div>` : ""}${children}`;
  if (["RECTANGLE", "ELLIPSE", "FRAME", "COMPONENT", "INSTANCE"].includes(type) || hasVisualFill) {
    return `<div class="figma-render-layer ${hasVisualFill ? "" : "figma-render-placeholder"}" style="${style}">${
      hasVisualFill ? "" : `<span class="figma-render-label">${escapeHtml(node.name || type)}</span>`
    }</div>`;
  }
  if (depth < 2) {
    return `<div class="figma-render-layer figma-render-placeholder" style="${style}"><span class="figma-render-label">${escapeHtml(
      node.name || type,
    )}</span></div>`;
  }
  return "";
}

function renderFigmaStructure(root) {
  const rootBox = figmaRootBounds(root);
  const viewportWidth = els.designFrame.clientWidth || 640;
  const viewportHeight = els.designFrame.clientHeight || 620;
  const scale = Math.min(1, (viewportWidth - 44) / rootBox.width, (viewportHeight - 44) / rootBox.height);
  const fill = figmaPaintToCss(root.fills, "#fff");
  els.figmaStructurePreview.innerHTML = `
    <div
      class="figma-render-artboard"
      style="width:${Math.round(rootBox.width)}px; height:${Math.round(rootBox.height)}px; background:${fill}; --figma-render-scale:${scale};"
    >
      ${(root.children || []).map((child) => renderFigmaNode(child, rootBox)).join("")}
    </div>
  `;
  els.designFrame.classList.add("has-figma-structure");
  els.designFrame.classList.add("has-figma");
  els.designFrame.classList.remove("has-image");
  els.designFileName.textContent = "Figma 结构";
  els.designMeta.textContent = `结构渲染 ${Math.round(rootBox.width)} x ${Math.round(rootBox.height)}`;
  els.checkStatus.textContent = "已渲染 Figma 结构";
  updateWorkflowState();
}

function clearFigmaStructurePreview() {
  els.designFrame.classList.remove("has-figma-structure");
  if (els.figmaStructurePreview) els.figmaStructurePreview.innerHTML = "";
}

async function readFigmaTokens() {
  if (!els.readFigmaTokensBtn || els.readFigmaTokensBtn.disabled) return;
  const parsed = parseFigmaUrl(els.figmaUrlInput.value);
  const token = els.figmaTokenInput.value.trim();
  if (!parsed || !token) {
    els.figmaTokenPanel.innerHTML = `<span class="figma-error">请先填写 Figma 链接和 API Token。</span>`;
    return;
  }

  const originalLabel = els.readFigmaTokensBtn.textContent;
  els.readFigmaTokensBtn.disabled = true;
  els.readFigmaTokensBtn.textContent = "读取中";
  els.figmaTokenPanel.innerHTML = `<span>正在读取 Figma 图层 token...</span>`;
  els.checkStatus.textContent = "正在读取 Figma token";

  try {
    if (window.location.protocol === "file:") {
      throw new Error("当前是 file:// 页面，无法稳定读取 Figma API");
    }
    const response = await fetch("/api/figma-node", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fileKey: parsed.fileKey, nodeId: parsed.nodeId, token }),
    });
    if (!response.ok) throw new Error(`Figma API ${response.status}`);
    const data = await response.json();
    const root = parsed.nodeId ? data.nodes?.[parsed.nodeId]?.document : data.document;
    if (!root) throw new Error("未找到 Figma 节点内容");
    renderFigmaTokens(collectFigmaTokens(root));
    renderFigmaStructure(root);
  } catch (error) {
    const isLocalFile = window.location.protocol === "file:";
    const extraHint = isLocalFile
      ? " 当前页面通过 file:// 打开，浏览器可能拦截 Figma API 请求。请用本地服务访问页面后再试。"
      : "";
    els.figmaTokenPanel.innerHTML = `<span class="figma-error">读取失败：${error.message}。请确认 Token 权限和文件访问权限。${extraHint}</span>`;
    els.checkStatus.textContent = "Figma token 读取失败";
  } finally {
    els.readFigmaTokensBtn.disabled = false;
    els.readFigmaTokensBtn.textContent = originalLabel;
  }
}

function renderPages() {
  els.pageList.innerHTML = pages
    .map(
      (page) => `
        <button class="page-item ${page.id === activePageId ? "active" : ""}" data-page-id="${page.id}">
          <span>
            <strong>${page.name}</strong>
            <span>${page.status}</span>
          </span>
          <small>${page.id === activePageId ? "当前" : "查看"}</small>
        </button>
      `,
    )
    .join("");

  document.querySelectorAll(".page-item").forEach((button) => {
    button.addEventListener("click", () => {
      activePageId = Number(button.dataset.pageId);
      const page = pages.find((item) => item.id === activePageId);
      els.currentPageTitle.textContent = page.name;
      renderPages();
    });
  });
}

function readImage(input, image, mirror, frame, fileNameEl, metaEl) {
  const file = input.files?.[0];
  if (!file) return;

  issues = [];
  selectedPoint = null;
  els.checkStatus.textContent = "截图已更新，等待检测";
  pages.find((item) => item.id === activePageId).status = "待检测";
  renderPages();
  renderIssues();

  const reader = new FileReader();
  reader.onload = () => {
    image.src = reader.result;
    mirror.src = reader.result;
    frame.classList.add("has-image");
    if (frame === els.designFrame) {
      clearFigmaStructurePreview();
      frame.classList.remove("has-figma");
      document.querySelector("#compareView").classList.remove("figma-compare");
      els.figmaDesignPreview.src = "";
      els.overlayFrame.classList.remove("has-figma");
      els.overlayFigma.src = "";
      els.figmaFrameNote.textContent = "正在加载 Figma 画板预览...";
    }
    if (els.designImage.src && els.devImage.src) {
      els.overlayFrame.classList.add("has-image");
    }
    updateWorkflowState();
  };
  reader.readAsDataURL(file);
  fileNameEl.textContent = file.name;

  image.onload = () => {
    metaEl.textContent = `${image.naturalWidth} x ${image.naturalHeight}`;
    syncPinsLayersToImages();
    if (image === els.devImage) {
      setFlowStep(2);
      renderIssues();
    }
    renderAnnotationPage();
    maybeAutoDetectAfterUpload();
  };
}

function imagesReady() {
  return (
    els.designImage.src &&
    els.devImage.src &&
    els.designImage.complete &&
    els.devImage.complete &&
    els.designImage.naturalWidth > 0 &&
    els.devImage.naturalWidth > 0
  );
}

function hasFigmaDesignReference() {
  return els.designFrame.classList.contains("has-figma") && Boolean(els.figmaDesignPreview.src);
}

function applyDetectionResult({ switchToDiff = false } = {}) {
  if (!imagesReady()) {
    issues = [];
    qaStructure = { modules: [], components: [], ignoreRegions: [], dynamicRegions: [] };
    els.checkStatus.textContent =
      hasFigmaDesignReference() && els.devImage.src
        ? "Figma 预览无法做像素检测，请先导出画板截图或接入 Figma API"
        : "请先上传设计稿和开发截图";
    pages.find((item) => item.id === activePageId).status =
      hasFigmaDesignReference() && els.devImage.src ? "需截图化" : "待上传";
  renderPages();
  renderIssues();
  renderStructureQa(qaStructure, issues);
  setFlowStep(2);
  if (switchToDiff) switchView(hasFigmaDesignReference() && els.devImage.src ? "overlay" : "diff");
  return;
  }

  const generated = analyzeVisualDiffV2().filter((issue) => issue.confidence >= 0.66);
  qaStructure.modules = generated.map((issue) => ({
    id: issue.moduleId,
    type: issue.componentType,
    name: issue.module,
    bbox: [
      issue.bboxPercent.left / 100,
      issue.bboxPercent.top / 100,
      issue.bboxPercent.width / 100,
      issue.bboxPercent.height / 100,
    ],
  }));
  qaStructure.components = generated.map((issue) => ({
    id: `${issue.moduleId}_component`,
    moduleId: issue.moduleId,
    componentType: issue.componentType,
    componentName: issue.component,
    bbox: [
      issue.bboxPercent.left / 100,
      issue.bboxPercent.top / 100,
      issue.bboxPercent.width / 100,
      issue.bboxPercent.height / 100,
    ],
  }));
  qaStructure.dynamicRegions = [];
  qaStructure.ignoreRegions = [];
  issues = generated.slice(0, Number(els.densitySlider.value) === 3 ? 18 : 12);
  activeDimension = "all";
  const layoutCount = issues.filter((issue) => issueDimension(issue) === "layout").length;
  const contentCount = issues.filter((issue) => issueDimension(issue) === "content").length;
  els.checkStatus.textContent =
    generated.length > 0
      ? `检测到 ${generated.length} 个像素级差异区域，错位 ${layoutCount} 个，内容 ${contentCount} 个`
      : "未发现明显差异，可手动标注";
  pages.find((item) => item.id === activePageId).status =
    issues.length > 0 ? `已标注 ${issues.length} 项` : "未发现问题";
  renderPages();
  renderIssues();
  renderStructureQa(qaStructure, issues);
  setFlowStep(2);
  if (switchToDiff) switchView("diff");
}

function maybeAutoDetectAfterUpload() {
  if (!imagesReady()) return;
  window.clearTimeout(autoDetectTimer);
  autoDetectTimer = window.setTimeout(() => applyDetectionResult({ switchToDiff: false }), 120);
}

function syncPinLayerToImage(layer, image, frame) {
  if (!layer || !image || !frame?.classList.contains("has-image")) return;
  const width = image.offsetWidth;
  const height = image.offsetHeight;
  if (!width || !height) return;
  layer.style.left = `${image.offsetLeft}px`;
  layer.style.top = `${image.offsetTop}px`;
  layer.style.width = `${width}px`;
  layer.style.height = `${height}px`;
}

function syncPinsLayersToImages() {
  syncPinLayerToImage(els.pinsLayer, els.devImage, els.devFrame);
  syncPinLayerToImage(els.designPinsLayer, els.designImage, els.designFrame);
  syncPinLayerToImage(els.annotationDevPins, els.annotationDevImage, els.annotationDevFrame);
  syncPinLayerToImage(els.annotationDesignPins, els.annotationDesignImage, els.annotationDesignFrame);
}

function findModuleForIssue(issue) {
  return qaStructure.modules.find((module) => {
    const [x, y, width, height] = module.bbox;
    const px = issue.x / 100;
    const py = issue.y / 100;
    return px >= x && px <= x + width && py >= y && py <= y + height;
  });
}

function enrichStructuredIssue(issue) {
  const module = findModuleForIssue(issue) || qaStructure.modules[0] || { id: "unknown", name: "未知模块", type: "Unknown", bbox: [0, 0, 1, 1] };
  const component =
    qaStructure.components.find((item) => item.moduleId === module.id) || {
      id: `${module.id}_component`,
      componentType: "Unknown",
      componentName: module.name,
      bbox: module.bbox,
    };
  const [anchorX, anchorY] = module.bbox;
  const relativePosition = [
    Math.round((issue.x / 100 - anchorX) * 1000) / 10,
    Math.round((issue.y / 100 - anchorY) * 1000) / 10,
  ];
  const baseConfidence = issue.type.includes("模块") ? 0.94 : issue.type.includes("内容") ? 0.82 : 0.76;
  const dynamicPenalty = module.dynamic ? 0.18 : 0;
  const priorityBoost = issue.priority === "高" ? 0.05 : 0;
  const confidence = Math.max(0.45, Math.min(0.98, baseConfidence + priorityBoost - dynamicPenalty));
  return {
    ...issue,
    module: module.name,
    moduleId: module.id,
    component: component.componentName,
    componentType: component.componentType,
    anchor: module.id,
    relativePosition,
    clusterId: `${module.id}_${issueDimension(issue)}_${Math.round((issue.x || 0) / 8)}_${Math.round((issue.y || 0) / 6)}`,
    confidence: Math.round(confidence * 100) / 100,
    dynamicRegion: Boolean(module.dynamic),
  };
}

function clusterStructuredIssues(sourceIssues) {
  const clusters = new Map();
  for (const issue of sourceIssues) {
    const existing = clusters.get(issue.clusterId);
    if (!existing || issue.confidence > existing.confidence) {
      clusters.set(issue.clusterId, { ...issue, issueCount: (existing?.issueCount || 0) + 1 });
    } else {
      existing.issueCount = (existing.issueCount || 1) + 1;
    }
  }
  return [...clusters.values()].sort((a, b) => b.confidence - a.confidence);
}

function priorityCode(priority) {
  if (priority === "高") return "P0";
  if (priority === "中") return "P1";
  return "P2";
}

function getIssueFixSuggestion(issue) {
  if (issue.fixSuggestion) return issue.fixSuggestion;
  if (issue.type.includes("错位") || issue.type.includes("位置")) {
    return "按模块 bbox 回调容器 X/Y 坐标，优先修正父容器 margin、padding 或约束关系。";
  }
  if (issue.type.includes("颜色")) {
    return "核对设计 token 与开发色值，替换为设计稿对应的颜色变量。";
  }
  if (issue.type.includes("内容")) {
    return "核对文案、图标、图片资源和接口数据，确认内容源与设计稿一致。";
  }
  return "按组件规则复核尺寸、圆角、透明度、阴影和间距 token。";
}

function buildIssueDetailRows(issue) {
  return [
    ["区域", issue.module || "未定位"],
    ["类型", issue.componentType || "Unknown"],
    ["像素", issue.bboxPx ? `x:${issue.bboxPx.x} y:${issue.bboxPx.y} w:${issue.bboxPx.width} h:${issue.bboxPx.height}` : "未计算"],
    ["置信度", `${Math.round((issue.confidence || 0) * 100)}%`],
  ];
}

function boundsToIssueBox(bounds, fallback = {}) {
  if (bounds) {
    const left = Math.max(0, Math.min(99, bounds.x1 * 100));
    const top = Math.max(0, Math.min(99, bounds.y1 * 100));
    const right = Math.max(left + 0.8, Math.min(100, bounds.x2 * 100));
    const bottom = Math.max(top + 0.8, Math.min(100, bounds.y2 * 100));
    return {
      left,
      top,
      width: right - left,
      height: bottom - top,
      x: left + (right - left) / 2,
      y: top + (bottom - top) / 2,
    };
  }
  const width = fallback.width || 8;
  const height = fallback.height || 5;
  const left = Math.min(98 - width, Math.max(0, (fallback.x || 50) - width / 2));
  const top = Math.min(98 - height, Math.max(0, (fallback.y || 50) - height / 2));
  return { left, top, width, height, x: left + width / 2, y: top + height / 2 };
}

function getIssueBox(issue, minWidth = 5.5, minHeight = 3.4) {
  const box = issue.bboxPercent || boundsToIssueBox(null, issue);
  const width = Math.max(minWidth, box.width || issue.width || minWidth);
  const height = Math.max(minHeight, box.height || issue.height || minHeight);
  const left = Math.min(99 - width, Math.max(0, box.left ?? (issue.x || 50) - width / 2));
  const top = Math.min(99 - height, Math.max(0, box.top ?? (issue.y || 50) - height / 2));
  return {
    left,
    top,
    width,
    height,
    x: left + width / 2,
    y: top + height / 2,
  };
}

function renderAnnotationMarkers(target, sourceIssues, side) {
  if (!target) return;
  const visibleIssues = sourceIssues.slice(0, 12);
  target.innerHTML = visibleIssues
    .map((issue, index) => {
      const box = getIssueBox(issue);
      const isActive = index === activeAnnotationIndex;
      const markerX = Math.max(5, Math.min(95, box.x));
      const markerY = Math.max(7, Math.min(96, box.top));
      return `
        <button class="annotation-marker ${isActive ? "active" : ""}" data-annotation-index="${index}" style="--x:${markerX}%; --y:${markerY}%; --left:${box.left}%; --top:${box.top}%; --width:${box.width}%; --height:${box.height}%;" aria-label="${side}问题 ${index + 1}">
          <span class="annotation-box" aria-hidden="true"></span>
          <span class="annotation-guide" aria-hidden="true"></span>
          <span class="annotation-number" data-number="${index + 1}" aria-hidden="true"></span>
        </button>
      `;
    })
    .join("");

  target.querySelectorAll("[data-annotation-index]").forEach((marker) => {
    marker.addEventListener("click", () => {
      activeAnnotationIndex = Number(marker.dataset.annotationIndex);
      renderAnnotationPage();
    });
  });
}

function renderVisualReviewPins(target, sourceIssues, activeIndex = 0) {
  if (!target) return;
  const visibleIssues = sourceIssues.slice(0, 18);
  target.innerHTML = visibleIssues
    .map((issue, index) => {
      const box = getIssueBox(issue, 4.5, 3);
      const pinX = Math.max(5, Math.min(95, box.x));
      const pinY = Math.max(7, Math.min(96, box.top));
      const tone = index % 4;
      return `
        <button class="qa-review-mark tone-${tone} ${index === activeIndex ? "active" : ""}" data-issue-index="${index}" style="--x:${pinX}%; --y:${pinY}%; --left:${box.left}%; --top:${box.top}%; --width:${box.width}%; --height:${box.height}%;" aria-label="问题 ${index + 1}">
          <span class="qa-review-box" aria-hidden="true"></span>
          <span class="qa-cross-line x" aria-hidden="true"></span>
          <span class="qa-cross-line y" aria-hidden="true"></span>
          <span class="qa-review-number" data-number="${index + 1}" aria-hidden="true"></span>
        </button>
      `;
    })
    .join("");

  target.querySelectorAll("[data-issue-index]").forEach((marker) => {
    marker.addEventListener("click", () => {
      activeIssueIndex = Number(marker.dataset.issueIndex);
      activeAnnotationIndex = activeIssueIndex;
      renderIssues();
    });
  });
}

function renderAnnotationPage() {
  if (!els.annotationIssueList) return;

  const designReady = hasDesignImage();
  const devReady = hasDevImage();
  els.annotationDesignFrame.classList.toggle("has-image", designReady);
  els.annotationDevFrame.classList.toggle("has-image", devReady);
  els.annotationDesignImage.src = designReady ? els.designImage.src : "";
  els.annotationDevImage.src = devReady ? els.devImage.src : "";
  els.annotationDesignMeta.textContent = designReady ? els.designMeta.textContent : "等待上传";
  els.annotationDevMeta.textContent = devReady ? els.devMeta.textContent : "等待上传";
  requestAnimationFrame(syncPinsLayersToImages);

  const sourceIssues = issues.slice(0, 12);
  activeAnnotationIndex = Math.min(activeAnnotationIndex, Math.max(0, sourceIssues.length - 1));
  if (els.annotationDesignPins) els.annotationDesignPins.innerHTML = "";
  renderAnnotationMarkers(els.annotationDevPins, sourceIssues, "开发截图");

  if (!designReady || !devReady) {
    els.annotationStatus.textContent = "缺少截图";
  } else if (sourceIssues.length === 0) {
    els.annotationStatus.textContent = "等待生成问题";
  } else {
    els.annotationStatus.textContent = `已生成 ${sourceIssues.length} 条标注`;
  }
  els.annotationIssueSummary.textContent = `${sourceIssues.length} issues`;

  els.annotationIssueList.innerHTML =
    sourceIssues.length === 0
      ? `<div class="issue-empty">暂无结构化问题。先在视觉验收页点击“自动检测”，或在开发截图上手动添加标注。</div>`
      : sourceIssues
          .map((issue, index) => {
            const rows = buildIssueDetailRows(issue)
              .map(([label, value]) => `<span>${label}</span><strong>${value}</strong>`)
              .join("");
            return `
              <article class="annotation-issue-card ${index === activeAnnotationIndex ? "active" : ""}" data-annotation-index="${index}">
                <div class="annotation-issue-head">
                  <span class="annotation-issue-number">${String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>${issue.type}</strong>
                    <small>${priorityCode(issue.priority)} · ${issue.priority}优先级</small>
                  </div>
                </div>
                <p>${issue.text}</p>
                <div class="annotation-issue-meta">${rows}</div>
                <div class="annotation-fix">
                  <span>修复建议</span>
                  <p>${getIssueFixSuggestion(issue)}</p>
                </div>
                <div class="review-actions">
                  <button type="button">接受</button>
                  <button type="button">忽略</button>
                  <button type="button">指派开发</button>
                </div>
              </article>
            `;
          })
          .join("");

  els.annotationIssueList.querySelectorAll("[data-annotation-index]").forEach((card) => {
    card.addEventListener("click", () => {
      activeAnnotationIndex = Number(card.dataset.annotationIndex);
      renderAnnotationPage();
    });
  });
}

function renderIssues() {
  syncPinsLayersToImages();
  updateDimensionState();
  const visibleIssues = getVisibleIssues();
  activeIssueIndex = Math.min(activeIssueIndex, Math.max(0, visibleIssues.length - 1));
  els.issueList.innerHTML =
    visibleIssues.length === 0
      ? `<div class="issue-empty">${issues.length === 0 ? "暂无问题。上传两张截图后点击自动检测，或在开发截图上手动添加标注。" : "当前维度暂无问题，可切换到其他维度查看。"}</div>`
      : visibleIssues
          .map(
            (issue, index) => `
        <article class="issue-item ${index === activeIssueIndex ? "active" : ""}" data-issue-index="${index}" data-issue-number="${index + 1}">
          <div class="issue-head">
            <span class="issue-badge">${issue.type}</span>
            <span class="issue-priority">${issue.priority}</span>
          </div>
          <p>${issue.text}</p>
          <small>区域：${issue.module || "未定位"} · 类型：${issue.componentType || "Unknown"} · ${
            issue.bboxPx ? `bbox：x${issue.bboxPx.x} y${issue.bboxPx.y} w${issue.bboxPx.width} h${issue.bboxPx.height}` : `anchor：${issue.anchor || "global"}`
          } · 置信度：${Math.round((issue.confidence || 0) * 100)}%${
            issue.issueCount > 1 ? ` · 已聚合 ${issue.issueCount} 个相邻问题` : ""
          }</small>
        </article>
      `,
          )
          .join("");

  document.querySelectorAll(".issue-item[data-issue-index]").forEach((item) => {
    item.addEventListener("click", () => {
      activeIssueIndex = Number(item.dataset.issueIndex);
      renderIssues();
    });
  });

  const focusedIssue = visibleIssues[activeIssueIndex];
  renderVisualReviewPins(els.pinsLayer, visibleIssues, activeIssueIndex);
  if (els.designPinsLayer) els.designPinsLayer.innerHTML = "";

  if (issues.length === 0 && els.devFrame.classList.contains("has-image")) {
    const hintText = hasFigmaDesignReference()
      ? "当前左侧为 Figma 画板。浏览器无法直接读取 Figma iframe 像素，请在右侧开发截图上点击位置添加人工标注，或使用叠加视图调透明度对照。"
      : "已显示开发截图。点击截图位置可添加手动标注，或点击自动检测重新分析。";
    els.pinsLayer.innerHTML = `
      <div class="annotation-hint">
        <strong>暂无标注信息</strong>
        <span>${hintText}</span>
      </div>
    `;
    if (els.designPinsLayer) els.designPinsLayer.innerHTML = "";
  }

  if (selectedPoint) {
    els.pinsLayer.insertAdjacentHTML(
      "beforeend",
      `<span class="draft-pin" style="left:${selectedPoint.x}%; top:${selectedPoint.y}%"></span>`,
    );
  }

  const highCount = issues.filter((issue) => issue.priority === "高").length;
  const score = issues.length === 0 ? 100 : Math.max(58, 96 - issues.length * 5 - highCount * 5);
  els.issueCount.textContent = issues.length;
  els.passCount.textContent = Math.max(0, 16 - issues.length);
  els.riskCount.textContent = highCount;
  els.scoreValue.textContent = score;
  els.scoreBar.style.width = `${score}%`;
  renderDiffCards();
  renderAnnotationPage();
  updateWorkflowState();
}

function renderDiffCards() {
  if (!els.devImage.src) {
    els.diffGrid.innerHTML = `<div class="diff-empty">上传开发截图后查看差异热区</div>`;
    return;
  }

  const visibleIssues = getVisibleIssues();
  const markers = visibleIssues
    .slice(0, 12)
    .map((issue, index) => {
      const width = issue.width || 12;
      const height = issue.height || 7;
      const left = Math.min(96 - width, Math.max(0, issue.x - width / 2));
      const top = Math.min(96 - height, Math.max(0, issue.y - height / 2));
      return `
        <div class="diff-marker" style="left:${left}%; top:${top}%; width:${width}%; height:${height}%">
          <span class="diff-index">${index + 1}</span>
          <div class="diff-label">
            <strong>${issue.type}</strong>
            <span>${issue.text}</span>
          </div>
        </div>
      `;
    })
    .join("");
  const legend = visibleIssues
    .slice(0, 12)
    .map(
      (issue, index) => `
        <article class="diff-legend-item">
          <span>${index + 1}</span>
          <div>
            <strong>${issue.type}</strong>
            <p>${issue.text}</p>
          </div>
          <em>${issue.priority}</em>
        </article>
      `,
    )
    .join("");

  els.diffGrid.innerHTML = `
    <div class="diff-shot">
      <img src="${els.devImage.src}" alt="开发截图差异底图" />
      ${els.designImage.src ? `<img class="diff-design-image" src="${els.designImage.src}" alt="设计稿轮廓叠加" />` : ""}
      <div class="diff-overlay">${markers}</div>
      ${
        visibleIssues.length > 0
          ? `<div class="diff-legend">${legend}</div>`
          : `<div class="diff-legend diff-legend-empty">当前维度暂无问题，可切换其他维度或点击开发截图添加手动标注。</div>`
      }
    </div>
  `;
}

function addIssue() {
  const text = els.issueText.value.trim() || "手动标注问题，待补充详细说明。";
  const seed = issues.length + 1;
  const point = selectedPoint || {
    x: 22 + ((seed * 17) % 58),
    y: 18 + ((seed * 23) % 64),
  };
  issues.unshift({
    type: activeDimension === "layout" ? "位置偏移" : activeDimension === "style" ? "样式差异" : els.issueType.value,
    text,
    priority: els.issuePriority.value,
    x: point.x,
    y: point.y,
  });
  selectedPoint = null;
  els.issueText.value = "";
  pages.find((item) => item.id === activePageId).status = `已标注 ${issues.length} 项`;
  renderPages();
  renderIssues();
}

function switchView(view) {
  document.querySelectorAll(".segmented button").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === view);
  });
  document.querySelector("#compareView").classList.toggle("active", view === "compare");
  document.querySelector("#overlayView").classList.toggle("active", view === "overlay");
  document.querySelector("#diffView").classList.toggle("active", view === "diff");
}

function analyzeVisualDiff() {
  if (!els.designImage.complete || !els.devImage.complete || !els.designImage.src || !els.devImage.src) {
    return [];
  }

  const density = Number(els.densitySlider.value);
  const width = density === 3 ? 720 : density === 2 ? 600 : 480;
  const designRatio = els.designImage.naturalHeight / els.designImage.naturalWidth;
  const devRatio = els.devImage.naturalHeight / els.devImage.naturalWidth;
  const height = Math.max(220, Math.round(width * Math.max(designRatio, devRatio)));
  const cellCountX = density === 3 ? 48 : density === 2 ? 34 : 24;
  const cellCountY = density === 3 ? 72 : density === 2 ? 50 : 34;
  const cellWidth = Math.floor(width / cellCountX);
  const cellHeight = Math.floor(height / cellCountY);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", { willReadFrequently: true });

  canvas.width = width;
  canvas.height = height;
  context.clearRect(0, 0, width, height);
  context.drawImage(els.designImage, 0, 0, width, Math.round(width * designRatio));
  const designData = context.getImageData(0, 0, width, height).data;

  context.clearRect(0, 0, width, height);
  context.drawImage(els.devImage, 0, 0, width, Math.round(width * devRatio));
  const devData = context.getImageData(0, 0, width, height).data;

  const cells = [];

  const luminance = (data, x, y) => {
    const safeX = Math.min(width - 1, Math.max(0, x));
    const safeY = Math.min(height - 1, Math.max(0, y));
    const index = (safeY * width + safeX) * 4;
    return data[index] * 0.299 + data[index + 1] * 0.587 + data[index + 2] * 0.114;
  };

  const edgeStrength = (data, x, y) => {
    const horizontal = Math.abs(luminance(data, x + 1, y) - luminance(data, x - 1, y));
    const vertical = Math.abs(luminance(data, x, y + 1) - luminance(data, x, y - 1));
    return horizontal + vertical;
  };

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const toHex = (value) => Math.round(clamp(value, 0, 255)).toString(16).padStart(2, "0").toUpperCase();
  const rgbToHex = (rgb) => `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`;
  const pxToDp = (value) => Math.round(value * (els.devImage.naturalWidth / width));

  const averageColor = (data, bounds) => {
    const startX = Math.round(width * bounds.x1);
    const endX = Math.round(width * bounds.x2);
    const startY = Math.round(height * bounds.y1);
    const endY = Math.round(height * bounds.y2);
    let total = 0;
    let r = 0;
    let g = 0;
    let b = 0;

    for (let y = startY; y < endY; y += 2) {
      for (let x = startX; x < endX; x += 2) {
        const index = (y * width + x) * 4;
        r += data[index];
        g += data[index + 1];
        b += data[index + 2];
        total += 1;
      }
    }

    return {
      r: r / Math.max(1, total),
      g: g / Math.max(1, total),
      b: b / Math.max(1, total),
    };
  };

  const compareBounds = (bounds, shiftX = 0, shiftY = 0) => {
    const startX = Math.round(width * bounds.x1);
    const endX = Math.round(width * bounds.x2);
    const startY = Math.round(height * bounds.y1);
    const endY = Math.round(height * bounds.y2);
    let total = 0;
    let diff = 0;

    for (let y = startY; y < endY; y += 2) {
      for (let x = startX; x < endX; x += 2) {
        const devX = clamp(x + shiftX, 0, width - 1);
        const devY = clamp(y + shiftY, 0, height - 1);
        const designIndex = (y * width + x) * 4;
        const devIndex = (devY * width + devX) * 4;
        diff +=
          Math.abs(designData[designIndex] - devData[devIndex]) +
          Math.abs(designData[designIndex + 1] - devData[devIndex + 1]) +
          Math.abs(designData[designIndex + 2] - devData[devIndex + 2]) +
          Math.abs(edgeStrength(designData, x, y) - edgeStrength(devData, devX, devY)) * 1.25;
        total += 1;
      }
    }

    return diff / Math.max(1, total);
  };

  const estimateShift = (bounds, maxX = 12, maxY = 10) => {
    const baseline = compareBounds(bounds);
    let best = { average: baseline, x: 0, y: 0 };

    for (let y = -maxY; y <= maxY; y += 2) {
      for (let x = -maxX; x <= maxX; x += 2) {
        if (x === 0 && y === 0) continue;
        const average = compareBounds(bounds, x, y);
        if (average < best.average) best = { average, x, y };
      }
    }

    return {
      x: pxToDp(best.x),
      y: pxToDp(best.y),
      improvement: baseline - best.average,
    };
  };

  const buildIssueCopy = (cell, isTopBar, isEdgeShift) => {
    const bounds = cell.bounds || {
      x1: clamp((cell.x - (cell.width || 5) / 2) / 100, 0, 0.98),
      x2: clamp((cell.x + (cell.width || 5) / 2) / 100, 0.02, 1),
      y1: clamp((cell.y - (cell.height || 4) / 2) / 100, 0, 0.98),
      y2: clamp((cell.y + (cell.height || 4) / 2) / 100, 0.02, 1),
    };
    const designColor = averageColor(designData, bounds);
    const devColor = averageColor(devData, bounds);
    const rgbDelta = Math.round(
      Math.abs(designColor.r - devColor.r) +
        Math.abs(designColor.g - devColor.g) +
        Math.abs(designColor.b - devColor.b),
    );
    const shift =
      cell.source === "topbar-shift"
        ? { x: pxToDp(cell.shiftX), y: pxToDp(cell.shiftY), improvement: cell.averageEdgeDelta }
        : estimateShift(bounds, isTopBar ? 16 : 10, isTopBar ? 12 : 8);
    const shiftText = `X ${shift.x > 0 ? "+" : ""}${shift.x}dp / Y ${shift.y > 0 ? "+" : ""}${shift.y}dp`;
    const colorText = `设计 ${rgbToHex(designColor)}，开发 ${rgbToHex(devColor)}，RGB 差值 ${rgbDelta}`;

    if (cell.source === "topbar-shift") {
      return {
        type: "顶部栏位置偏移",
        text: `${cell.regionName}错位：${shiftText}。建议按设计稿位置回调对应元素；${colorText}。`,
      };
    }

    if (rgbDelta > 42 && cell.averageDelta > cell.averageEdgeDelta * 1.2) {
      return {
        type: "颜色差异",
        text: `颜色不一致：${colorText}。建议核对该区域色值或 token。位置偏移参考：${shiftText}。`,
      };
    }

    if (isTopBar) {
      return {
        type: "顶部栏位置偏移",
        text: `顶部元素错位：${shiftText}。重点核对返回按钮、标题文字或右侧信息的 X/Y 坐标；${colorText}。`,
      };
    }

    if (isEdgeShift || Math.abs(shift.x) + Math.abs(shift.y) >= 2) {
      return {
        type: "位置偏移",
        text: `元素位置偏移：${shiftText}。建议检查该卡片/文字/按钮的 left、top、margin 或 padding；${colorText}。`,
      };
    }

    return {
      type: "样式差异",
      text: `样式差异：${colorText}；局部位置参考 ${shiftText}。建议核对尺寸、圆角、边框或间距。`,
    };
  };

  const scanTopBarMicroDiffs = () => {
    const topCells = [];
    const topLimit = Math.round(height * 0.24);
    const microX = 96;
    const microY = 28;
    const microWidth = Math.max(4, Math.floor(width / microX));
    const microHeight = Math.max(4, Math.floor(topLimit / microY));

    for (let row = 0; row < microY; row += 1) {
      for (let col = 0; col < microX; col += 1) {
        let total = 0;
        let changed = 0;
        let edgeChanged = 0;
        let deltaSum = 0;
        let edgeSum = 0;

        const startX = col * microWidth;
        const endX = Math.min(width, (col + 1) * microWidth);
        const startY = row * microHeight;
        const endY = Math.min(topLimit, (row + 1) * microHeight);

        for (let y = startY; y < endY; y += 1) {
          for (let x = startX; x < endX; x += 1) {
            const index = (y * width + x) * 4;
            const delta =
              Math.abs(designData[index] - devData[index]) +
              Math.abs(designData[index + 1] - devData[index + 1]) +
              Math.abs(designData[index + 2] - devData[index + 2]);
            const edge = Math.abs(edgeStrength(designData, x, y) - edgeStrength(devData, x, y));
            total += 1;
            deltaSum += delta;
            edgeSum += edge;
            if (delta > 16) changed += 1;
            if (edge > 9) edgeChanged += 1;
          }
        }

        const changedRatio = changed / Math.max(1, total);
        const edgeRatio = edgeChanged / Math.max(1, total);
        const averageDelta = deltaSum / Math.max(1, total);
        const averageEdgeDelta = edgeSum / Math.max(1, total);
        const score = changedRatio * averageDelta * 1.4 + edgeRatio * averageEdgeDelta * 2.4;

        if (score > 1.25 || edgeRatio > 0.08 || changedRatio > 0.1) {
          topCells.push({
            source: "topbar",
            score: score + 8,
            changedRatio,
            edgeRatio,
            averageDelta,
            averageEdgeDelta,
          x: Math.round(((startX + endX) / 2 / width) * 100),
          y: Math.round(((startY + endY) / 2 / height) * 100),
          bounds: {
            x1: startX / width,
            x2: endX / width,
            y1: startY / height,
            y2: endY / height,
          },
        });
      }
    }
    }

    const topClusters = [];
    for (const cell of topCells.sort((a, b) => b.score - a.score)) {
      const overlaps = topClusters.some(
        (existing) => Math.abs(existing.x - cell.x) < 2.2 && Math.abs(existing.y - cell.y) < 1.7,
      );
      if (!overlaps) topClusters.push(cell);
      if (topClusters.length >= 18) break;
    }
    return topClusters;
  };

  const scanTopBarRegionShifts = () => {
    const regions = [
      { name: "返回按钮区域", x1: 0.02, x2: 0.22, y1: 0.035, y2: 0.18 },
      { name: "标题文字区域", x1: 0.22, x2: 0.78, y1: 0.035, y2: 0.2 },
      { name: "右侧信息区域", x1: 0.76, x2: 0.98, y1: 0.035, y2: 0.2 },
      { name: "顶部状态信息", x1: 0.04, x2: 0.96, y1: 0.0, y2: 0.085 },
    ];

    const compareRegion = (region, shiftX = 0, shiftY = 0) => {
      const startX = Math.round(width * region.x1);
      const endX = Math.round(width * region.x2);
      const startY = Math.round(height * region.y1);
      const endY = Math.round(height * region.y2);
      let total = 0;
      let diff = 0;
      let edgePresence = 0;

      for (let y = startY; y < endY; y += 2) {
        for (let x = startX; x < endX; x += 2) {
          const devX = Math.min(width - 1, Math.max(0, x + shiftX));
          const devY = Math.min(height - 1, Math.max(0, y + shiftY));
          const designIndex = (y * width + x) * 4;
          const devIndex = (devY * width + devX) * 4;
          const colorDiff =
            Math.abs(designData[designIndex] - devData[devIndex]) +
            Math.abs(designData[designIndex + 1] - devData[devIndex + 1]) +
            Math.abs(designData[designIndex + 2] - devData[devIndex + 2]);
          const designEdge = edgeStrength(designData, x, y);
          const devEdge = edgeStrength(devData, devX, devY);
          diff += colorDiff + Math.abs(designEdge - devEdge) * 1.4;
          if (designEdge > 14 || devEdge > 14) edgePresence += 1;
          total += 1;
        }
      }

      return {
        average: diff / Math.max(1, total),
        edgeRatio: edgePresence / Math.max(1, total),
      };
    };

    return regions
      .map((region) => {
        const baseline = compareRegion(region);
        let best = { average: baseline.average, x: 0, y: 0 };

        for (let y = -10; y <= 10; y += 2) {
          for (let x = -14; x <= 14; x += 2) {
            if (x === 0 && y === 0) continue;
            const shifted = compareRegion(region, x, y);
            if (shifted.average < best.average) {
              best = { average: shifted.average, x, y };
            }
          }
        }

        const improvement = baseline.average - best.average;
        const movedEnough = Math.abs(best.x) >= 4 || Math.abs(best.y) >= 4;
        const hasContent = baseline.edgeRatio > 0.008;
        if (!hasContent || !movedEnough || improvement < 1.4) return null;

        const centerX = Math.round(((region.x1 + region.x2) / 2) * 100);
        const centerY = Math.round(((region.y1 + region.y2) / 2) * 100);
        return {
          source: "topbar-shift",
          score: 60 + improvement,
          changedRatio: baseline.edgeRatio,
          edgeRatio: baseline.edgeRatio,
          averageDelta: baseline.average,
          averageEdgeDelta: improvement,
          x: centerX,
          y: centerY,
          regionName: region.name,
          shiftX: best.x,
          shiftY: best.y,
          width: Math.round((region.x2 - region.x1) * 100),
          height: Math.max(2.2, Math.round((region.y2 - region.y1) * 100)),
          bounds: region,
        };
      })
      .filter(Boolean);
  };

  const scanModuleShifts = () => {
    const modules = [
      { name: "顶部左侧信息区", x1: 0.02, x2: 0.2, y1: 0.035, y2: 0.14, maxX: 18, maxY: 12 },
      { name: "顶部中部信息区", x1: 0.22, x2: 0.35, y1: 0.04, y2: 0.15, maxX: 18, maxY: 12 },
      { name: "顶部操作区 1", x1: 0.36, x2: 0.57, y1: 0.05, y2: 0.14, maxX: 18, maxY: 12 },
      { name: "顶部操作区 2", x1: 0.61, x2: 0.77, y1: 0.05, y2: 0.14, maxX: 18, maxY: 12 },
      { name: "顶部操作区 3", x1: 0.8, x2: 0.97, y1: 0.05, y2: 0.14, maxX: 18, maxY: 12 },
      { name: "内容左侧主区域", x1: 0.028, x2: 0.337, y1: 0.2, y2: 0.78, maxX: 22, maxY: 18 },
      { name: "内容卡片区 1", x1: 0.357, x2: 0.665, y1: 0.205, y2: 0.472, maxX: 22, maxY: 18 },
      { name: "内容卡片区 2", x1: 0.682, x2: 0.985, y1: 0.205, y2: 0.472, maxX: 22, maxY: 18 },
      { name: "内容卡片区 3", x1: 0.357, x2: 0.665, y1: 0.525, y2: 0.792, maxX: 22, maxY: 18 },
      { name: "内容卡片区 4", x1: 0.682, x2: 0.985, y1: 0.525, y2: 0.792, maxX: 22, maxY: 18 },
      { name: "底部左侧区域", x1: 0.02, x2: 0.14, y1: 0.84, y2: 0.98, maxX: 20, maxY: 14 },
      { name: "底部内容区", x1: 0.14, x2: 0.74, y1: 0.86, y2: 0.97, maxX: 22, maxY: 14 },
    ];

    const moduleIssues = [];

    for (const module of modules) {
      const baseline = compareBounds(module);
      let best = { average: baseline, x: 0, y: 0 };

      for (let y = -module.maxY; y <= module.maxY; y += 2) {
        for (let x = -module.maxX; x <= module.maxX; x += 2) {
          if (x === 0 && y === 0) continue;
          const average = compareBounds(module, x, y);
          if (average < best.average) best = { average, x, y };
        }
      }

      const shiftX = pxToDp(best.x);
      const shiftY = pxToDp(best.y);
      const movement = Math.abs(shiftX) + Math.abs(shiftY);
      const improvement = baseline - best.average;
      const alignedStillDifferent = best.average > 42;
      if ((movement < 4 || improvement < 1.1) && !alignedStillDifferent) continue;

      const common = {
        x: Math.round(((module.x1 + module.x2) / 2) * 100),
        y: Math.round(((module.y1 + module.y2) / 2) * 100),
        width: Math.round((module.x2 - module.x1) * 100),
        height: Math.round((module.y2 - module.y1) * 100),
        bboxPercent: boundsToIssueBox(module),
      };

      if (movement >= 4 && improvement >= 1.1) {
        moduleIssues.push({
          type: "模块错位",
          text: `${module.name}整体错位：X ${shiftX > 0 ? "+" : ""}${shiftX}dp / Y ${
            shiftY > 0 ? "+" : ""
          }${shiftY}dp。建议按该区域容器统一回调位置，再复核内部图标和文字。`,
          priority: movement >= 12 ? "高" : "中",
          ...common,
          score: 120 + improvement + movement,
        });
      }

      if (alignedStillDifferent) {
        moduleIssues.push({
          type: "内容差异",
          text: `${module.name}对齐后仍存在内容差异：模块平均差异 ${Math.round(
            best.average,
          )}，已排除单纯位置偏移。建议核对该区域的文案、图标、图片资源或数据内容。`,
          priority: best.average > 68 ? "高" : "中",
          ...common,
          score: 90 + best.average,
        });
      }
    }

    return moduleIssues.sort((a, b) => b.score - a.score).slice(0, 8);
  };

  for (let row = 0; row < cellCountY; row += 1) {
    for (let col = 0; col < cellCountX; col += 1) {
      let total = 0;
      let changed = 0;
      let edgeChanged = 0;
      let colorDelta = 0;
      let edgeDelta = 0;

      for (let y = row * cellHeight; y < Math.min(height, (row + 1) * cellHeight); y += 1) {
        for (let x = col * cellWidth; x < Math.min(width, (col + 1) * cellWidth); x += 1) {
          const index = (y * width + x) * 4;
          const delta =
            Math.abs(designData[index] - devData[index]) +
            Math.abs(designData[index + 1] - devData[index + 1]) +
            Math.abs(designData[index + 2] - devData[index + 2]);
          const edge = Math.abs(edgeStrength(designData, x, y) - edgeStrength(devData, x, y));
          total += 1;
          colorDelta += delta;
          edgeDelta += edge;
          if (delta > 30) changed += 1;
          if (edge > 18) edgeChanged += 1;
        }
      }

      const changedRatio = changed / Math.max(1, total);
      const edgeRatio = edgeChanged / Math.max(1, total);
      const averageDelta = colorDelta / Math.max(1, total);
      const averageEdgeDelta = edgeDelta / Math.max(1, total);
      const yPercent = ((row + 0.5) / cellCountY) * 100;
      const topWeight = yPercent < 26 ? 1.85 : yPercent < 40 ? 1.25 : 1;
      const score = (changedRatio * averageDelta + edgeRatio * averageEdgeDelta * 1.65) * topWeight;

      const threshold = density === 3 ? 3.8 : density === 2 ? 5.2 : 6.8;
      const topThreshold = density === 3 ? 2.4 : density === 2 ? 3.4 : 4.8;

      if (score > threshold || (yPercent < 26 && edgeRatio > 0.018 && averageEdgeDelta > topThreshold)) {
        cells.push({
          score,
          changedRatio,
          edgeRatio,
          averageDelta,
          averageEdgeDelta,
          x: Math.round(((col + 0.5) / cellCountX) * 100),
          y: Math.round(yPercent),
          bounds: {
            x1: (col * cellWidth) / width,
            x2: Math.min(width, (col + 1) * cellWidth) / width,
            y1: (row * cellHeight) / height,
            y2: Math.min(height, (row + 1) * cellHeight) / height,
          },
        });
      }
    }
  }

  cells.push(...scanTopBarMicroDiffs(), ...scanTopBarRegionShifts());

  const clustered = [];
  for (const cell of cells.sort((a, b) => b.score - a.score)) {
    const mergeX = density === 3 ? 3.4 : density === 2 ? 5.2 : 8;
    const mergeY = density === 3 ? 2.8 : density === 2 ? 4.2 : 7;
    const overlaps = clustered.some(
      (existing) => Math.abs(existing.x - cell.x) < mergeX && Math.abs(existing.y - cell.y) < mergeY,
    );
    if (!overlaps) clustered.push(cell);
    if (clustered.length >= (density === 3 ? 32 : density === 2 ? 22 : 14)) break;
  }

  const pixelIssues = clustered
    .sort((a, b) => b.score - a.score)
    .slice(0, density === 3 ? 28 : density === 2 ? 18 : 12)
    .map((cell) => {
      const isTopBar = cell.y < 26 || cell.source === "topbar" || cell.source === "topbar-shift";
      const isEdgeShift = cell.edgeRatio > cell.changedRatio;
      const isStrong = cell.score > 18 || cell.changedRatio > 0.18 || cell.averageDelta > 34;
      const copy = buildIssueCopy(cell, isTopBar, isEdgeShift);
      return {
        type: copy.type,
        text: copy.text,
        priority: isStrong || isTopBar ? "高" : "中",
        x: cell.x,
        y: cell.y,
        width: cell.width || (cell.source === "topbar" ? 3.2 : isTopBar ? 7 : 5),
        height: cell.height || (cell.source === "topbar" ? 2 : isTopBar ? 3.4 : 3.8),
        bboxPercent: boundsToIssueBox(cell.bounds, {
          x: cell.x,
          y: cell.y,
          width: cell.width || (cell.source === "topbar" ? 3.2 : isTopBar ? 7 : 5),
          height: cell.height || (cell.source === "topbar" ? 2 : isTopBar ? 3.4 : 3.8),
        }),
      };
    });

  const moduleIssues = scanModuleShifts().map(({ score, ...issue }) => issue);
  const layoutModuleIssues = moduleIssues.filter((issue) => issueDimension(issue) === "layout");
  const overlapsModule = (issue) =>
    layoutModuleIssues.some((moduleIssue) => {
      const halfWidth = (moduleIssue.width || 0) / 2;
      const halfHeight = (moduleIssue.height || 0) / 2;
      return (
        issue.x >= moduleIssue.x - halfWidth &&
        issue.x <= moduleIssue.x + halfWidth &&
        issue.y >= moduleIssue.y - halfHeight &&
        issue.y <= moduleIssue.y + halfHeight
      );
    });
  const secondaryPixelIssues = pixelIssues
    .filter((issue) => issueDimension(issue) === "style" || !overlapsModule(issue))
    .slice(0, Math.max(4, density === 3 ? 8 : 5));

  return [...moduleIssues, ...secondaryPixelIssues].slice(0, density === 3 ? 18 : density === 2 ? 14 : 10);
}

function analyzeVisualDiffV2() {
  if (!imagesReady()) return [];

  const density = Number(els.densitySlider.value);
  const analysisWidth = density === 3 ? 960 : density === 2 ? 760 : 560;
  const designRatio = els.designImage.naturalHeight / els.designImage.naturalWidth;
  const devRatio = els.devImage.naturalHeight / els.devImage.naturalWidth;
  const analysisHeight = Math.max(240, Math.round(analysisWidth * Math.max(designRatio, devRatio)));
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", { willReadFrequently: true });
  canvas.width = analysisWidth;
  canvas.height = analysisHeight;

  const drawImage = (image, ratio) => {
    context.clearRect(0, 0, analysisWidth, analysisHeight);
    context.drawImage(image, 0, 0, analysisWidth, Math.round(analysisWidth * ratio));
    return context.getImageData(0, 0, analysisWidth, analysisHeight).data;
  };

  const designData = drawImage(els.designImage, designRatio);
  const devData = drawImage(els.devImage, devRatio);
  const totalPixels = analysisWidth * analysisHeight;
  const mask = new Uint8Array(totalPixels);
  const luminance = (data, index) => data[index] * 0.299 + data[index + 1] * 0.587 + data[index + 2] * 0.114;
  const colorDistance = (index) =>
    Math.abs(designData[index] - devData[index]) +
    Math.abs(designData[index + 1] - devData[index + 1]) +
    Math.abs(designData[index + 2] - devData[index + 2]);
  const edgeAt = (data, x, y) => {
    const left = (y * analysisWidth + Math.max(0, x - 1)) * 4;
    const right = (y * analysisWidth + Math.min(analysisWidth - 1, x + 1)) * 4;
    const top = (Math.max(0, y - 1) * analysisWidth + x) * 4;
    const bottom = (Math.min(analysisHeight - 1, y + 1) * analysisWidth + x) * 4;
    return Math.abs(luminance(data, right) - luminance(data, left)) + Math.abs(luminance(data, bottom) - luminance(data, top));
  };

  for (let y = 0; y < analysisHeight; y += 1) {
    for (let x = 0; x < analysisWidth; x += 1) {
      const pixelIndex = y * analysisWidth + x;
      const dataIndex = pixelIndex * 4;
      const colorDelta = colorDistance(dataIndex);
      const edgeDelta = Math.abs(edgeAt(designData, x, y) - edgeAt(devData, x, y));
      if (colorDelta > 48 || edgeDelta > 36 || (colorDelta > 28 && edgeDelta > 18)) {
        mask[pixelIndex] = 1;
      }
    }
  }

  const visited = new Uint8Array(totalPixels);
  const queue = [];
  const regions = [];
  const minArea = density === 3 ? 8 : density === 2 ? 12 : 18;

  for (let start = 0; start < totalPixels; start += 1) {
    if (!mask[start] || visited[start]) continue;
    visited[start] = 1;
    queue.length = 0;
    queue.push(start);
    let head = 0;
    let count = 0;
    let minX = analysisWidth;
    let maxX = 0;
    let minY = analysisHeight;
    let maxY = 0;
    let colorSum = 0;
    let edgeSum = 0;
    let designR = 0;
    let designG = 0;
    let designB = 0;
    let devR = 0;
    let devG = 0;
    let devB = 0;

    while (head < queue.length) {
      const current = queue[head];
      head += 1;
      const x = current % analysisWidth;
      const y = Math.floor(current / analysisWidth);
      const dataIndex = current * 4;
      const colorDelta = colorDistance(dataIndex);
      const edgeDelta = Math.abs(edgeAt(designData, x, y) - edgeAt(devData, x, y));

      count += 1;
      colorSum += colorDelta;
      edgeSum += edgeDelta;
      designR += designData[dataIndex];
      designG += designData[dataIndex + 1];
      designB += designData[dataIndex + 2];
      devR += devData[dataIndex];
      devG += devData[dataIndex + 1];
      devB += devData[dataIndex + 2];
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);

      const neighbors = [current - 1, current + 1, current - analysisWidth, current + analysisWidth];
      for (const next of neighbors) {
        if (next < 0 || next >= totalPixels || visited[next] || !mask[next]) continue;
        const nx = next % analysisWidth;
        if (Math.abs(nx - x) > 1) continue;
        visited[next] = 1;
        queue.push(next);
      }
    }

    const boxWidth = maxX - minX + 1;
    const boxHeight = maxY - minY + 1;
    const fillRatio = count / Math.max(1, boxWidth * boxHeight);
    if (count < minArea || boxWidth < 2 || boxHeight < 2 || fillRatio < 0.01) continue;
    regions.push({
      count,
      minX,
      maxX,
      minY,
      maxY,
      width: boxWidth,
      height: boxHeight,
      colorAverage: colorSum / count,
      edgeAverage: edgeSum / count,
      fillRatio,
      designColor: { r: designR / count, g: designG / count, b: designB / count },
      devColor: { r: devR / count, g: devG / count, b: devB / count },
    });
  }

  const expanded = regions.map((region) => {
    const compact = region.width * region.height < analysisWidth * analysisHeight * 0.012;
    const pad = compact ? 2 : Math.max(2, Math.round(Math.min(region.width, region.height) * 0.08));
    const minX = Math.max(0, region.minX - pad);
    const minY = Math.max(0, region.minY - pad);
    const maxX = Math.min(analysisWidth - 1, region.maxX + pad);
    const maxY = Math.min(analysisHeight - 1, region.maxY + pad);
    return { ...region, minX, minY, maxX, maxY, width: maxX - minX + 1, height: maxY - minY + 1 };
  });

  const merged = [];
  for (const region of expanded.sort((a, b) => b.count * b.colorAverage - a.count * a.colorAverage)) {
    const area = region.width * region.height;
    const compact = area < analysisWidth * analysisHeight * 0.012;
    const existing = merged.find((item) => {
      const itemArea = item.width * item.height;
      const itemCompact = itemArea < analysisWidth * analysisHeight * 0.012;
      if (compact || itemCompact) return false;
      const gapX = Math.max(0, Math.max(item.minX, region.minX) - Math.min(item.maxX, region.maxX));
      const gapY = Math.max(0, Math.max(item.minY, region.minY) - Math.min(item.maxY, region.maxY));
      const overlapX = Math.max(0, Math.min(item.maxX, region.maxX) - Math.max(item.minX, region.minX));
      const overlapY = Math.max(0, Math.min(item.maxY, region.maxY) - Math.max(item.minY, region.minY));
      const overlapArea = overlapX * overlapY;
      const smallerArea = Math.min(itemArea, area);
      return (gapX < 6 && gapY < 6) || overlapArea / Math.max(1, smallerArea) > 0.56;
    });
    if (existing) {
      existing.minX = Math.min(existing.minX, region.minX);
      existing.minY = Math.min(existing.minY, region.minY);
      existing.maxX = Math.max(existing.maxX, region.maxX);
      existing.maxY = Math.max(existing.maxY, region.maxY);
      existing.width = existing.maxX - existing.minX + 1;
      existing.height = existing.maxY - existing.minY + 1;
      existing.count += region.count;
      existing.colorAverage = Math.max(existing.colorAverage, region.colorAverage);
      existing.edgeAverage = Math.max(existing.edgeAverage, region.edgeAverage);
    } else {
      merged.push({ ...region });
    }
  }

  const scaleToDev = els.devImage.naturalWidth / analysisWidth;
  const hex = (rgb) =>
    `#${Math.round(rgb.r).toString(16).padStart(2, "0")}${Math.round(rgb.g).toString(16).padStart(2, "0")}${Math.round(rgb.b)
      .toString(16)
      .padStart(2, "0")}`.toUpperCase();
  const classify = (region) => {
    const ratio = region.width / Math.max(1, region.height);
    const area = region.width * region.height;
    if (area < analysisWidth * analysisHeight * 0.018 && Math.abs(ratio - 1) < 1.8) return "图标区域";
    if (region.edgeAverage > region.colorAverage * 0.55 && region.height < analysisHeight * 0.16) return "文字区域";
    if (region.colorAverage > 92 && region.edgeAverage < 44) return "底色区域";
    if (region.width > analysisWidth * 0.22 || region.height > analysisHeight * 0.16) return "模块容器";
    return "局部样式区域";
  };

  const regionToIssueGeometry = (region) => {
    const rawMinX = Number.isFinite(region.minX) ? region.minX : 0;
    const rawMinY = Number.isFinite(region.minY) ? region.minY : 0;
    const rawMaxX = Number.isFinite(region.maxX) ? region.maxX : rawMinX;
    const rawMaxY = Number.isFinite(region.maxY) ? region.maxY : rawMinY;
    const minX = Math.max(0, Math.round(rawMinX));
    const minY = Math.max(0, Math.round(rawMinY));
    const maxX = Math.min(analysisWidth - 1, Math.max(minX, Math.round(rawMaxX)));
    const maxY = Math.min(analysisHeight - 1, Math.max(minY, Math.round(rawMaxY)));
    const bboxPercent = {
      left: (minX / analysisWidth) * 100,
      top: (minY / analysisHeight) * 100,
      width: ((maxX - minX + 1) / analysisWidth) * 100,
      height: ((maxY - minY + 1) / analysisHeight) * 100,
    };
    const bboxPx = {
      x: Math.round(minX * scaleToDev),
      y: Math.round(minY * scaleToDev),
      width: Math.round((maxX - minX + 1) * scaleToDev),
      height: Math.round((maxY - minY + 1) * scaleToDev),
    };
    return { bboxPercent, bboxPx, x: bboxPercent.left + bboxPercent.width / 2, y: bboxPercent.top + bboxPercent.height / 2 };
  };

  const expandRegion = (region, pad = 3) => ({
    minX: Math.max(0, region.minX - pad),
    minY: Math.max(0, region.minY - pad),
    maxX: Math.min(analysisWidth - 1, region.maxX + pad),
    maxY: Math.min(analysisHeight - 1, region.maxY + pad),
    width: Math.min(analysisWidth - 1, region.maxX + pad) - Math.max(0, region.minX - pad) + 1,
    height: Math.min(analysisHeight - 1, region.maxY + pad) - Math.max(0, region.minY - pad) + 1,
  });

  const unionRegions = (regions, pad = 3) => {
    const available = regions.filter(Boolean);
    if (available.length === 0) return null;
    return expandRegion(
      {
        minX: Math.min(...available.map((item) => item.minX)),
        minY: Math.min(...available.map((item) => item.minY)),
        maxX: Math.max(...available.map((item) => item.maxX)),
        maxY: Math.max(...available.map((item) => item.maxY)),
      },
      pad,
    );
  };

  const createRuleIssue = ({
    type,
    text,
    componentType,
    region,
    priority = "中",
    confidence = 0.92,
    source = "metric-rule",
    moduleName,
  }) => {
    const geometry = regionToIssueGeometry(region);
    return {
      type,
      text,
      priority,
      x: geometry.x,
      y: geometry.y,
      width: geometry.bboxPercent.width,
      height: geometry.bboxPercent.height,
      bboxPercent: geometry.bboxPercent,
      bboxPx: geometry.bboxPx,
      module: moduleName || type,
      moduleId: "metric_rule",
      component: moduleName || type,
      componentType,
      anchor: "metric-structure-rule",
      source,
      relativePosition: [geometry.bboxPx.x, geometry.bboxPx.y],
      clusterId: "metric_rule",
      confidence,
      issueCount: 1,
    };
  };

  const measureInkDensity = (data, region) => {
    const minX = Math.max(0, Math.round(region.minX));
    const minY = Math.max(0, Math.round(region.minY));
    const maxX = Math.min(analysisWidth - 1, Math.max(minX, Math.round(region.maxX)));
    const maxY = Math.min(analysisHeight - 1, Math.max(minY, Math.round(region.maxY)));
    const samples = [];
    for (let y = minY; y <= maxY; y += 1) {
      for (let x = minX; x <= maxX; x += 1) {
        if (y !== minY && y !== maxY && x !== minX && x !== maxX) continue;
        samples.push(luminance(data, (y * analysisWidth + x) * 4));
      }
    }
    const background = samples.length > 0 ? samples.reduce((sum, value) => sum + value, 0) / samples.length : 255;
    let inkPixels = 0;
    let edgePixels = 0;
    let total = 0;
    let contrastSum = 0;
    for (let y = minY; y <= maxY; y += 1) {
      for (let x = minX; x <= maxX; x += 1) {
        const index = (y * analysisWidth + x) * 4;
        const contrast = Math.abs(luminance(data, index) - background);
        const edge = edgeAt(data, x, y);
        const isInk = contrast > 22 || edge > 30;
        if (isInk) {
          inkPixels += 1;
          contrastSum += contrast;
        }
        if (edge > 30) edgePixels += 1;
        total += 1;
      }
    }
    return {
      density: inkPixels / Math.max(1, total),
      edgeDensity: edgePixels / Math.max(1, total),
      contrast: contrastSum / Math.max(1, inkPixels),
    };
  };

  const extractVisualComponents = (data) => {
    const foreground = new Uint8Array(totalPixels);
    for (let pixel = 0; pixel < totalPixels; pixel += 1) {
      const index = pixel * 4;
      const r = data[index];
      const g = data[index + 1];
      const b = data[index + 2];
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const saturation = max - min;
      const lightness = luminance(data, index);
      const isBlueIcon = b > r + 22 && b > g + 4 && saturation > 28 && lightness < 245;
      const isTextOrGlyph = lightness < 218 && !(lightness > 196 && saturation < 14);
      if (isBlueIcon || isTextOrGlyph) foreground[pixel] = 1;
    }

    const seen = new Uint8Array(totalPixels);
    const localQueue = [];
    const components = [];
    for (let start = 0; start < totalPixels; start += 1) {
      if (!foreground[start] || seen[start]) continue;
      seen[start] = 1;
      localQueue.length = 0;
      localQueue.push(start);
      let head = 0;
      let count = 0;
      let minX = analysisWidth;
      let maxX = 0;
      let minY = analysisHeight;
      let maxY = 0;
      let red = 0;
      let green = 0;
      let blue = 0;
      let saturationSum = 0;

      while (head < localQueue.length) {
        const current = localQueue[head];
        head += 1;
        const x = current % analysisWidth;
        const y = Math.floor(current / analysisWidth);
        const dataIndex = current * 4;
        const r = data[dataIndex];
        const g = data[dataIndex + 1];
        const b = data[dataIndex + 2];
        const saturation = Math.max(r, g, b) - Math.min(r, g, b);

        count += 1;
        red += r;
        green += g;
        blue += b;
        saturationSum += saturation;
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);

        const nextItems = [
          current - 1,
          current + 1,
          current - analysisWidth,
          current + analysisWidth,
          current - analysisWidth - 1,
          current - analysisWidth + 1,
          current + analysisWidth - 1,
          current + analysisWidth + 1,
        ];
        for (const next of nextItems) {
          if (next < 0 || next >= totalPixels || seen[next] || !foreground[next]) continue;
          const nx = next % analysisWidth;
          if (Math.abs(nx - x) > 1) continue;
          seen[next] = 1;
          localQueue.push(next);
        }
      }

      const width = maxX - minX + 1;
      const height = maxY - minY + 1;
      const area = width * height;
      const avgR = red / count;
      const avgG = green / count;
      const avgB = blue / count;
      const avgSaturation = saturationSum / count;
      const isThinLine = (height <= 2 && width > 28) || (width <= 2 && height > 28);
      if (count < 5 || width < 2 || height < 2 || isThinLine || area > analysisWidth * analysisHeight * 0.08) continue;
      components.push({
        minX,
        minY,
        maxX,
        maxY,
        width,
        height,
        count,
        centerX: minX + width / 2,
        centerY: minY + height / 2,
        kind: avgB > avgR + 18 && avgB > avgG + 2 && avgSaturation > 26 ? "icon" : "glyph",
      });
    }
    return components;
  };

  const groupRows = (components) => {
    const rows = [];
    const merge = (row, component) => {
      row.components.push(component);
      row.minX = Math.min(row.minX, component.minX);
      row.minY = Math.min(row.minY, component.minY);
      row.maxX = Math.max(row.maxX, component.maxX);
      row.maxY = Math.max(row.maxY, component.maxY);
      row.width = row.maxX - row.minX + 1;
      row.height = row.maxY - row.minY + 1;
      row.centerX = row.minX + row.width / 2;
      row.centerY = row.minY + row.height / 2;
      row.area = row.width * row.height;
    };

    components
      .filter((component) => component.width >= 2 && component.height >= 3)
      .sort((a, b) => a.centerY - b.centerY)
      .forEach((component) => {
        const row = rows.find((item) => {
          const overlap = Math.max(0, Math.min(item.maxY, component.maxY) - Math.max(item.minY, component.minY));
          const overlapRatio = overlap / Math.max(1, Math.min(item.height, component.height));
          return overlapRatio > 0.2 || Math.abs(item.centerY - component.centerY) < Math.max(5, Math.max(item.height, component.height) * 0.72);
        });
        if (row) {
          merge(row, component);
        } else {
          rows.push({
            ...component,
            components: [component],
            area: component.width * component.height,
          });
        }
      });

    return rows;
  };

  let metricDevCards = [];

  const buildMetricCards = (data) => {
    const components = extractVisualComponents(data).filter(
      (component) => component.centerY > analysisHeight * 0.24 && component.centerY < analysisHeight * 0.86,
    );
    const sideRows = (side) => {
      const minX = side === "left" ? 0 : analysisWidth * 0.5;
      const maxX = side === "left" ? analysisWidth * 0.5 : analysisWidth;
      const sideComponents = components.filter((component) => component.centerX >= minX && component.centerX < maxX);
      return { components: sideComponents, rows: groupRows(sideComponents).sort((a, b) => a.centerY - b.centerY) };
    };

    const left = sideRows("left");
    const right = sideRows("right");
    const valueRows = (rows) =>
      rows
        .filter(
          (row) =>
            row.height > Math.max(12, analysisHeight * 0.02) &&
            row.width > analysisWidth * 0.035 &&
            row.components.some((component) => component.kind === "glyph"),
        )
        .sort((a, b) => a.centerY - b.centerY);
    const leftValues = valueRows(left.rows);
    const rightValues = valueRows(right.rows);
    const usedRightIndexes = new Set();

    const titleFor = (rows, valueRow) =>
      rows
        .filter((row) => {
          const distance = valueRow.minY - row.maxY;
          return (
            distance >= -2 &&
            distance < Math.max(54, valueRow.height * 1.45) &&
            row.height < valueRow.height * 0.95 &&
            row.width > analysisWidth * 0.018
          );
        })
        .sort((a, b) => valueRow.minY - a.maxY - (valueRow.minY - b.maxY) || b.area - a.area)[0];

    const iconFor = (sideComponents, titleRow, valueRow) => {
      if (!titleRow) return null;
      const iconParts = sideComponents.filter((component) => {
        const yAligned = Math.abs(component.centerY - titleRow.centerY) < Math.max(10, titleRow.height * 1.1);
        const xInsideTitle = component.centerX >= titleRow.minX - 8 && component.centerX <= titleRow.maxX + 8;
        const aboveValue = component.maxY < valueRow.minY + 8;
        const compact = component.width <= analysisWidth * 0.08 && component.height <= analysisHeight * 0.08;
        return component.kind === "icon" && yAligned && xInsideTitle && aboveValue && compact;
      });
      return unionRegions(iconParts, 1);
    };

    return leftValues
      .map((leftValue, index) => {
        let rightIndex = rightValues.findIndex((row, rowIndex) => {
          if (usedRightIndexes.has(rowIndex)) return false;
          return Math.abs(row.centerY - leftValue.centerY) < Math.max(76, Math.max(row.height, leftValue.height) * 2.4);
        });
        if (rightIndex < 0 && rightValues[index] && !usedRightIndexes.has(index)) rightIndex = index;
        if (rightIndex < 0) return null;
        usedRightIndexes.add(rightIndex);
        const rightValue = rightValues[rightIndex];
        const leftTitle = titleFor(left.rows, leftValue);
        const rightTitle = titleFor(right.rows, rightValue);
        return {
          left: {
            valueRow: leftValue,
            titleRow: leftTitle,
            icon: iconFor(left.components, leftTitle, leftValue),
          },
          right: {
            valueRow: rightValue,
            titleRow: rightTitle,
            icon: iconFor(right.components, rightTitle, rightValue),
          },
          region: unionRegions([leftTitle, rightTitle, leftValue, rightValue], 4),
        };
      })
      .filter(Boolean)
      .slice(0, 8);
  };

  const analyzeMetricPairRules = () => {
    const tolerance = 4;
    const designCards = buildMetricCards(designData);
    const devCards = buildMetricCards(devData);
    metricDevCards = devCards;
    const cardCount = Math.min(designCards.length, devCards.length);
    if (cardCount === 0) return [];
    const ruleIssues = [];
    const addAlignmentIssue = (cardIndex, key, label, expectedA, expectedB, actualA, actualB, rows) => {
      const expectedDelta = Math.round((expectedB - expectedA) * scaleToDev);
      const actualDelta = Math.round((actualB - actualA) * scaleToDev);
      const offset = actualDelta - expectedDelta;
      if (Math.abs(offset) <= tolerance) return;
      const region = unionRegions(rows, 4);
      if (!region) return;
      ruleIssues.push(
        createRuleIssue({
          type: "左右对齐错位",
          componentType: "文字区域",
          source: "metric-rule",
          moduleName: key,
          region,
          priority: Math.abs(offset) > 8 ? "高" : "中",
          confidence: 0.94,
          text: `卡片 ${cardIndex + 1} ${key}：${label}未对齐。设计左右 y 差 ${expectedDelta}px，开发左右 y 差 ${actualDelta}px，偏差 ${Math.abs(
            offset,
          )}px，超过 4px 容忍值。`,
        }),
      );
    };

    for (let index = 0; index < cardCount; index += 1) {
      const expectedCard = designCards[index];
      const actualCard = devCards[index];
      if (expectedCard.left.titleRow && expectedCard.right.titleRow && actualCard.left.titleRow && actualCard.right.titleRow) {
        addAlignmentIssue(
          index,
          "标题行",
          "标题/图标行",
          expectedCard.left.titleRow.centerY,
          expectedCard.right.titleRow.centerY,
          actualCard.left.titleRow.centerY,
          actualCard.right.titleRow.centerY,
          [actualCard.left.titleRow, actualCard.right.titleRow],
        );
      }

      const expectedTopDelta = Math.round((expectedCard.right.valueRow.minY - expectedCard.left.valueRow.minY) * scaleToDev);
      const actualTopDelta = Math.round((actualCard.right.valueRow.minY - actualCard.left.valueRow.minY) * scaleToDev);
      const expectedBottomDelta = Math.round((expectedCard.right.valueRow.maxY - expectedCard.left.valueRow.maxY) * scaleToDev);
      const actualBottomDelta = Math.round((actualCard.right.valueRow.maxY - actualCard.left.valueRow.maxY) * scaleToDev);
      const topOffset = actualTopDelta - expectedTopDelta;
      const bottomOffset = actualBottomDelta - expectedBottomDelta;
      if (Math.max(Math.abs(topOffset), Math.abs(bottomOffset)) > tolerance) {
        const useTop = Math.abs(topOffset) >= Math.abs(bottomOffset);
        addAlignmentIssue(
          index,
          "数字行",
          useTop ? "数据顶部" : "数据基线",
          useTop ? expectedCard.left.valueRow.minY : expectedCard.left.valueRow.maxY,
          useTop ? expectedCard.right.valueRow.minY : expectedCard.right.valueRow.maxY,
          useTop ? actualCard.left.valueRow.minY : actualCard.left.valueRow.maxY,
          useTop ? actualCard.right.valueRow.minY : actualCard.right.valueRow.maxY,
          [actualCard.left.valueRow, actualCard.right.valueRow],
        );
      }

      ["left", "right"].forEach((side) => {
        const expected = expectedCard[side].icon;
        const actual = actualCard[side].icon;
        if (!expected || !actual) return;
        const expectedIconWidth = expected.maxX - expected.minX + 1;
        const expectedIconHeight = expected.maxY - expected.minY + 1;
        const actualIconWidth = actual.maxX - actual.minX + 1;
        const actualIconHeight = actual.maxY - actual.minY + 1;
        const widthDelta = Math.round((actualIconWidth - expectedIconWidth) * scaleToDev);
        const heightDelta = Math.round((actualIconHeight - expectedIconHeight) * scaleToDev);
        const expectedWidth = Math.round(expectedIconWidth * scaleToDev);
        const expectedHeight = Math.round(expectedIconHeight * scaleToDev);
        const actualWidth = Math.round(actualIconWidth * scaleToDev);
        const actualHeight = Math.round(actualIconHeight * scaleToDev);
        const relativeDelta = Math.max(
          Math.abs(widthDelta) / Math.max(1, expectedWidth),
          Math.abs(heightDelta) / Math.max(1, expectedHeight),
        );
        if (Math.max(Math.abs(widthDelta), Math.abs(heightDelta)) <= 2 || relativeDelta < 0.12) return;
        ruleIssues.push(
          createRuleIssue({
            type: "图标尺寸差异",
            componentType: "图标区域",
            source: "metric-rule",
            moduleName: "图标尺寸差异",
            region: expandRegion(actual, 4),
            priority: relativeDelta > 0.22 ? "高" : "中",
            confidence: 0.93,
            text: `卡片 ${index + 1} 图标尺寸：设计 ${expectedWidth}x${expectedHeight}px，开发 ${actualWidth}x${actualHeight}px，宽度差 ${widthDelta}px，高度差 ${heightDelta}px，超过 2px 容忍值。`,
          }),
        );
      });
    }

    return ruleIssues.filter((issue, index, list) => {
      return !list.some(
        (other, otherIndex) =>
          otherIndex < index &&
          other.type === issue.type &&
          Math.abs((other.bboxPx?.x || 0) - (issue.bboxPx?.x || 0)) < 8 &&
          Math.abs((other.bboxPx?.y || 0) - (issue.bboxPx?.y || 0)) < 8,
      );
    });
  };

  const analyzeTypographyWeightRules = () => {
    const designComponents = extractVisualComponents(designData).filter(
      (component) => component.kind === "glyph" && component.centerY > analysisHeight * 0.12 && component.width > analysisWidth * 0.04 && component.height > 14,
    );
    const devComponents = extractVisualComponents(devData).filter(
      (component) => component.kind === "glyph" && component.centerY > analysisHeight * 0.12 && component.width > analysisWidth * 0.04 && component.height > 14,
    );
    const designRows = groupRows(designComponents);
    const devRows = groupRows(devComponents);

    return devRows
      .map((devRow) => {
        const designRow = designRows
          .filter((row) => {
            const horizontalOverlap = Math.max(0, Math.min(row.maxX, devRow.maxX) - Math.max(row.minX, devRow.minX));
            const overlapRatio = horizontalOverlap / Math.max(1, Math.min(row.width, devRow.width));
            const yDistance = Math.abs(row.centerY - devRow.centerY);
            return overlapRatio > 0.38 && yDistance < Math.max(42, Math.max(row.height, devRow.height) * 1.4);
          })
          .sort((a, b) => Math.abs(a.centerY - devRow.centerY) - Math.abs(b.centerY - devRow.centerY))[0];
        if (!designRow) return null;
        const designInk = measureInkDensity(designData, designRow);
        const devInk = measureInkDensity(devData, devRow);
        const densityDelta = designInk.density - devInk.density;
        const contrastDelta = designInk.contrast - devInk.contrast;
        const edgeDelta = designInk.edgeDensity - devInk.edgeDensity;
        const isThinner = densityDelta > 0.035 && (contrastDelta > 4 || edgeDelta > 0.015);
        if (!isThinner) return null;
        return createRuleIssue({
          type: "文字字重差异",
          componentType: "文字区域",
          source: "metric-rule",
          moduleName: "文字字重差异",
          region: expandRegion(devRow, 4),
          priority: densityDelta > 0.07 ? "高" : "中",
          confidence: Math.min(0.96, 0.82 + densityDelta),
          text: `文字字重：开发文字笔画偏细。设计墨迹密度 ${(designInk.density * 100).toFixed(1)}%，开发 ${(devInk.density * 100).toFixed(
            1,
          )}%，差异 ${(densityDelta * 100).toFixed(1)}%，超过 3.5% 容忍值。`,
        });
      })
      .filter(Boolean)
      .filter((issue, index, list) => {
        return !list.some(
          (other, otherIndex) =>
            otherIndex < index &&
            Math.abs((other.bboxPx?.x || 0) - (issue.bboxPx?.x || 0)) < 12 &&
            Math.abs((other.bboxPx?.y || 0) - (issue.bboxPx?.y || 0)) < 12,
        );
      })
      .slice(0, 8);
  };

  const isInsideMetricCard = (issue) => {
    if (metricDevCards.length === 0) return true;
    return metricDevCards.some((card) => {
      const region = card.region;
      if (!region) return false;
      const padX = analysisWidth * 0.035;
      const padY = analysisHeight * 0.025;
      const centerX = (issue.bboxPercent.left + issue.bboxPercent.width / 2) * analysisWidth / 100;
      const centerY = (issue.bboxPercent.top + issue.bboxPercent.height / 2) * analysisHeight / 100;
      return (
        centerX >= region.minX - padX &&
        centerX <= region.maxX + padX &&
        centerY >= region.minY - padY &&
        centerY <= region.maxY + padY
      );
    });
  };

  const isDynamicChromeIssue = (issue) => {
    const top = issue.bboxPercent.top;
    const height = issue.bboxPercent.height;
    const width = issue.bboxPercent.width;
    if (top < 11 && height < 8) return true;
    if (top < 16 && width < 18 && issue.componentType !== "模块容器") return true;
    if (top < 24 && issue.componentType === "文字区域" && width < 24) return true;
    return false;
  };

  const ruleIssues = [...analyzeMetricPairRules(), ...analyzeTypographyWeightRules()];

  const pixelIssues = merged
    .map((region, index) => {
      const componentType = classify(region);
      const geometry = regionToIssueGeometry(region);
      const bboxPercent = geometry.bboxPercent;
      const bboxPx = geometry.bboxPx;
      const colorDelta = Math.round(region.colorAverage);
      const edgeDelta = Math.round(region.edgeAverage);
      const issueType =
        componentType === "底色区域"
          ? "底色差异"
          : componentType === "文字区域"
            ? "文字差异"
            : componentType === "图标区域"
              ? "图标差异"
              : region.edgeAverage > region.colorAverage * 0.7
                ? "位置/轮廓差异"
                : "样式差异";
      const moduleName = `${componentType} ${String(index + 1).padStart(2, "0")}`;
      return {
        type: issueType,
        text: `${moduleName}：像素区域 x:${bboxPx.x}px / y:${bboxPx.y}px / w:${bboxPx.width}px / h:${bboxPx.height}px。设计均值 ${hex(
          region.designColor,
        )}，开发均值 ${hex(region.devColor)}，颜色差 ${colorDelta}，轮廓差 ${edgeDelta}。`,
        priority: colorDelta > 130 || bboxPx.width * bboxPx.height > els.devImage.naturalWidth * els.devImage.naturalHeight * 0.06 ? "高" : "中",
        x: bboxPercent.left + bboxPercent.width / 2,
        y: bboxPercent.top + bboxPercent.height / 2,
        width: bboxPercent.width,
        height: bboxPercent.height,
        bboxPercent,
        bboxPx,
        module: moduleName,
        moduleId: `pixel_region_${index + 1}`,
        component: moduleName,
        componentType,
        anchor: "pixel-diff",
        source: "pixel-diff",
        relativePosition: [bboxPx.x, bboxPx.y],
        clusterId: `pixel_region_${index + 1}`,
        confidence: Math.min(0.98, Math.max(0.66, 0.68 + Math.min(0.28, region.count / 12000) + Math.min(0.12, colorDelta / 900))),
        issueCount: 1,
      };
    })
    .filter((issue) => !isDynamicChromeIssue(issue))
    .filter((issue) => isInsideMetricCard(issue) || issue.componentType === "底色区域" || issue.componentType === "模块容器")
    .filter((issue) => {
      if (issue.componentType !== "模块容器") return true;
      return !ruleIssues.some((ruleIssue) => {
        const left = Math.max(issue.bboxPercent.left, ruleIssue.bboxPercent.left);
        const top = Math.max(issue.bboxPercent.top, ruleIssue.bboxPercent.top);
        const right = Math.min(issue.bboxPercent.left + issue.bboxPercent.width, ruleIssue.bboxPercent.left + ruleIssue.bboxPercent.width);
        const bottom = Math.min(issue.bboxPercent.top + issue.bboxPercent.height, ruleIssue.bboxPercent.top + ruleIssue.bboxPercent.height);
        const overlap = Math.max(0, right - left) * Math.max(0, bottom - top);
        const ruleArea = ruleIssue.bboxPercent.width * ruleIssue.bboxPercent.height;
        return overlap / Math.max(1, ruleArea) > 0.42;
      });
    });

  const issues = [...ruleIssues, ...pixelIssues];
  const orderedIssues = issues.sort((a, b) => {
    const sourceRank = { "metric-rule": 2, "pixel-diff": 1 };
    const sourceDelta = (sourceRank[b.source] || 0) - (sourceRank[a.source] || 0);
    if (sourceDelta !== 0) return sourceDelta;
    const rowTolerance = Math.max(2, Math.min(a.height || 0, b.height || 0) * 0.7);
    const yDelta = a.y - b.y;
    if (Math.abs(yDelta) > rowTolerance) return yDelta;
    const xDelta = a.x - b.x;
    if (Math.abs(xDelta) > 1) return xDelta;
    return b.confidence - a.confidence;
  });

  return orderedIssues.map((issue, index) => {
    const baseName = issue.source === "metric-rule" ? issue.module || issue.type : issue.componentType;
    const moduleName = `${baseName} ${String(index + 1).padStart(2, "0")}`;
    return {
      ...issue,
      text: issue.text.replace(/^.+?：/, `${moduleName}：`),
      module: moduleName,
      moduleId: `pixel_region_${index + 1}`,
      component: moduleName,
      clusterId: `pixel_region_${index + 1}`,
    };
  });
}

function runAutoCheck() {
  applyDetectionResult({ switchToDiff: false });
}

function runAnnotationGeneration() {
  if (issues.length === 0) {
    applyDetectionResult({ switchToDiff: false });
  }
  switchWorkspaceTab("visual");
  renderIssues();
}

function switchDimension(dimension) {
  activeDimension = dimension;
  activeIssueIndex = 0;
  renderIssues();
}

function exportReport() {
  setFlowStep(2);
  const page = pages.find((item) => item.id === activePageId);
  const layoutIssues = issues.filter((issue) => issueDimension(issue) === "layout");
  const contentIssues = issues.filter((issue) => issueDimension(issue) === "content");
  const styleIssues = issues.filter((issue) => issueDimension(issue) === "style");
  const issueLines = (title, list) => [
    `## ${title}`,
    ...(list.length > 0
      ? list.map(
          (issue, index) =>
            `${index + 1}. [${issue.priority}] ${issue.type}：${issue.text}（module ${issue.module || "unknown"} / component ${
              issue.componentType || "unknown"
            } / anchor ${issue.anchor || "global"} / confidence ${Math.round((issue.confidence || 0) * 100)}%）`,
        )
      : ["无"]),
    "",
  ];
  const lines = [
    `# ${page.name} 设计验收报告`,
    "",
    `验收评分：${els.scoreValue.textContent} 分`,
    `问题数量：${issues.length}`,
    "",
    ...issueLines("验收维度 1：各模块错位像素差异", layoutIssues),
    ...issueLines("验收维度 2：内容差异（文案、图标、图片资源）", contentIssues),
    ...issueLines("验收维度 3：样式差异（颜色、圆角、透明度等）", styleIssues),
  ];

  const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${page.name}-设计验收报告.md`;
  link.click();
  URL.revokeObjectURL(url);
}

function normalizeTokenName(name) {
  return name
    .replace(/^android:/, "")
    .replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
    .replace(/_/g, "-")
    .toLowerCase();
}

function tokenCategory(name, value) {
  const key = `${name}:${value}`.toLowerCase();
  if (/#([0-9a-f]{3,8})\b/i.test(value) || key.includes("color") || key.includes("background") || key.includes("fill")) {
    return "颜色";
  }
  if (key.includes("text-size") || key.includes("font-size") || key.includes("font-weight") || key.includes("line-height")) {
    return "字体";
  }
  if (key.includes("radius") || key.includes("corner")) return "圆角";
  if (key.includes("shadow") || key.includes("elevation") || key.includes("effect")) return "阴影";
  if (key.includes("padding") || key.includes("margin") || key.includes("gap") || key.includes("spacing")) return "间距";
  if (key.includes("width") || key.includes("height") || /\b\d+(\.\d+)?(dp|sp|px|%)\b/i.test(value)) return "尺寸";
  return "其他";
}

function parseTokenText(text) {
  const tokens = [];
  const add = (name, value, source = "文本") => {
    if (!name || !value) return;
    const cleanName = normalizeTokenName(name.trim());
    const cleanValue = String(value).trim().replace(/^"|"$/g, "");
    tokens.push({
      name: cleanName,
      value: cleanValue,
      category: tokenCategory(cleanName, cleanValue),
      source,
    });
  };

  const attrRegex = /(?:android:|app:)?([a-zA-Z_][\w:.-]*)\s*=\s*"([^"]+)"/g;
  for (const match of text.matchAll(attrRegex)) add(match[1], match[2], "XML");

  const cssRegex = /([a-zA-Z-]+)\s*:\s*([^;{}\n]+);?/g;
  for (const match of text.matchAll(cssRegex)) add(match[1], match[2], "CSS");

  const colorRegex = /<color\s+name="([^"]+)">\s*([^<]+)\s*<\/color>/g;
  for (const match of text.matchAll(colorRegex)) add(match[1], match[2], "colors.xml");

  const dimenRegex = /<dimen\s+name="([^"]+)">\s*([^<]+)\s*<\/dimen>/g;
  for (const match of text.matchAll(dimenRegex)) add(match[1], match[2], "dimens.xml");

  const simpleRegex = /^\s*([\w.-]+)\s*[:=]\s*(.+?)\s*$/gm;
  for (const match of text.matchAll(simpleRegex)) add(match[1], match[2], "key:value");

  const seen = new Set();
  return tokens.filter((token) => {
    const id = `${token.name}|${token.value}`;
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

function valueComparable(value) {
  const color = value.match(/#([0-9a-f]{3,8})\b/i)?.[0]?.toUpperCase();
  const number = value.match(/-?\d+(\.\d+)?/)?.[0];
  const unit = value.match(/(dp|sp|px|%)\b/i)?.[0] || "";
  return {
    color,
    number: number === undefined ? null : Number(number),
    unit: unit.toLowerCase(),
  };
}

function compareTokenValues(design, dev) {
  const d = valueComparable(design.value);
  const v = valueComparable(dev.value);
  if (d.color && v.color) return d.color === v.color ? "通过" : `${d.color} → ${v.color}`;
  if (d.number !== null && v.number !== null) {
    const delta = Math.round((v.number - d.number) * 100) / 100;
    const unit = v.unit || d.unit;
    return delta === 0 ? "通过" : `${delta > 0 ? "+" : ""}${delta}${unit}`;
  }
  return design.value === dev.value ? "通过" : `${design.value} → ${dev.value}`;
}

function findBestTokenMatch(designToken, devTokens) {
  const sameName = devTokens.find((token) => token.name === designToken.name);
  if (sameName) return sameName;
  return devTokens.find((token) => token.category === designToken.category && token.value === designToken.value);
}

function compareTokens() {
  const designTokens = parseTokenText(els.designTokenInput.value);
  const devTokens = parseTokenText(els.devTokenInput.value);
  if (designTokens.length === 0 || devTokens.length === 0) {
    els.tokenCompareResult.innerHTML = `<span class="figma-error">请同时粘贴设计 token 和开发 token。</span>`;
    return;
  }

  const rows = designTokens.slice(0, 80).map((designToken) => {
    const devToken = findBestTokenMatch(designToken, devTokens);
    if (!devToken) {
      return { designToken, devToken: null, diff: "开发缺失", status: "缺失" };
    }
    const diff = compareTokenValues(designToken, devToken);
    return {
      designToken,
      devToken,
      diff,
      status: diff === "通过" ? "通过" : "偏差",
    };
  });

  const issueRows = rows.filter((row) => row.status !== "通过").slice(0, 12);
  if (issueRows.length > 0) {
    issues = issueRows.map((row, index) => ({
      type: `Token ${row.status}`,
      text: `${row.designToken.category} ${row.designToken.name}：设计 ${row.designToken.value}，开发 ${
        row.devToken?.value || "未找到"
      }，差异 ${row.diff}。`,
      priority: row.status === "缺失" ? "高" : "中",
      x: 16 + ((index * 17) % 68),
      y: 18 + ((index * 13) % 66),
      width: 10,
      height: 6,
    }));
    renderIssues();
  }

  els.tokenCompareResult.innerHTML = `
    <div class="token-summary">
      <span>设计 ${designTokens.length}</span>
      <span>开发 ${devTokens.length}</span>
      <span>偏差 ${rows.filter((row) => row.status !== "通过").length}</span>
    </div>
    <div class="token-table">
      ${rows
        .slice(0, 40)
        .map(
          (row) => `
            <div class="token-row ${row.status === "通过" ? "pass" : "fail"}">
              <span>${row.designToken.category}</span>
              <strong>${row.designToken.name}</strong>
              <em>设计 ${row.designToken.value}</em>
              <em>开发 ${row.devToken?.value || "未找到"}</em>
              <b>${row.diff}</b>
            </div>
          `,
        )
        .join("")}
    </div>
  `;
  els.checkStatus.textContent = "已生成 token 比对";
  updateWorkflowState();
}

function parseDesignTokenJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return parseFlexibleTokenValues(text);
  }
}

function parseFlexibleTokenValues(text) {
  const values = {};
  const source = String(text || "").replace(/\/\*[\s\S]*?\*\//g, "");
  const add = (key, value) => {
    if (!key || !value) return;
    values[normalizeTokenName(key)] = String(value).trim();
  };

  const cssDeclarationRegex = /([a-zA-Z-]+)\s*:\s*([^;{}\n]+);?/g;
  for (const match of source.matchAll(cssDeclarationRegex)) add(match[1], match[2]);

  const simpleRegex = /^\s*([\w.-]+)\s*[:=]\s*(.+?)\s*;?\s*$/gm;
  for (const match of source.matchAll(simpleRegex)) add(match[1], match[2]);

  const dimenRegex = /<dimen\s+name="([^"]+)">\s*([^<]+)\s*<\/dimen>/g;
  for (const match of source.matchAll(dimenRegex)) add(match[1], match[2]);

  const colorRegex = /<color\s+name="([^"]+)">\s*([^<]+)\s*<\/color>/g;
  for (const match of source.matchAll(colorRegex)) add(match[1], match[2]);

  return values;
}

function parseCssValues(cssText) {
  const source = String(cssText || "").replace(/\/\*[\s\S]*?\*\//g, "");
  const values = parseFlexibleTokenValues(source);
  const capture = (selector, prop, key) => {
    const block = source.match(new RegExp(`${selector}\\s*\\{([\\s\\S]*?)\\}`, "i"))?.[1] || "";
    const value = block.match(new RegExp(`${prop}\\s*:\\s*([^;]+)`, "i"))?.[1]?.trim();
    if (value) values[key] = value;
  };
  const captureGlobal = (prop, key) => {
    const value = source.match(new RegExp(`${prop}\\s*:\\s*([^;\\n]+)`, "i"))?.[1]?.trim();
    if (value) values[key] = value;
  };
  captureGlobal("width", "width");
  captureGlobal("height", "height");
  captureGlobal("background", "background");
  captureGlobal("background-color", "background-color");
  captureGlobal("border-radius", "radius");
  captureGlobal("font-size", "title-font-size");
  captureGlobal("font-weight", "title-font-weight");
  captureGlobal("color", "primary-text-color");
  captureGlobal("padding", "page-padding");
  capture("\\.button", "border-radius", "button-radius");
  capture("\\.button", "background", "button-background");
  capture("\\.card", "border-radius", "card-radius");
  capture("\\.card", "padding", "card-padding-x");
  capture("\\.card", "padding-left", "card-padding-x");
  capture("\\.card", "padding-top", "card-padding-y");
  capture("\\.title", "font-size", "title-font-size");
  capture("\\.title", "font-weight", "title-font-weight");
  capture("\\.title", "color", "primary-text-color");
  return values;
}

function tokenRole(name, value) {
  const key = `${name}:${value}`.toLowerCase();
  if (key.includes("radius") || key.includes("corner")) return "radius";
  if (key.includes("font-size") || key.includes("text-size") || key.includes("title-font-size") || /\d+(\.\d+)?sp\b/i.test(value)) {
    return "font";
  }
  if (key.includes("color") || /#([0-9a-f]{3,8})\b/i.test(value) || key.includes("background")) return "color";
  if (
    key.includes("padding") ||
    key.includes("margin") ||
    key.includes("spacing") ||
    key.includes("left") ||
    key.includes("top") ||
    key.includes("bottom") ||
    key.includes("width") ||
    key.includes("height")
  ) {
    return "spacing";
  }
  return "other";
}

function findComparableDevToken(designName, designValue, devValues) {
  const normalizedName = normalizeTokenName(designName);
  if (devValues[normalizedName] !== undefined) return { name: normalizedName, value: devValues[normalizedName] };
  const role = tokenRole(normalizedName, designValue);
  const candidates = Object.entries(devValues).filter(([name, value]) => tokenRole(name, value) === role);
  if (candidates.length === 0) return null;
  const semanticHints = {
    width: ["width", "w"],
    height: ["height", "h"],
    left: ["left", "start", "margin-left", "padding-left"],
    top: ["top", "margin-top", "padding-top"],
    bottom: ["bottom", "margin-bottom", "padding-bottom"],
    padding: ["padding"],
    radius: ["radius", "corner"],
  };
  const hints = semanticHints[normalizedName] || [normalizedName];
  const directNamePart = candidates.find(([name]) => normalizedName.includes(name) || name.includes(normalizedName));
  const semanticPart = candidates.find(([name]) => hints.some((hint) => name.includes(hint)));
  const selected = directNamePart || semanticPart || candidates[0];
  return { name: selected[0], value: selected[1] };
}

function numericCssValue(value) {
  const number = String(value || "").match(/-?\d+(\.\d+)?/)?.[0];
  return number === undefined ? null : Number(number);
}

function hexToRgb(hex) {
  const clean = String(hex || "").replace("#", "");
  if (![3, 6].includes(clean.length)) return null;
  const full = clean.length === 3 ? clean.split("").map((char) => char + char).join("") : clean;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

function colorDeltaPercent(expected, actual) {
  const a = hexToRgb(expected);
  const b = hexToRgb(actual);
  if (!a || !b) return 100;
  const delta = Math.abs(a.r - b.r) + Math.abs(a.g - b.g) + Math.abs(a.b - b.b);
  return Math.round((delta / 765) * 1000) / 10;
}

function firstCssValue(values, keys, fallback) {
  const match = keys.find((key) => values[key] !== undefined && String(values[key]).trim() !== "");
  return match ? values[match] : fallback;
}

function firstCssNumber(values, keys, fallback) {
  const value = firstCssValue(values, keys, null);
  const number = numericCssValue(value);
  return number === null ? fallback : number;
}

function normalizePreviewColor(value, fallback) {
  const raw = String(value || "").trim();
  if (/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(raw)) return raw;
  if (/^rgba?\(/i.test(raw)) return raw;
  if (/^color\(display-p3/i.test(raw)) {
    const channels = raw.match(/color\(display-p3\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/i);
    if (channels) {
      const rgb = channels.slice(1, 4).map((channel) => Math.round(Math.min(1, Number(channel)) * 255));
      return `rgb(${rgb.join(", ")})`;
    }
  }
  return fallback;
}

function normalizePreviewBackground(value, fallback) {
  const raw = String(value || "").trim();
  if (!raw) return fallback;
  if (/^radial-gradient|^linear-gradient/i.test(raw)) return raw;
  return normalizePreviewColor(raw, fallback);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function isCssLikeSource(text) {
  return /[.#\w-]+\s*\{[\s\S]*?\}|(?:^|\n)\s*[a-z-]+\s*:\s*[^;\n]+;?/i.test(text || "");
}

function isXmlLikeSource(text) {
  return /<resources|<dimen|<color|<string|<style/i.test(text || "");
}

function tokenPreviewRole(name, value) {
  const role = tokenRole(name, value);
  if (role !== "other") return role;
  const key = `${name}:${value}`.toLowerCase();
  if (key.includes("size")) return "font";
  if (key.includes("bg")) return "color";
  return "other";
}

function buildCssPreviewModel(values, mode) {
  const frameWidth = firstCssNumber(values, ["width", "screen-width", "page-width"], 360);
  const frameHeight = firstCssNumber(values, ["height", "screen-height", "page-height"], 440);
  const pageBg = normalizePreviewBackground(
    firstCssValue(values, ["background", "background-color", "page-background", "window-background", "color-background"], ""),
    mode === "design" ? "radial-gradient(87% 98% at 12% 13%, #CFEADD 0%, #DDE8EF 100%)" : "#dce8ed",
  );
  const textColor = normalizePreviewColor(
    firstCssValue(values, ["primary-text-color", "title-color", "text-color", "color", "text-primary"], ""),
    "#171717",
  );
  const accentColor = normalizePreviewColor(
    firstCssValue(values, ["primary-color", "button-background", "accent-color", "brand-color"], ""),
    "#171717",
  );
  const cardRadius = firstCssNumber(values, ["card-radius", "radius", "border-radius", "corner-radius"], 18);
  const buttonRadius = firstCssNumber(values, ["button-radius", "button-corner-radius", "radius"], 14);
  const cardPaddingX = firstCssNumber(values, ["card-padding-x", "padding-left", "padding-horizontal", "padding"], 20);
  const cardPaddingY = firstCssNumber(values, ["card-padding-y", "padding-top", "padding-vertical", "padding"], 18);
  const titleSize = firstCssNumber(values, ["title-font-size", "font-size", "text-size", "title-size"], 30);
  const titleWeight = firstCssNumber(values, ["title-font-weight", "font-weight", "text-weight"], 700);
  const stackGap = firstCssNumber(values, ["spacing", "gap", "margin-bottom"], 16);
  const pagePadding = firstCssNumber(values, ["page-padding", "padding", "padding-left"], 22);
  const frameRadius = firstCssNumber(values, ["frame-radius", "screen-radius", "window-radius"], 28);

  return {
    frameWidth,
    frameHeight,
    pageBg,
    textColor,
    accentColor,
    cardRadius,
    buttonRadius,
    cardPaddingX,
    cardPaddingY,
    titleSize,
    titleWeight,
    stackGap,
    pagePadding,
    frameRadius,
  };
}

function renderParsedTokenBoard(values, issues, mode) {
  const entries = Object.entries(values).slice(0, 28);
  if (entries.length === 0) return "";
  const issueText = issues.map((issue) => `${issue.expected}|${issue.actual}|${issue.component}|${issue.fixSuggestion}`).join(" ").toLowerCase();
  return `
    <div class="css-token-list">
      ${entries
        .map(([name, value]) => {
          const role = tokenPreviewRole(name, value);
          const valueText = String(value);
          const isMarked = mode === "dev" && issueText.includes(valueText.toLowerCase());
          const colorStyle = role === "color" ? `style="--token-swatch: ${normalizePreviewColor(value, "transparent")}"` : "";
          const numeric = numericCssValue(value);
          return `
            <article class="css-token-row-preview" data-token-role="${role}" data-qa-marked="${isMarked}">
              <span>${escapeHtml(role)}</span>
              <strong>${escapeHtml(name)}</strong>
              <em>${escapeHtml(value)}</em>
              ${
                role === "color"
                  ? `<i class="css-token-swatch" ${colorStyle}></i>`
                  : numeric !== null
                    ? `<i class="css-token-meter" style="--meter-size: ${Math.max(8, Math.min(100, numeric))}%"></i>`
                    : ""
              }
            </article>
          `;
        })
        .join("")}
    </div>
  `;
}

function sourceCapabilitySummary(sourceText, model, values) {
  const hasSize = values.width !== undefined || values.height !== undefined;
  const hasBackground = values.background !== undefined || values["background-color"] !== undefined;
  const hasComponentCss = /\.card\s*\{|\.button\s*\{|\.title\s*\{/i.test(sourceText || "");
  const hasLayoutXml = /<\w+[^>]*(layout_width|layout_height|android:id)/i.test(sourceText || "");
  return [
    {
      label: "画布尺寸",
      value: hasSize ? `${Math.round(model.frameWidth)} x ${Math.round(model.frameHeight)} px` : "未提供",
      ready: hasSize,
    },
    {
      label: "背景样式",
      value: hasBackground ? "已解析" : "未提供",
      ready: hasBackground,
    },
    {
      label: "组件样式",
      value: hasComponentCss ? "发现 card / button / title" : "未发现组件选择器",
      ready: hasComponentCss,
    },
    {
      label: "布局结构",
      value: hasLayoutXml ? "可渲染布局层级" : "未提供布局 XML / 图层树",
      ready: hasLayoutXml,
    },
  ];
}

function renderSourceSummary(model, values, mode, issues, sourceText) {
  const summary = sourceCapabilitySummary(sourceText, model, values);
  const visualReady = summary.find((item) => item.label === "布局结构")?.ready;
  return `
    <div class="css-source-summary">
      <div class="css-source-summary-head">
        <strong>${mode === "design" ? "设计 CSS 解析结果" : "开发资源解析结果"}</strong>
        <span>${visualReady ? "可结构渲染" : "仅可做 token / 样式比对"}</span>
      </div>
      <div class="css-source-capability">
        ${summary
          .map(
            (item) => `
              <article data-ready="${item.ready}">
                <span>${escapeHtml(item.label)}</span>
                <strong>${escapeHtml(item.value)}</strong>
              </article>
            `,
          )
          .join("")}
      </div>
      <div class="css-source-note">
        ${
          visualReady
            ? "已识别布局结构，可以进入结构渲染。"
            : "当前材料只有样式值，缺少图层树或布局 XML，不能准确还原真实 UI 画面。"
        }
      </div>
      <div class="css-source-token-panel">
        ${renderParsedTokenBoard(values, issues, mode)}
      </div>
    </div>
  `;
}

function cssIssuePreviewTarget(issue) {
  const text = `${issue.module} ${issue.component} ${issue.issueType} ${issue.fixSuggestion}`.toLowerCase();
  if (text.includes("按钮") || text.includes("button")) return { layer: "button", x: "22%", y: "70%" };
  if (text.includes("卡片") || text.includes("card") || text.includes("圆角")) return { layer: "card", x: "10%", y: "58%" };
  if (text.includes("文本") || text.includes("字号") || text.includes("字体") || text.includes("title") || text.includes("font")) {
    return { layer: "title", x: "10%", y: "30%" };
  }
  if (text.includes("颜色") || text.includes("背景") || text.includes("color") || text.includes("background")) return { layer: "screen", x: "92%", y: "18%" };
  return { layer: "screen", x: "88%", y: "42%" };
}

function cssPreviewIssueText(issue) {
  return `${issue.component}：设计 ${issue.expected}，开发 ${issue.actual}，容忍 ${issue.tolerance}`;
}

function renderCssMarkers(issues, layer) {
  return issues
    .map((issue, index) => ({ issue, index, target: cssIssuePreviewTarget(issue) }))
    .filter((item) => item.target.layer === layer)
    .map(
      ({ issue, index, target }) => `
        <div class="css-preview-marker" style="--pin-x: ${target.x}; --pin-y: ${target.y};">
          <div class="css-preview-pin"><span>${index + 1}</span></div>
          <div class="css-preview-callout">${cssPreviewIssueText(issue)}</div>
        </div>
      `,
    )
    .join("");
}

function renderCssPreviewPane(container, model, options = {}) {
  if (!container) return;
  const issuesForPreview = options.issues || [];
  const mode = options.mode || "design";
  const sourceText = options.sourceText || "";
  const values = options.values || {};
  container.innerHTML = renderSourceSummary(model, values, mode, issuesForPreview, sourceText);
}

function renderCssPreview(designTokens, devValues, parseSummary = { designCount: 0, devCount: 0 }, cssIssues = []) {
  if (parseSummary.designCount > 0) {
    renderCssPreviewPane(els.cssDesignPreview, buildCssPreviewModel(designTokens, "design"), {
      mode: "design",
      sourceText: els.cssDesignTokenInput.value,
      values: designTokens,
    });
  } else if (els.cssDesignPreview) {
    els.cssDesignPreview.innerHTML = `<div class="css-preview-empty">粘贴画板 CSS 后生成设计稿渲染预览。</div>`;
  }

  if (parseSummary.devCount > 0) {
    renderCssPreviewPane(els.cssDevPreview, buildCssPreviewModel(devValues, "dev"), {
      mode: "dev",
      sourceText: els.cssDevInput.value,
      values: devValues,
      issues: cssIssues,
    });
  } else if (els.cssDevPreview) {
    els.cssDevPreview.innerHTML = `<div class="css-preview-empty">粘贴开发 CSS 或选择 RES / XML 文件后生成开发实现预览。</div>`;
  }

  if (els.cssPreviewStatus) {
    els.cssPreviewStatus.textContent = `已解析：设计 ${parseSummary.designCount} / 开发 ${parseSummary.devCount}，标记 ${cssIssues.length}`;
  }
  if (els.cssDesignPreviewMeta) els.cssDesignPreviewMeta.textContent = `识别 ${parseSummary.designCount} 个样式值`;
  if (els.cssDevPreviewMeta) els.cssDevPreviewMeta.textContent = `识别 ${parseSummary.devCount} 个样式值`;
}

function refreshCssPreviewOnly() {
  const designTokens = parseDesignTokenJson(els.cssDesignTokenInput.value);
  const devValues = parseCssValues(els.cssDevInput.value);
  renderCssPreview(designTokens, devValues, {
    designCount: Object.keys(designTokens).length,
    devCount: Object.keys(devValues).length,
  });
  els.cssQaStatus.textContent = "预览已更新，运行验收后生成标记";
  els.cssIssueSummary.textContent = "0 个问题";
  els.cssIssueList.innerHTML = `<div class="issue-empty">运行 CSS 验收后生成模块、组件、位置、设计预期、开发实际、容忍阈值和修复建议。</div>`;
}

function buildCssIssue({ module, component, issueType, severity, bbox, expected, actual, tolerance, fixSuggestion }) {
  return { module, component, issueType, severity, bbox, expected, actual, tolerance, fixSuggestion, status: "open" };
}

function runCssQa() {
  const designTokens = parseDesignTokenJson(els.cssDesignTokenInput.value);
  const devValues = parseCssValues(els.cssDevInput.value);
  const tolerance = {
    spacing: Number(els.spacingToleranceInput.value) || 4,
    radius: Number(els.radiusToleranceInput.value) || 2,
    font: Number(els.fontToleranceInput.value) || 1,
    color: Number(els.colorToleranceInput.value) || 3,
  };
  const ruleMap = [
    {
      token: "button-radius",
      module: "按钮组",
      component: "按钮",
      issueType: "Token 不一致",
      toleranceKey: "radius",
      bbox: [0, 0, 0, 0],
      fix: "将 .button 的 border-radius 调整为 Design Token button-radius。",
    },
    {
      token: "card-radius",
      module: "卡片列表",
      component: "卡片",
      issueType: "Token 不一致",
      toleranceKey: "radius",
      bbox: [0, 0, 0, 0],
      fix: "将 .card 的 border-radius 调整为 Design Token card-radius。",
    },
    {
      token: "card-padding-x",
      module: "卡片列表",
      component: "卡片",
      issueType: "间距异常",
      toleranceKey: "spacing",
      bbox: [0, 0, 0, 0],
      fix: "将 .card 的左右 padding 调整为 Design Token card-padding-x。",
    },
    {
      token: "title-font-size",
      module: "头部",
      component: "文本",
      issueType: "字体异常",
      toleranceKey: "font",
      bbox: [0, 0, 0, 0],
      fix: "将 .title 的 font-size 调整为 Design Token title-font-size。",
    },
  ];

  const cssIssues = [];
  for (const rule of ruleMap) {
    if (designTokens[rule.token] === undefined || devValues[rule.token] === undefined) continue;
    const expected = numericCssValue(designTokens[rule.token]);
    const actual = numericCssValue(devValues[rule.token]);
    const delta = Math.abs(actual - expected);
    const maxDelta = tolerance[rule.toleranceKey];
    if (expected !== null && actual !== null && delta > maxDelta) {
      cssIssues.push(
        buildCssIssue({
          module: rule.module,
          component: rule.component,
          issueType: rule.issueType,
          severity: delta > maxDelta * 2 ? "high" : "medium",
          bbox: rule.bbox,
          expected: designTokens[rule.token],
          actual: devValues[rule.token],
          tolerance: `${maxDelta}px`,
          fixSuggestion: rule.fix,
        }),
      );
    }
  }

  if (designTokens["primary-text-color"] && devValues["primary-text-color"]) {
    const delta = colorDeltaPercent(designTokens["primary-text-color"], devValues["primary-text-color"]);
    if (delta > tolerance.color) {
      cssIssues.push(
        buildCssIssue({
          module: "头部",
          component: "文本",
          issueType: "Token 不一致",
          severity: delta > tolerance.color * 2 ? "high" : "medium",
          bbox: [0, 0, 0, 0],
          expected: designTokens["primary-text-color"],
          actual: devValues["primary-text-color"],
          tolerance: `${tolerance.color}%`,
          fixSuggestion: "将 .title 的 color 调整为 Design Token primary-text-color。",
        }),
      );
    }
  }

  const existingIssueKeys = new Set(cssIssues.map((issue) => `${issue.expected}|${issue.actual}`));
  for (const [designName, designValue] of Object.entries(designTokens).slice(0, 80)) {
    const role = tokenRole(designName, designValue);
    if (role === "other") continue;
    const devToken = findComparableDevToken(designName, designValue, devValues);
    if (!devToken) {
      cssIssues.push(
        buildCssIssue({
          module: role === "font" ? "文本样式" : role === "color" ? "颜色系统" : "布局样式",
          component: normalizeTokenName(designName),
          issueType: "开发缺失",
          severity: "medium",
          bbox: [0, 0, 0, 0],
          expected: designValue,
          actual: "未找到匹配 CSS / XML token",
          tolerance: role === "color" ? `${tolerance.color}%` : `${tolerance[role]}px`,
          fixSuggestion: `请在开发样式中补充或映射 ${normalizeTokenName(designName)}。`,
        }),
      );
      continue;
    }

    if (existingIssueKeys.has(`${designValue}|${devToken.value}`)) continue;
    if (role === "color") {
      const delta = colorDeltaPercent(designValue, devToken.value);
      if (delta > tolerance.color) {
        cssIssues.push(
          buildCssIssue({
            module: "颜色系统",
            component: normalizeTokenName(designName),
            issueType: "颜色 Token 不一致",
            severity: delta > tolerance.color * 2 ? "high" : "medium",
            bbox: [0, 0, 0, 0],
            expected: designValue,
            actual: devToken.value,
            tolerance: `${tolerance.color}%`,
            fixSuggestion: `将开发 token ${devToken.name} 调整为设计 token ${normalizeTokenName(designName)}。`,
          }),
        );
      }
      continue;
    }

    const expected = numericCssValue(designValue);
    const actual = numericCssValue(devToken.value);
    if (expected === null || actual === null) continue;
    const maxDelta = tolerance[role] || tolerance.spacing;
    const delta = Math.abs(actual - expected);
    if (delta > maxDelta) {
      cssIssues.push(
        buildCssIssue({
          module: role === "font" ? "文本样式" : role === "radius" ? "圆角系统" : "布局样式",
          component: normalizeTokenName(designName),
          issueType: role === "font" ? "字号异常" : role === "radius" ? "圆角 Token 不一致" : "间距异常",
          severity: delta > maxDelta * 2 ? "high" : "medium",
          bbox: [0, 0, 0, 0],
          expected: designValue,
          actual: devToken.value,
          tolerance: `${maxDelta}px`,
          fixSuggestion: `将开发 token ${devToken.name} 从 ${devToken.value} 调整为 ${designValue}。`,
        }),
      );
    }
  }

  const parseSummary = {
    designCount: Object.keys(designTokens).length,
    devCount: Object.keys(devValues).length,
  };
  renderCssPreview(designTokens, devValues, parseSummary, cssIssues);
  renderCssIssues(cssIssues, parseSummary);
}

function renderCssIssues(cssIssues, parseSummary = { designCount: 0, devCount: 0 }) {
  els.cssQaStatus.textContent = `规则验收完成：${cssIssues.length} 个问题`;
  els.cssIssueSummary.textContent = `${cssIssues.length} 个问题`;
  els.cssIssueList.innerHTML =
    cssIssues.length === 0
      ? `<div class="issue-empty">${
          parseSummary.designCount === 0 || parseSummary.devCount === 0
            ? `未解析到足够的 token。设计侧解析 ${parseSummary.designCount} 个，开发侧解析 ${parseSummary.devCount} 个。请粘贴 JSON、CSS key:value、Android dimen/color XML。`
            : `未发现超过容忍阈值的 CSS / Token 问题。已解析设计 token ${parseSummary.designCount} 个，开发 token ${parseSummary.devCount} 个。`
        }</div>`
      : cssIssues
          .map(
            (issue, index) => `
      <article class="structured-issue-card">
        <div class="issue-head">
          <span class="issue-badge">${index + 1}. ${issue.issueType}</span>
          <span class="issue-priority">${issue.severity}</span>
        </div>
        <pre>${JSON.stringify(
          {
            module: issue.module,
            component: issue.component,
            issueType: issue.issueType,
            severity: issue.severity,
            bbox: issue.bbox,
            expected: issue.expected,
            actual: issue.actual,
            tolerance: issue.tolerance,
            fixSuggestion: issue.fixSuggestion,
          },
          null,
          2,
        )}</pre>
        <div class="review-actions">
          <button>接受</button>
          <button>驳回</button>
          <button>忽略</button>
          <button>指派开发</button>
        </div>
      </article>
    `,
          )
          .join("");
}

function exportCssQa() {
  const text = els.cssIssueList.innerText || "暂无 CSS 验收问题";
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "CSS验收开发修复任务.txt";
  link.click();
  URL.revokeObjectURL(url);
}

async function importDevTokenFiles(files) {
  const selected = [...files].filter((file) => /\.(xml|css|txt|json)$/i.test(file.name));
  if (selected.length === 0) {
    els.tokenCompareResult.innerHTML = `<span class="figma-error">请选择 XML、CSS、TXT 或 JSON 文件。</span>`;
    return;
  }

  const chunks = await Promise.all(
    selected.map(async (file) => {
      const text = await file.text();
      return `\n\n<!-- ${file.webkitRelativePath || file.name} -->\n${text}`;
    }),
  );
  els.devTokenInput.value = chunks.join("");
  els.tokenCompareResult.innerHTML = `已导入 ${selected.length} 个开发资源文件，可以点击「生成」进行比对。`;
  els.checkStatus.textContent = `已导入 ${selected.length} 个开发 token 文件`;
  updateWorkflowState();
}

async function importCssDevFiles(files) {
  const selected = [...files].filter((file) => /\.(xml|css|txt|json)$/i.test(file.name));
  if (selected.length === 0) {
    els.cssQaStatus.textContent = "请选择 XML、CSS、TXT 或 JSON 文件";
    return;
  }

  const chunks = await Promise.all(
    selected.map(async (file) => {
      const text = await file.text();
      return `\n\n<!-- ${file.webkitRelativePath || file.name} -->\n${text}`;
    }),
  );
  els.cssDevInput.value = chunks.join("");
  els.cssQaStatus.textContent = `已导入 ${selected.length} 个开发 res / CSS 文件`;
  const designTokens = parseDesignTokenJson(els.cssDesignTokenInput.value);
  const devValues = parseCssValues(els.cssDevInput.value);
  renderCssPreview(designTokens, devValues, {
    designCount: Object.keys(designTokens).length,
    devCount: Object.keys(devValues).length,
  });
}

function runPrimaryWorkflowAction() {
  const designImageReady = hasDesignImage();
  const devReady = hasDevImage();
  const figmaReady = hasFigmaDesignReference();

  if (!designImageReady && !figmaReady) {
    els.designUpload.click();
    return;
  }

  if (!devReady) {
    els.devUpload.click();
    return;
  }

  if (designImageReady && devReady) {
    if (issues.length > 0) {
      exportReport();
      return;
    }
    runAutoCheck();
    return;
  }

  if (figmaReady && devReady) {
    switchView("overlay");
    els.checkStatus.textContent = "已切换到叠加人工验收";
    updateWorkflowState();
  }
}

els.designUpload.addEventListener("change", () =>
  readImage(
    els.designUpload,
    els.designImage,
    els.overlayDesign,
    els.designFrame,
    els.designFileName,
    els.designMeta,
  ),
);

els.devUpload.addEventListener("change", () =>
  readImage(els.devUpload, els.devImage, els.overlayDev, els.devFrame, els.devFileName, els.devMeta),
);
els.designUploadCta.addEventListener("click", () => els.designUpload.click());
els.devUploadCta.addEventListener("click", () => els.devUpload.click());

els.devFrame.addEventListener("click", (event) => {
  if (!els.devFrame.classList.contains("has-image")) return;
  const rect = els.devImage.getBoundingClientRect();
  selectedPoint = {
    x: Math.min(
      100,
      Math.max(0, ((event.clientX - rect.left) / rect.width) * 100),
    ),
    y: Math.min(
      100,
      Math.max(0, ((event.clientY - rect.top) / rect.height) * 100),
    ),
  };
  renderIssues();
});

window.addEventListener("resize", renderIssues);

document.querySelectorAll(".segmented button").forEach((button) => {
  button.addEventListener("click", () => switchView(button.dataset.view));
});

els.dimensionTabs.forEach((button) => {
  button.addEventListener("click", () => switchDimension(button.dataset.dimension));
});

els.opacitySlider.addEventListener("input", () => {
  els.overlayDev.style.opacity = Number(els.opacitySlider.value) / 100;
});

els.parseFigmaBtn.addEventListener("click", handleParseFigmaUrl);
els.figmaUrlInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") handleParseFigmaUrl();
});
els.readFigmaTokensBtn.addEventListener("click", readFigmaTokens);
els.compareTokensBtn.addEventListener("click", compareTokens);
els.designTokenInput.addEventListener("input", updateWorkflowState);
els.devTokenInput.addEventListener("input", updateWorkflowState);
els.chooseDevTokenFilesBtn.addEventListener("click", () => els.devTokenFilesInput.click());
els.devTokenFilesInput.addEventListener("change", () => importDevTokenFiles(els.devTokenFilesInput.files));
els.enterWorkspaceBtn.addEventListener("click", showWorkspace);
els.navEnterWorkspaceBtn.addEventListener("click", showWorkspace);
els.backHomeBtn.addEventListener("click", showHome);
els.workspaceTabs.forEach((button) => {
  button.addEventListener("click", () => switchWorkspaceTab(button.dataset.workspaceTab));
});
els.runCssQaBtn.addEventListener("click", runCssQa);
els.exportCssQaBtn.addEventListener("click", exportCssQa);
els.chooseCssDevFilesBtn.addEventListener("click", () => els.cssDevFilesInput.click());
els.cssDevFilesInput.addEventListener("change", () => importCssDevFiles(els.cssDevFilesInput.files));
els.cssDesignTokenInput.addEventListener("input", refreshCssPreviewOnly);
els.cssDevInput.addEventListener("input", refreshCssPreviewOnly);
els.annotationRunBtn?.addEventListener("click", runAnnotationGeneration);
els.annotationExportBtn?.addEventListener("click", exportReport);

els.addIssueBtn.addEventListener("click", addIssue);
els.clearIssuesBtn.addEventListener("click", () => {
  issues = [];
  renderIssues();
  renderStructureQa(qaStructure, issues);
  renderAnnotationPage();
});
els.addPageBtn.addEventListener("click", () => {
  const id = pages.length + 1;
  pages.push({ id, name: `新页面 ${id}`, status: "待上传" });
  activePageId = id;
  els.currentPageTitle.textContent = `新页面 ${id}`;
  renderPages();
});
els.runCheckBtn.addEventListener("click", runAutoCheck);
els.primaryActionBtn.addEventListener("click", runPrimaryWorkflowAction);
els.exportBtn.addEventListener("click", exportReport);

els.overlayDev.style.opacity = Number(els.opacitySlider.value) / 100;
els.figmaUrlInput.value = DEFAULT_FIGMA_URL;
initHomeParticles();
renderPages();
renderIssues();
renderStructureQa();
renderAnnotationPage();
refreshCssPreviewOnly();
