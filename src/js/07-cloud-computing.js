(() => {
  const nav = document.querySelector(".lab-nav");
  const wrap = document.querySelector(".wrap");
  const footer = document.querySelector(".footer");
  const dashboard = document.querySelector("#dashboard");
  const detail = document.querySelector("#detail");
  const moduleView = document.querySelector("#modulesView");
  const toolsView = document.querySelector("#toolsView");
  const searchRow = document.querySelector(".searchrow");
  const subtitle = document.querySelector(".lab-subtitle");
  if (!nav || !wrap || !footer || !dashboard) return;

  const subjectPicker = document.createElement("div");
  subjectPicker.className = "subject-picker";
  subjectPicker.innerHTML = '<button class="subject-picker-button" type="button" aria-haspopup="true" aria-expanded="false">Subjects <span aria-hidden="true">⌄</span></button><div class="subject-picker-menu" hidden><button type="button" data-subject="data-science">Data Science <small>DS Laboratory</small></button><button type="button" data-subject="cloud-computing">Cloud Computing <small>Cloud Laboratory</small></button></div>';
  nav.prepend(subjectPicker);

  const cloud = document.createElement("section");
  cloud.className = "cloud-view";
  cloud.hidden = true;
  cloud.innerHTML = '<div class="cloud-nav" role="navigation" aria-label="Cloud Computing navigation"></div><div class="cloud-content" aria-live="polite"></div>';
  wrap.insertBefore(cloud, footer);

  const content = cloud.querySelector(".cloud-content");
  const cloudNav = cloud.querySelector(".cloud-nav");
  const views = {
    Home: {
      eyebrow: "CLOUD COMPUTING LABORATORY", title: "Learn how the cloud works",
      intro: "Explore cloud concepts through practical projects, guided learning, hackathon challenges, careers, and modules.",
      cards: [
        ["PROJECTS", "Build in the cloud", "Explore starter projects in storage, hosting, data platforms, and cloud automation.", "Projects"],
        ["HACKATHON", "Take on a challenge", "Browse challenge ideas that connect cloud services to real learning goals.", "Hackathon"],
        ["SKILL LEARN", "Grow your cloud skills", "Follow a practical path from cloud basics to deployment and operations.", "Skill Learn"],
        ["CAREERS", "Explore cloud careers", "Learn about common roles and the skills they use.", "Careers"],
        ["MODULES", "Study the modules", "Review the foundations, services, security, and architecture of cloud computing.", "Modules"],
      ],
    },
    Projects: { eyebrow: "PROJECT WORKSHOP", title: "Cloud Computing Projects", intro: "Use these project briefs to practise cloud architecture, deployment, storage, and automation.", cards: [
      ["01 · STORAGE", "Cloud file archive", "Design a secure object storage workflow with clear access and retention rules."],
      ["02 · HOSTING", "Static website deployment", "Plan a static site deployment with a CDN, HTTPS, and a simple release checklist."],
      ["03 · DATA", "Cloud data pipeline", "Sketch a pipeline that collects, stores, and prepares data for analysis."],
      ["04 · AUTOMATION", "Infrastructure starter", "Document repeatable infrastructure setup and how to clean up test resources."],
    ] },
    Hackathon: { eyebrow: "BUILD · SHARE · LEARN", title: "Cloud Hackathon", intro: "Pick a challenge, build a small working concept, and present the design decisions behind it.", cards: [
      ["CHALLENGE 01", "Campus services", "Prototype a reliable cloud hosted service that helps students find useful campus information."],
      ["CHALLENGE 02", "Greener computing", "Design a cloud workflow that tracks resource use and suggests ways to reduce waste."],
      ["CHALLENGE 03", "Data for good", "Create a simple, privacy conscious cloud data flow for a community problem."],
    ] },
    "Skill Learn": { eyebrow: "GUIDED LEARNING", title: "Cloud Skills", intro: "Build understanding in stages. Try each topic in a provider learning environment when available.", cards: [
      ["STAGE 01", "Cloud foundations", "Learn cloud service models, regions, availability zones, and shared responsibility."],
      ["STAGE 02", "Storage and networking", "Compare object, block, and file storage; practise network and access basics."],
      ["STAGE 03", "Compute and deployment", "Explore virtual machines, containers, serverless functions, and deployment workflows."],
      ["STAGE 04", "Security and operations", "Study identity, least privilege, monitoring, backups, and cost awareness."],
    ] },
    Careers: { eyebrow: "CAREER EXPLORER", title: "Cloud Computing Careers", intro: "Explore role families and the practical skills that help prepare for them.", cards: [
      ["DESIGN", "Cloud architect", "Plans cloud systems around reliability, security, performance, and cost."],
      ["BUILD", "Cloud engineer", "Builds and maintains cloud infrastructure, services, and deployment workflows."],
      ["AUTOMATE", "DevOps engineer", "Improves software delivery through automation, observability, and collaboration."],
      ["PROTECT", "Cloud security analyst", "Helps review identity, configuration, monitoring, and cloud security controls."],
    ] },
    Modules: { eyebrow: "COURSE MATERIALS", title: "Cloud Computing Modules", intro: "A suggested learning sequence for the Cloud Computing laboratory.", cards: [
      ["MODULE 01", "Cloud foundations", "Service models, deployment models, regions, and shared responsibility.", "Module 1"],
      ["MODULE 02", "Compute and storage", "Virtual machines, containers, object storage, and databases."],
      ["MODULE 03", "Networking and security", "Virtual networks, identity, access control, and secure connectivity."],
      ["MODULE 04", "Cloud architecture", "Availability, scaling, resilience, monitoring, and cost planning."],
      ["MODULE 05", "Deployment and automation", "Source control, continuous delivery, infrastructure as code, and operations."],
    ] },
  };
  const pages = Object.keys(views);
  cloudNav.innerHTML = pages.map((page) => `<button type="button" data-cloud-page="${page}"${page === "Home" ? ' class="active" aria-current="page"' : ""}>${page}</button>`).join("");

  function showCloudPage(page) {
    const view = views[page] || views.Home;
    const activePage = page === "Module 1" ? "Modules" : page;
    cloudNav.querySelectorAll("[data-cloud-page]").forEach((button) => {
      const active = button.dataset.cloudPage === activePage;
      button.classList.toggle("active", active);
      if (active) button.setAttribute("aria-current", "page"); else button.removeAttribute("aria-current");
    });
    if (page === "Module 1") {
      content.innerHTML = `<button class="cloud-module-back" type="button" data-cloud-back>← Back to Modules</button><section class="cloud-hero"><span class="cloud-eyebrow">CLOUD COMPUTING · MODULE 01</span><div class="cloud-hero-main"><div><h2>Cloud Foundations</h2><p>Module 1 course materials and CHO document.</p></div><span class="cloud-subject-code">SUBJECT CODE <b>22IT102003</b></span></div><p>Module 1 course materials and CHO document.</p></section><div class="cloud-module-resources"><article class="cloud-module-resource"><span class="cloud-card-label">COURSE MATERIAL</span><h3>Cloud Computing Course Material</h3><p>The full Module 1 course material PDF.</p><a href="cloud-computing/module-01/Cloud_computing_coursematerial.pdf" target="_blank" rel="noopener">Open course PDF ↗</a><a href="cloud-computing/module-01/Cloud_computing_coursematerial.pdf" download>Download course material ↓</a></article><article class="cloud-module-resource"><span class="cloud-card-label">CHO</span><h3>CC CHO</h3><p>Module 1 CHO document.</p><a href="cloud-computing/module-01/CC_CHO.doc" download>Download CHO document ↓</a></article></div>`;
      content.querySelector("[data-cloud-back]").addEventListener("click", () => showCloudPage("Modules"));
      return;
    }
    content.innerHTML = `<section class="cloud-hero"><span class="cloud-eyebrow">${view.eyebrow}</span><div class="cloud-hero-main"><div><h2>${view.title}</h2><p>${view.intro}</p></div><span class="cloud-subject-code">SUBJECT CODE <b>22IT102003</b></span></div></section><div class="cloud-cards">${view.cards.map(([label, title, description, target]) => `<article class="cloud-card"><span class="cloud-card-label">${label}</span><h3>${title}</h3><p>${description}</p>${target ? `<button type="button" data-cloud-target="${target}">Explore ${title} <span aria-hidden="true">→</span></button>` : ""}</article>`).join("")}</div><p class="cloud-note">Learning content is provided for practice. Review a cloud provider’s pricing before creating resources.</p>`;
    content.querySelectorAll("[data-cloud-target]").forEach((button) => button.addEventListener("click", () => showCloudPage(button.dataset.cloudTarget)));
  }

  function openDataScience() {
    nav.classList.remove("cloud-mode");
    cloud.hidden = true;
    dashboard.classList.remove("hide");
    detail?.classList.remove("show");
    if (moduleView) moduleView.hidden = true;
    if (toolsView) toolsView.hidden = true;
    if (searchRow) searchRow.hidden = false;
    if (subtitle) subtitle.textContent = "DATA SCIENCE LABORATORY";
    nav.querySelectorAll("[data-nav]").forEach((button) => button.classList.toggle("active", button.dataset.nav === "home"));
    subjectPicker.querySelector(".subject-picker-button").classList.remove("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openCloudComputing() {
    nav.classList.add("cloud-mode");
    cloud.hidden = false;
    dashboard.classList.add("hide");
    detail?.classList.remove("show");
    if (moduleView) moduleView.hidden = true;
    if (toolsView) toolsView.hidden = true;
    if (searchRow) searchRow.hidden = true;
    if (subtitle) subtitle.textContent = "CLOUD COMPUTING LABORATORY";
    nav.querySelectorAll("[data-nav]").forEach((button) => button.classList.remove("active"));
    subjectPicker.querySelector(".subject-picker-button").classList.add("active");
    showCloudPage("Home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const pickerButton = subjectPicker.querySelector(".subject-picker-button");
  const pickerMenu = subjectPicker.querySelector(".subject-picker-menu");
  pickerButton.addEventListener("click", () => {
    const open = pickerMenu.hidden;
    pickerMenu.hidden = !open;
    pickerButton.setAttribute("aria-expanded", String(open));
  });
  subjectPicker.querySelector('[data-subject="data-science"]').addEventListener("click", () => { pickerMenu.hidden = true; pickerButton.setAttribute("aria-expanded", "false"); openDataScience(); });
  subjectPicker.querySelector('[data-subject="cloud-computing"]').addEventListener("click", () => { pickerMenu.hidden = true; pickerButton.setAttribute("aria-expanded", "false"); openCloudComputing(); });
  cloudNav.addEventListener("click", (event) => {
    const button = event.target.closest("[data-cloud-page]");
    if (button) showCloudPage(button.dataset.cloudPage);
  });
  document.addEventListener("click", (event) => {
    if (!subjectPicker.contains(event.target)) {
      pickerMenu.hidden = true;
      pickerButton.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !pickerMenu.hidden) {
      pickerMenu.hidden = true;
      pickerButton.setAttribute("aria-expanded", "false");
      pickerButton.focus();
    }
  });
})();
