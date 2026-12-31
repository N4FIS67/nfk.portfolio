const PROJECTS = [
  {
    id: "pvc",
    num: "01",
    title: "Effect of Chemical-Contaminated Soil on Degradation of PVC Pipelines",
    platform: null,
    overview:
      "Investigated the degradation of uPVC pipes exposed to lead (Pb)- and cadmium (Cd)-contaminated soil through an accelerated six-month soil-burial experiment. Evaluated changes in mechanical properties using hydrostatic burst, tensile, compressive, and flexural testing. Performed comparative analysis of the results to assess the effects of heavy metal exposure on pipe strength and structural integrity.",
    points: [],
    stats: {
      note: "Percentage reduction of mechanical properties of pipe groups compared to new pipes",
      rows: [
        { label: "Burst Pressure", lead: "7.10%", cadmium: "5.70%" },
        { label: "Tensile Strength", lead: "—", cadmium: "—" },
        { label: "Compressive Strength", lead: "—", cadmium: "—" },
        { label: "Flexural Strength", lead: "—", cadmium: "—" },
      ],
    },
    images: [
      { src: "work/img-003.jpg", alt: "PVC pipe samples" },
      { src: "work/img-004.jpg", alt: "Lead nitrate and cadmium chloride salts" },
      { src: "work/img-006.jpg", alt: "Sample pipe" },
      { src: "work/img-007.jpg", alt: "Chemically contaminated soil container" },
      { src: "work/img-008.jpg", alt: "Accelerated chemical-contaminated soil column" },
      { src: "work/img-009.jpg", alt: "Hydrostatic pressure testing process" },
      { src: "work/img-010.jpg", alt: "Hydrostatic testing setup" },
      { src: "work/img-013.jpg", alt: "Tensile testing process" },
      { src: "work/img-014.jpg", alt: "Compression testing process" },
      { src: "work/img-015.jpg", alt: "Flexural testing process" },
      { src: "work/img-011.jpg", alt: "Percentage reduction chart of mechanical properties" },
    ],
  },
  {
    id: "oil",
    num: "02",
    title: "Condition Monitoring of Industrial Lubricating Oils",
    platform: "Eraoil — Eralytics",
    overview:
      "Conducted lubricating oil condition monitoring to evaluate oil quality and assess its suitability for continued use in industrial machinery. Performed oil analysis using the Eraoil oil condition monitoring instrument by Eralytics, following the testing procedure to obtain and interpret oil condition data.",
    points: [
      "Operated the Eralytics Eraoil instrument for lubricating oil analysis.",
      "Prepared oil samples and conducted condition monitoring tests.",
      "Followed the required testing procedures to ensure reliable measurements.",
      "Analysed test outputs to assess lubricant condition and identify potential degradation.",
    ],
    images: [
      { src: "work/img-016.jpg", alt: "Oil condition monitoring instrument" },
      { src: "work/img-017.jpg", alt: "Workflow of testing process" },
      { src: "work/img-018.jpg", alt: "Sample preparation" },
      { src: "work/img-019.jpg", alt: "Testing procedure step" },
      { src: "work/img-020.jpg", alt: "Instrument operation" },
      { src: "work/img-021.jpg", alt: "Workflow overview" },
      { src: "work/img-022.jpg", alt: "Analysis report view" },
      { src: "work/img-023.jpg", alt: "Analysis report detail" },
      { src: "work/img-024.jpg", alt: "Condition data readout" },
      { src: "work/img-025.jpg", alt: "Test output interpretation" },
      { src: "work/img-028.jpg", alt: "Analysis report summary" },
      { src: "work/img-029.jpg", alt: "Lubricant condition assessment" },
    ],
  },
  {
    id: "mro",
    num: "03",
    title: "MRO Spare Parts Inspection & Root Cause Analysis",
    platform: null,
    overview:
      "Conducted Maintenance, Repair and Operations (MRO) spare parts inspections across various SBUs of AKIJ Resource, focussing on evaluating mechanical and electrical spare parts, identifying potential failure causes, and recommending corrective actions to improve maintenance effectiveness and operational reliability.",
    points: [
      "Inspected mechanical and electrical MRO spare parts across multiple SBUs.",
      "Conducted root cause analysis (RCA) of spare part issues and failures.",
      "Identified potential operator-related issues contributing to equipment or component problems.",
      "Recommended practical corrective and preventive solutions to address identified issues.",
      "Supported maintenance decision-making through technical inspection and failure analysis.",
    ],
    images: [
      { src: "work/img-030.jpg", alt: "Spare parts inspection" },
      { src: "work/img-031.jpg", alt: "Mechanical spare part review" },
      { src: "work/img-032.jpg", alt: "Electrical spare part inspection" },
      { src: "work/img-033.jpg", alt: "Inspection documentation" },
      { src: "work/img-034.jpg", alt: "Root cause analysis of spare parts" },
      { src: "work/img-035.jpg", alt: "Component failure examination" },
      { src: "work/img-036.jpg", alt: "Corrective action review" },
      { src: "work/img-038.jpg", alt: "MRO inspection across SBUs" },
      { src: "work/img-039.jpg", alt: "Technical inspection detail" },
      { src: "work/img-040.jpg", alt: "Failure analysis support" },
    ],
  },
  {
    id: "buzz",
    num: "04",
    title: "The Buzz Wire Game",
    platform: "Arduino UNO",
    overview:
      "Designed and developed a Buzz Wire Game using an Arduino UNO and various sensing components. The system challenges players to guide a conductive loop along a shaped wire path without making contact. Any contact triggers a buzzer, while voltage and current sensors monitor electrical parameters in real time and display the data on a screen.",
    points: [
      "Designed the mechanical structure of The Buzz Wire Game.",
      "Sourced the required components and materials.",
      "Assembled and integrated the system components.",
      "Supported testing and validation of the final prototype.",
    ],
    images: [
      { src: "work/img-042.jpg", alt: "Front view of The Buzz Wire Game setup" },
      { src: "work/img-043.jpg", alt: "Wiring panel of The Buzz Wire Game" },
      { src: "work/img-044.jpg", alt: "I2C LCD display with module" },
      { src: "work/img-046.jpg", alt: "Arduino UNO" },
      { src: "work/img-048.jpg", alt: "LDR sensor" },
      { src: "work/img-050.jpg", alt: "Voltage sensor" },
      { src: "work/img-052.jpg", alt: "Current sensor ACS712 30A" },
      { src: "work/img-054.jpg", alt: "BMP 280 sensor" },
      { src: "work/img-056.jpg", alt: "Breadboard and jumper wires" },
      { src: "work/img-058.jpg", alt: "Required components layout" },
    ],
  },
  {
    id: "vehicle",
    num: "05",
    title: "Autonomous Obstacle Avoidance Vehicle Guided by Ultrasonic Sensors",
    platform: "Arduino",
    overview:
      "Designed and built an autonomous vehicle prototype using the Arduino platform. Integrated multiple ultrasonic sensors to enable real-time obstacle detection and environmental awareness. Developed autonomous navigation for efficient path planning and collision avoidance, with control systems for safe movement in dynamic environments.",
    points: [
      "Designed the vehicle’s mechanical structure and component layout.",
      "Sourced the required components and materials.",
      "Assembled and integrated the mechanical and electronic systems.",
      "Supported the integration, testing, and validation of the obstacle avoidance functionality.",
    ],
    images: [
      { src: "work/img-060.jpg", alt: "Front view of the vehicle" },
      { src: "work/img-061.jpg", alt: "Left hand side view" },
      { src: "work/img-062.jpg", alt: "Right hand side view" },
      { src: "work/img-063.jpg", alt: "Top view of the vehicle" },
      { src: "work/img-064.jpg", alt: "Circuit diagram" },
    ],
  },
  {
    id: "scale",
    num: "06",
    title: "Making of a Digital Weighing Scale",
    platform: "Arduino UNO",
    overview:
      "Designed and developed a digital weighing scale using an Arduino UNO, load cell sensor, HX711 load cell amplifier module, and LCD display. The system measures applied weight through the load cell, processes the sensor data using the HX711 module, and displays the measured weight on the LCD screen.",
    points: [
      "Built the mechanical structure of the weighing scale.",
      "Sourced the required components and materials.",
      "Assembled and integrated the system components.",
      "Supported the integration, calibration, and testing of the weight measurement system.",
    ],
    images: [
      { src: "work/img-065.jpg", alt: "Digital weighing scale constructed with Arduino UNO, HX711, LCD and load sensor" },
      { src: "work/img-066.jpg", alt: "Fabrication process" },
      { src: "work/img-067.jpg", alt: "Assembly step" },
      { src: "work/img-068.jpg", alt: "Scale structure detail" },
      { src: "work/img-069.jpg", alt: "Sensor integration" },
      { src: "work/img-070.jpg", alt: "Circuit diagram" },
    ],
  },
];

const VISIBLE = 4;

function arrowSvg(dir) {
  const d = dir === "left" ? "M14 5 L7 12 L14 19" : "M10 5 L17 12 L10 19";
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="${d}"/></svg>`;
}

function renderGallery(images) {
  const n = images.length;
  const showArrows = n > VISIBLE;
  const start = 0;
  const slice = images.slice(start, start + VISIBLE);

  const figures = slice
    .map(
      (img) => `
    <figure>
      <img src="${img.src}" alt="${escapeHtml(img.alt)}" loading="lazy" />
      <figcaption>${escapeHtml(img.alt)}</figcaption>
    </figure>`
    )
    .join("");

  return `
    <div class="gallery" data-count="${n}" data-index="0">
      <button type="button" class="gallery-btn" data-dir="-1" aria-label="Previous photos" ${showArrows ? "" : "hidden"}>
        ${arrowSvg("left")}
      </button>
      <div class="gallery-track">${figures}</div>
      <button type="button" class="gallery-btn" data-dir="1" aria-label="Next photos" ${showArrows ? "" : "hidden"}>
        ${arrowSvg("right")}
      </button>
    </div>`;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function paintGallery(root, images, index) {
  const n = images.length;
  const track = root.querySelector(".gallery-track");
  if (!track || n === 0) return;
  let i = ((index % n) + n) % n;
  root.dataset.index = String(i);

  const items = [];
  for (let k = 0; k < Math.min(VISIBLE, n); k++) {
    const img = images[(i + k) % n];
    items.push(`
      <figure>
        <img src="${img.src}" alt="${escapeHtml(img.alt)}" loading="lazy" />
        <figcaption>${escapeHtml(img.alt)}</figcaption>
      </figure>`);
  }
  track.innerHTML = items.join("");
}

function bindGallery(root, images) {
  if (!images.length) return;
  const showArrows = images.length > VISIBLE;
  root.querySelectorAll(".gallery-btn").forEach((btn) => {
    if (!showArrows) {
      btn.hidden = true;
      return;
    }
    btn.addEventListener("click", () => {
      const dir = Number(btn.dataset.dir);
      const cur = Number(root.dataset.index || 0);
      paintGallery(root, images, cur + dir);
    });
  });

  root.addEventListener(
    "wheel",
    (event) => {
      if (images.length <= VISIBLE) return;
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (delta === 0) return;
      event.preventDefault();
      const cur = Number(root.dataset.index || 0);
      const step = delta > 0 ? 1 : -1;
      paintGallery(root, images, cur + step);
    },
    { passive: false }
  );
}

function renderProjects() {
  const root = document.getElementById("projects-root");
  if (!root) return;

  root.innerHTML = PROJECTS.map((p) => {
    const points =
      p.points && p.points.length
        ? `<p class="contrib-label">Contribution</p><ul class="points">${p.points
            .map((x) => `<li>${escapeHtml(x)}</li>`)
            .join("")}</ul>`
        : "";

    let stats = "";
    if (p.stats) {
      stats = `
        <div class="stats">
          <div class="stats-head">${escapeHtml(p.stats.note)}</div>
          <div class="stats-row" style="color:var(--navy)">
            <span>Property</span><span>Pb100</span><span>Cd100</span>
          </div>
          ${p.stats.rows
            .map(
              (r) =>
                `<div class="stats-row"><span>${escapeHtml(r.label)}</span><span>${escapeHtml(
                  r.lead
                )}</span><span>${escapeHtml(r.cadmium)}</span></div>`
            )
            .join("")}
        </div>`;
    }

    return `
      <article class="project" id="${p.id}">
        <p class="project-num">${p.num}</p>
        <div class="project-body">
          <div class="project-copy">
            <h3 class="project-title">${escapeHtml(p.title)}</h3>
            ${p.platform ? `<p class="platform">${escapeHtml(p.platform)}</p>` : ""}
            <p><span style="color:var(--navy)">Overview. </span>${escapeHtml(p.overview)}</p>
            ${points}
            ${stats}
          </div>
          <div class="project-media">${renderGallery(p.images)}</div>
        </div>
      </article>`;
  }).join("");

  root.querySelectorAll(".gallery").forEach((gal, idx) => {
    bindGallery(gal, PROJECTS[idx].images);
  });
}

function initDesignGallery() {
  document.querySelectorAll("[data-gallery]").forEach((node) => {
    let images = [];
    let captions = [];
    try {
      images = JSON.parse(node.dataset.images || "[]");
      captions = JSON.parse(node.dataset.captions || "[]");
    } catch (_) {
      images = [];
    }
    const items = images.map((src, i) => ({
      src,
      alt: captions[i] || "Design image",
    }));
    node.innerHTML = renderGallery(items);
    const gal = node.querySelector(".gallery");
    if (gal) bindGallery(gal, items);
  });
}

function openTab(id) {
  const tabs = document.querySelectorAll('.tabs [role="tab"]');
  const panels = document.querySelectorAll("[data-panel]");

  tabs.forEach((tab) => {
    const selected = tab.dataset.tab === id;
    tab.setAttribute("aria-selected", selected ? "true" : "false");
  });

  panels.forEach((panel) => {
    const match = panel.dataset.panel === id;
    panel.classList.toggle("hidden", !match);
    if (match) panel.removeAttribute("hidden");
    else panel.setAttribute("hidden", "");
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
  if (location.hash !== `#${id}`) {
    history.replaceState(null, "", `#${id}`);
  }
}

function initTabs() {
  document.querySelectorAll("[data-tab]").forEach((el) => {
    el.addEventListener("click", () => openTab(el.dataset.tab));
  });

  const hash = (location.hash || "#home").replace("#", "");
  const known = [...document.querySelectorAll("[data-panel]")].map((p) => p.dataset.panel);
  openTab(known.includes(hash) ? hash : "home");

  window.addEventListener("hashchange", () => {
    const h = location.hash.replace("#", "");
    if (known.includes(h)) openTab(h);
  });
}

function initBackTop() {
  const btn = document.getElementById("back-top");
  if (!btn) return;
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  initDesignGallery();
  initTabs();
  initBackTop();
});
