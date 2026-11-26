const DEFAULT_BENEFICIARIES = [
  {
    id: "BEN-201",
    name: "Zainab Abdullahi",
    program: "Youth Digital & Literacy",
    community: "Gwagwalada, FCT",
    contact: "0803 881 4410",
    enrolledDate: "2026-08-12",
    status: "Active",
    notes: "Completed foundational web skills & digital literacy module; enrolled in capstone track."
  },
  {
    id: "BEN-202",
    name: "Okene Women Co-op",
    program: "Food Security & Livelihoods",
    community: "Okene, Kogi State",
    contact: "0812 509 7732",
    enrolledDate: "2026-06-04",
    status: "Active",
    notes: "18-member cooperative receiving improved seed kits, storage bags, and agronomy coaching."
  },
  {
    id: "BEN-203",
    name: "Samaru Borehole Committee",
    program: "Clean Water & Health",
    community: "Samaru, Kaduna State",
    contact: "0706 219 8845",
    enrolledDate: "2026-03-19",
    status: "Completed",
    notes: "Solar-assisted water point commissioned with community maintenance training completed."
  }
];

const DEFAULT_DONATIONS = [
  {
    refId: "DON-501",
    donor: "Sahel Impact Grant Trust",
    type: "Grant",
    program: "Clean Water & Health",
    date: "2026-10-14",
    amount: 2500000
  },
  {
    refId: "DON-502",
    donor: "Arewa Tech & Civic Partners",
    type: "Corporate",
    program: "Youth Digital & Literacy",
    date: "2026-11-02",
    amount: 1200000
  },
  {
    refId: "DON-503",
    donor: "Abdullah Mubarak",
    type: "Individual",
    program: "Food Security & Livelihoods",
    date: "2026-11-19",
    amount: 150000
  }
];

const DEFAULT_PROJECTS = [
  {
    projId: "PRJ-01",
    title: "Community Digital & Literacy Hubs",
    location: "Abuja & Kogi",
    program: "Youth Digital & Literacy",
    targetBeneficiaries: 250,
    reachedBeneficiaries: 195,
    budgetAllocated: 2000000,
    budgetUtilized: 1480000,
    lastReportDate: "2026-11-18",
    milestoneNote: "Cohort 3 practical labs underway; 195 learners completed core digital and study skills."
  },
  {
    projId: "PRJ-02",
    title: "Rural Clean Water & Hygiene Access",
    location: "Kaduna & Kogi",
    program: "Clean Water & Health",
    targetBeneficiaries: 1200,
    reachedBeneficiaries: 1200,
    budgetAllocated: 3200000,
    budgetUtilized: 2950000,
    lastReportDate: "2026-11-10",
    milestoneNote: "All planned water points active; water quality checks and handwashing sessions completed."
  },
  {
    projId: "PRJ-03",
    title: "Smallholder Crop & Livelihood Support",
    location: "Kogi State",
    program: "Food Security & Livelihoods",
    targetBeneficiaries: 180,
    reachedBeneficiaries: 126,
    budgetAllocated: 1500000,
    budgetUtilized: 920000,
    lastReportDate: "2026-11-21",
    milestoneNote: "Input distribution completed for 7 cooperatives; post-harvest storage workshops scheduled."
  }
];

let beneficiaries = JSON.parse(localStorage.getItem("cb_beneficiaries") || "null") || structuredClone(DEFAULT_BENEFICIARIES);
let donations = JSON.parse(localStorage.getItem("cb_donations") || "null") || structuredClone(DEFAULT_DONATIONS);
let projects = JSON.parse(localStorage.getItem("cb_projects") || "null") || structuredClone(DEFAULT_PROJECTS);

function saveNgoState() {
  localStorage.setItem("cb_beneficiaries", JSON.stringify(beneficiaries));
  localStorage.setItem("cb_donations", JSON.stringify(donations));
  localStorage.setItem("cb_projects", JSON.stringify(projects));
}

function formatNaira(amount) {
  return "₦" + Number(amount || 0).toLocaleString("en-NG");
}

// View Navigation
const VIEW_META = {
  beneficiaries: {
    title: "Beneficiaries & Outreach",
    subtitle: "Track enrolled community beneficiaries, program tracks, and support status."
  },
  donations: {
    title: "Donations & Funding Ledger",
    subtitle: "Log grants, corporate sponsorships, and individual contributions transparently."
  },
  projects: {
    title: "Project Reporting & Impact",
    subtitle: "Monitor beneficiary reach, budget utilization, and field milestones."
  }
};

function switchView(viewName) {
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === viewName));
  document.querySelectorAll(".view-panel").forEach((p) => p.classList.toggle("hidden", p.id !== `view-${viewName}`));
  document.getElementById("viewTitle").textContent = VIEW_META[viewName].title;
  document.getElementById("viewSubtitle").textContent = VIEW_META[viewName].subtitle;
}

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

// KPI Strip
function updateNgoKpis() {
  const activeBen = beneficiaries.filter((b) => b.status === "Active").length;
  const totalFunds = donations.reduce((sum, d) => sum + Number(d.amount || 0), 0);
  const budgetUsed = projects.reduce((sum, p) => sum + Number(p.budgetUtilized || 0), 0);
  const totalTarget = projects.reduce((sum, p) => sum + Number(p.targetBeneficiaries || 0), 0);
  const totalReached = projects.reduce((sum, p) => sum + Number(p.reachedBeneficiaries || 0), 0);
  const reachPct = totalTarget > 0 ? Math.round((totalReached / totalTarget) * 100) : 0;

  document.getElementById("kpiBeneficiaries").textContent = beneficiaries.length;
  document.getElementById("kpiActiveBen").textContent = `${activeBen} active in programs`;
  document.getElementById("navBenCount").textContent = beneficiaries.length;

  document.getElementById("kpiFundsRaised").textContent = formatNaira(totalFunds);
  document.getElementById("kpiDonationCount").textContent = `${donations.length} recorded contributions`;
  document.getElementById("navDonCount").textContent = donations.length;

  document.getElementById("kpiProjects").textContent = projects.length;
  document.getElementById("kpiBudgetUsed").textContent = `${formatNaira(budgetUsed)} utilized`;
  document.getElementById("navProjCount").textContent = projects.length;

  document.getElementById("kpiReachRate").textContent = `${reachPct}%`;
}

// Render Beneficiaries
function renderBeneficiaries() {
  const progFilter = document.getElementById("benProgramFilter").value;
  const statusFilter = document.getElementById("benStatusFilter").value;
  const q = document.getElementById("benSearchInput").value.trim().toLowerCase();

  const filtered = beneficiaries.filter((b) => {
    const matchProg = progFilter === "all" || b.program === progFilter;
    const matchStatus = statusFilter === "all" || b.status === statusFilter;
    const matchQ =
      !q ||
      b.id.toLowerCase().includes(q) ||
      b.name.toLowerCase().includes(q) ||
      b.community.toLowerCase().includes(q) ||
      b.program.toLowerCase().includes(q);
    return matchProg && matchStatus && matchQ;
  });

  document.getElementById("beneficiariesTableBody").innerHTML = filtered
    .map(
      (b) => `
      <tr>
        <td><strong>${b.id}</strong></td>
        <td><strong>${b.name}</strong><br><small class="muted-text">${b.contact}</small></td>
        <td>${b.program}</td>
        <td>${b.community}</td>
        <td>${b.enrolledDate}</td>
        <td><span class="badge badge-${b.status}">${b.status}</span></td>
        <td><button type="button" class="btn btn-outline btn-sm" data-view-ben="${b.id}">View</button></td>
      </tr>
    `
    )
    .join("");
}

// Render Donations
function renderDonations() {
  const typeFilter = document.getElementById("donTypeFilter").value;
  const q = document.getElementById("donSearchInput").value.trim().toLowerCase();

  const filtered = donations.filter((d) => {
    const matchType = typeFilter === "all" || d.type === typeFilter;
    const matchQ =
      !q ||
      d.refId.toLowerCase().includes(q) ||
      d.donor.toLowerCase().includes(q) ||
      d.program.toLowerCase().includes(q);
    return matchType && matchQ;
  });

  document.getElementById("donationsTableBody").innerHTML = filtered
    .map(
      (d) => `
      <tr>
        <td><strong>${d.refId}</strong></td>
        <td><strong>${d.donor}</strong></td>
        <td><span class="badge badge-${d.type}">${d.type}</span></td>
        <td>${d.program}</td>
        <td>${d.date}</td>
        <td><strong>${formatNaira(d.amount)}</strong></td>
      </tr>
    `
    )
    .join("");
}

// Render Project Reports
function renderProjects() {
  const q = document.getElementById("projectSearchInput").value.trim().toLowerCase();

  const filtered = projects.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.program.toLowerCase().includes(q) ||
      p.milestoneNote.toLowerCase().includes(q)
  );

  document.getElementById("projectsList").innerHTML = filtered.length
    ? filtered
        .map((p) => {
          const reachPct = Math.min(100, Math.round((p.reachedBeneficiaries / (p.targetBeneficiaries || 1)) * 100));
          const budgetPct = Math.min(100, Math.round((p.budgetUtilized / (p.budgetAllocated || 1)) * 100));

          return `
            <article class="project-card">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <span class="badge badge-Active">${p.program}</span>
                <span class="muted-text">${p.projId} &bull; ${p.lastReportDate}</span>
              </div>
              <div>
                <h3 style="font-size:1.08rem">${p.title}</h3>
                <div class="muted-text">${p.location}</div>
              </div>

              <div>
                <div style="display:flex;justify-content:space-between;font-size:0.84rem">
                  <span>Beneficiary Reach</span>
                  <strong>${p.reachedBeneficiaries} / ${p.targetBeneficiaries} (${reachPct}%)</strong>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" style="width:${reachPct}%"></div>
                </div>
              </div>

              <div>
                <div style="display:flex;justify-content:space-between;font-size:0.84rem">
                  <span>Budget Utilized</span>
                  <strong>${formatNaira(p.budgetUtilized)} / ${formatNaira(p.budgetAllocated)} (${budgetPct}%)</strong>
                </div>
                <div class="progress-track">
                  <div class="progress-fill budget" style="width:${budgetPct}%"></div>
                </div>
              </div>

              <p class="muted-text">${p.milestoneNote}</p>
            </article>
          `;
        })
        .join("")
    : `<p class="muted-text">No project reports match your filter.</p>`;
}

// Modals
const ngoModal = document.getElementById("ngoModal");
function openNgoModal(title, html) {
  document.getElementById("ngoModalTitle").textContent = title;
  document.getElementById("ngoModalBody").innerHTML = html;
  ngoModal.classList.remove("hidden");
}

function closeNgoModal() {
  ngoModal.classList.add("hidden");
}

document.getElementById("closeNgoModalBtn").addEventListener("click", closeNgoModal);
ngoModal.addEventListener("click", (e) => {
  if (e.target === ngoModal) closeNgoModal();
});

// Add Beneficiary Modal
function openAddBenModal() {
  openNgoModal(
    "Register Beneficiary",
    `
      <form id="addBenForm" class="form-stack">
        <div class="field">
          <label>Beneficiary / Group Lead Name *</label>
          <input type="text" name="name" placeholder="e.g. Suleiman Ibrahim or Lokoja Youth Group" required />
        </div>
        <div class="form-row-2">
          <div class="field">
            <label>Program Track</label>
            <select name="program">
              <option value="Youth Digital & Literacy">Youth Digital &amp; Literacy</option>
              <option value="Clean Water & Health">Clean Water &amp; Health</option>
              <option value="Food Security & Livelihoods">Food Security &amp; Livelihoods</option>
            </select>
          </div>
          <div class="field">
            <label>Status</label>
            <select name="status">
              <option value="Active">Active</option>
              <option value="Graduated">Graduated</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>
        <div class="form-row-2">
          <div class="field">
            <label>Community / Location *</label>
            <input type="text" name="community" placeholder="e.g. Wuse, Abuja" required />
          </div>
          <div class="field">
            <label>Phone Contact *</label>
            <input type="tel" name="contact" placeholder="0803 000 0000" required />
          </div>
        </div>
        <div class="field">
          <label>Outreach Notes</label>
          <textarea name="notes" rows="2" placeholder="Support package or training track..."></textarea>
        </div>
        <button type="submit" class="btn btn-primary btn-block">Save Beneficiary</button>
      </form>
    `
  );

  document.getElementById("addBenForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    beneficiaries.unshift({
      id: "BEN-" + (201 + beneficiaries.length),
      name: fd.get("name").trim(),
      program: fd.get("program"),
      community: fd.get("community").trim(),
      contact: fd.get("contact").trim(),
      enrolledDate: new Date().toISOString().slice(0, 10),
      status: fd.get("status"),
      notes: (fd.get("notes") || "Enrolled in active outreach program.").trim()
    });
    saveNgoState();
    closeNgoModal();
    refreshNgo();
  });
}

// Log Donation Modal
function openLogDonationModal() {
  openNgoModal(
    "Log Donation",
    `
      <form id="logDonationForm" class="form-stack">
        <div class="field">
          <label>Donor Name / Organization *</label>
          <input type="text" name="donor" placeholder="e.g. Community Aid Partners" required />
        </div>
        <div class="form-row-2">
          <div class="field">
            <label>Fund Type</label>
            <select name="type">
              <option value="Grant">Grant</option>
              <option value="Corporate">Corporate</option>
              <option value="Individual">Individual</option>
            </select>
          </div>
          <div class="field">
            <label>Amount (₦) *</label>
            <input type="number" name="amount" min="500" step="500" value="100000" required />
          </div>
        </div>
        <div class="field">
          <label>Designated Program</label>
          <select name="program">
            <option value="Youth Digital & Literacy">Youth Digital &amp; Literacy</option>
            <option value="Clean Water & Health">Clean Water &amp; Health</option>
            <option value="Food Security & Livelihoods">Food Security &amp; Livelihoods</option>
          </select>
        </div>
        <button type="submit" class="btn btn-accent btn-block">Record Contribution</button>
      </form>
    `
  );

  document.getElementById("logDonationForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    donations.unshift({
      refId: "DON-" + Math.floor(600 + Math.random() * 399),
      donor: fd.get("donor").trim(),
      type: fd.get("type"),
      program: fd.get("program"),
      date: new Date().toISOString().slice(0, 10),
      amount: Number(fd.get("amount"))
    });
    saveNgoState();
    closeNgoModal();
    refreshNgo();
  });
}

// Post Project Progress Report Modal
function openPublishReportModal() {
  if (!projects.length) return;
  openNgoModal(
    "Post Project Progress Report",
    `
      <form id="publishReportForm" class="form-stack">
        <div class="field">
          <label>Select Project</label>
          <select name="projId">
            ${projects.map((p) => `<option value="${p.projId}">${p.projId} — ${p.title}</option>`).join("")}
          </select>
        </div>
        <div class="form-row-2">
          <div class="field">
            <label>Reached Beneficiaries *</label>
            <input type="number" name="reachedBeneficiaries" min="0" value="150" required />
          </div>
          <div class="field">
            <label>Budget Utilized (₦) *</label>
            <input type="number" name="budgetUtilized" min="0" step="1000" value="1000000" required />
          </div>
        </div>
        <div class="field">
          <label>Milestone / Field Update *</label>
          <textarea name="milestoneNote" rows="2" placeholder="Summary of recent field activities and outcomes..." required></textarea>
        </div>
        <button type="submit" class="btn btn-accent btn-block">Update Project Report</button>
      </form>
    `
  );

  document.getElementById("publishReportForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const proj = projects.find((p) => p.projId === fd.get("projId"));
    if (!proj) return;

    proj.reachedBeneficiaries = Number(fd.get("reachedBeneficiaries"));
    proj.budgetUtilized = Number(fd.get("budgetUtilized"));
    proj.milestoneNote = fd.get("milestoneNote").trim();
    proj.lastReportDate = new Date().toISOString().slice(0, 10);

    saveNgoState();
    closeNgoModal();
    refreshNgo();
  });
}

// Beneficiary Detail Modal
function openBeneficiaryDetailModal(benId) {
  const b = beneficiaries.find((item) => item.id === benId);
  if (!b) return;

  openNgoModal(
    `${b.name} (${b.id})`,
    `
      <div class="form-stack">
        <p><strong>Program:</strong> ${b.program}</p>
        <p><strong>Community:</strong> ${b.community} &bull; <strong>Enrolled:</strong> ${b.enrolledDate}</p>
        <p><strong>Contact:</strong> ${b.contact}</p>
        <p><strong>Status:</strong> <span class="badge badge-${b.status}">${b.status}</span></p>
        <p class="muted-text">${b.notes}</p>
      </div>
    `
  );
}

// Event Listeners
document.getElementById("openAddBenBtn").addEventListener("click", openAddBenModal);
document.getElementById("openLogDonationBtn").addEventListener("click", openLogDonationModal);
document.getElementById("quickLogDonationBtn").addEventListener("click", openLogDonationModal);
document.getElementById("openPublishReportBtn").addEventListener("click", openPublishReportModal);

document.addEventListener("click", (e) => {
  const viewBtn = e.target.closest("[data-view-ben]");
  if (viewBtn) {
    openBeneficiaryDetailModal(viewBtn.dataset.viewBen);
  }
});

["benProgramFilter", "benStatusFilter", "benSearchInput"].forEach((id) => {
  document.getElementById(id).addEventListener("input", renderBeneficiaries);
  document.getElementById(id).addEventListener("change", renderBeneficiaries);
});

["donTypeFilter", "donSearchInput"].forEach((id) => {
  document.getElementById(id).addEventListener("input", renderDonations);
  document.getElementById(id).addEventListener("change", renderDonations);
});

document.getElementById("projectSearchInput").addEventListener("input", renderProjects);

document.getElementById("resetNgoDemoBtn").addEventListener("click", () => {
  beneficiaries = structuredClone(DEFAULT_BENEFICIARIES);
  donations = structuredClone(DEFAULT_DONATIONS);
  projects = structuredClone(DEFAULT_PROJECTS);
  saveNgoState();
  refreshNgo();
});

function refreshNgo() {
  updateNgoKpis();
  renderBeneficiaries();
  renderDonations();
  renderProjects();
}

refreshNgo();