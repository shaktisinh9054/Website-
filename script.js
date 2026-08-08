// ---------------------------------------------------------------------
// CONFIG — replace with your own bot username (without the @)
// ---------------------------------------------------------------------
const UPI_ID = "shakti9993@axl";

// ---------------------------------------------------------------------
// DATA — keep this in sync with courses.json used by the Telegram bot
// ---------------------------------------------------------------------
const CATALOG = {
  "MadeEasy": {
    code: "ME",
    branches: {
      "ECE": ["GATE ECE 2026 Complete Course", "ECE Test Series 2026"],
      "CSE": ["GATE CSE 2026 Complete Course", "CSE Test Series 2026"],
      "Civil": ["GATE Civil 2026 Complete Course", "Civil Test Series 2026"],
      "Mechanical": ["GATE Mechanical 2026 Complete Course", "Mechanical Test Series 2026"],
      "EEE": ["GATE EEE 2026 Complete Course"]
    }
  },
  "GATE Academy (Go Classes)": {
    code: "GA",
    branches: {
      "ECE": ["GATE ECE Foundation + Advanced"],
      "CSE": ["GATE CSE Foundation + Advanced"],
      "Civil": ["GATE Civil Foundation + Advanced"],
      "Mechanical": ["GATE Mechanical Foundation + Advanced"]
    }
  },
  "PW (Physics Wallah)": {
    code: "PW",
    branches: {
      "CSE": ["GATE CSE Batch (PW)", "DSA + CS Core Batch"],
      "ECE": ["GATE ECE Batch (PW)"],
      "Civil": ["GATE Civil Batch (PW)"],
      "AI/DS": ["AI & Data Science Batch"]
    }
  },
  "GFG (GeeksforGeeks)": {
    code: "GFG",
    branches: {
      "CSE": ["GFG DSA Self Paced", "GFG Placement 100 (Complete Interview Prep)"],
      "AI/DS": ["GFG Machine Learning & Data Science"],
      "Other": ["GFG System Design Course"]
    }
  }
};

const PRICE = 499;

// ---------------------------------------------------------------------
// DOM refs
// ---------------------------------------------------------------------
const academyList = document.getElementById("academy-list");
const panelBackdrop = document.getElementById("panel-backdrop");
const panel = document.getElementById("panel");
const panelEyebrow = document.getElementById("panel-eyebrow");
const panelTitle = document.getElementById("panel-title");
const panelBody = document.getElementById("panel-body");
const panelClose = document.getElementById("panel-close");

const payBackdrop = document.getElementById("pay-backdrop");
const payTitle = document.getElementById("pay-title");
const payOrder = document.getElementById("pay-order");
const payUpiId = document.getElementById("pay-upi-id");
const payClose = document.getElementById("pay-close");

// ---------------------------------------------------------------------
// Render academy stubs
// ---------------------------------------------------------------------
function renderAcademies() {
  academyList.innerHTML = "";
  Object.entries(CATALOG).forEach(([name, info]) => {
    const branchCount = Object.keys(info.branches).length;
    const btn = document.createElement("button");
    btn.className = "stub";
    btn.innerHTML = `
      <span class="stub__code">FORM ${info.code}-01</span>
      <div class="stub__name">${name}</div>
      <div class="stub__meta">${branchCount} branches · ₹${PRICE} each</div>
    `;
    btn.addEventListener("click", () => openBranches(name));
    academyList.appendChild(btn);
  });
}

// ---------------------------------------------------------------------
// Panel: branches for an academy
// ---------------------------------------------------------------------
function openBranches(academyName) {
  const info = CATALOG[academyName];
  panelEyebrow.textContent = "SECTION B";
  panelTitle.textContent = academyName;
  panelBody.innerHTML = "";

  Object.entries(info.branches).forEach(([branch, courses]) => {
    const row = document.createElement("button");
    row.className = "branch-row";
    row.innerHTML = `
      <span class="branch-row__name">${branch}</span>
      <span class="branch-row__count">${courses.length} course${courses.length > 1 ? "s" : ""} →</span>
    `;
    row.addEventListener("click", () => openCourses(academyName, branch));
    panelBody.appendChild(row);
  });

  showPanel();
}

// ---------------------------------------------------------------------
// Panel: courses for a branch
// ---------------------------------------------------------------------
function openCourses(academyName, branch) {
  const info = CATALOG[academyName];
  panelEyebrow.textContent = "SECTION C";
  panelTitle.textContent = `${academyName} — ${branch}`;
  panelBody.innerHTML = "";

  const back = document.createElement("button");
  back.className = "back-link";
  back.textContent = "← Back to branches";
  back.addEventListener("click", () => openBranches(academyName));
  panelBody.appendChild(back);

  info.branches[branch].forEach((courseName, idx) => {
    const row = document.createElement("div");
    row.className = "course-row";
    row.innerHTML = `
      <div class="course-row__info">
        <span class="course-row__code">${info.code}-${branch.toUpperCase().replace(/[^A-Z]/g, "")}-${String(idx + 1).padStart(2, "0")}</span>
        <div class="course-row__name">${courseName}</div>
      </div>
      <button class="btn btn--small">Buy · ₹${PRICE}</button>
    `;
    row.querySelector("button").addEventListener("click", () =>
      openPay(academyName, branch, courseName, info.code)
    );
    panelBody.appendChild(row);
  });

  showPanel();
}

// ---------------------------------------------------------------------
// Payment modal
// ---------------------------------------------------------------------
function openPay(academyName, branch, courseName, code) {
  const orderCode = `${code}-${Date.now().toString().slice(-6)}`;
  payTitle.textContent = courseName;
  payOrder.textContent = `${academyName} · ${branch} · Order ${orderCode}`;
  payUpiId.textContent = UPI_ID;
  hidePanel();
  payBackdrop.hidden = false;
}

// ---------------------------------------------------------------------
// Show / hide helpers
// ---------------------------------------------------------------------
function showPanel() { panelBackdrop.hidden = false; }
function hidePanel() { panelBackdrop.hidden = true; }
function hidePay() { payBackdrop.hidden = true; }

panelClose.addEventListener("click", hidePanel);
payClose.addEventListener("click", hidePay);
panelBackdrop.addEventListener("click", (e) => { if (e.target === panelBackdrop) hidePanel(); });
payBackdrop.addEventListener("click", (e) => { if (e.target === payBackdrop) hidePay(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { hidePanel(); hidePay(); }
});

renderAcademies();
