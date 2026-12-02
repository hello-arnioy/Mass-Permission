"use strict";
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.page) {
    page = +b.dataset.page;
    render();
  } else if (b.dataset.cat) {
    const c = b.dataset.cat,
      g = GROUPS.find((g) => g.sec === c && !g.hidden);
    changeView(c, g.id);
  } else if (b.dataset.view) {
    changeView(cat, b.dataset.targetGroup || group, b.dataset.view);
  } else if (b.dataset.perm) {
    changeSingle(+b.dataset.id, b.dataset.perm);
  } else if (b.dataset.help) {
    columnHelp(b.dataset.help);
  } else if (b.dataset.rowReview) {
    review([+b.dataset.rowReview], true);
  } else if (b.dataset.repair) {
    repair(+b.dataset.repair);
  }
});

document.addEventListener("change", (e) => {
  if (e.target.dataset.flow)
    changeFlow(+e.target.dataset.id, e.target.dataset.flow, +e.target.value);
  if (e.target.dataset.select) {
    const id = +e.target.dataset.select;
    e.target.checked ? selected.add(id) : selected.delete(id);
    render();
  }
});

$("peopleSearch").oninput = () => {
  page = 1;
  render();
};

$("permissionSearch").oninput = renderMenu;

for (const id of ["peopleFilter", "sort", "perPage"])
  $(id).onchange = () => {
    page = 1;
    render();
  };

$("accessFilter").onchange = () => {
  currentAccessFilter = $("accessFilter").value;
  page = 1;
  render();
};

$("system").onchange = () => changeView(cat, $("system").value);

$("unusedToggle").onclick = () => {
  showUnused = !showUnused;
  if (!showUnused && GROUPS.find((g) => g.id === group).hidden) {
    const g = GROUPS.find((g) => g.sec === cat && !g.hidden);
    changeView(cat, g.id);
  } else renderMenu();
};

$("clearSelection").onclick = () => {
  selected.clear();
  render();
};

$("bulkEdit").onclick = bulk;

$("review").onclick = () => review();

$("discard").onclick = discard;

$("guide").onclick = guide;

$("closeModal").onclick = close;

$("modal").addEventListener("click", (e) => {
  if (e.target === $("modal")) {
    const r = $("modal").getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      close();
  }
});

$("clearFilters").onclick = () => {
  $("peopleSearch").value = "";
  $("peopleFilter").value = "all";
  currentAccessFilter = "all";
  page = 1;
  render();
};

$("mobileMenu").onclick = () => {
  $("sidebar").classList.toggle("open");
  $("mobileMenu").setAttribute("aria-expanded", $("sidebar").classList.contains("open"));
};

$("theme").onclick = () => document.body.classList.toggle("dark");

$("refresh").onclick = () => {
  render();
  toast("View refreshed. Pending edits are retained.");
};

$("reset").onclick = () =>
  openModal(
    "Restore the supplied data?",
    "This clears all preview edits and local saves.",
    "<p>All 24 people and their original permission assignments will be restored exactly.</p>",
    [
      { label: "Cancel", action: close },
      {
        label: "Restore original",
        primary: true,
        action: () => {
          PEOPLE.forEach((p) => {
            BASE[p.id] = new Set(ORIGINAL[p.id]);
            DRAFT[p.id] = new Set(ORIGINAL[p.id]);
            TOUCHED[p.id].clear();
          });
          savedAt = {};
          lastSaved = false;
          showUnused = false;
          $("peopleSearch").value = "";
          $("sort").value = "az";
          close();
          changeView("gds", "1A", "stage:search");
          persist();
          toast("Original data restored.");
        },
      },
    ],
  );

$("support").onclick = () =>
  openModal(
    "Contact support",
    "Need help with access?",
    "<p>For live account changes, contact your organisation’s administrator.</p>",
    [
      { label: "Close", action: close },
      { label: "View guide", primary: true, action: guide },
    ],
  );

$("notifications").onclick = () =>
  openModal(
    "Notifications",
    "No account connection in this preview.",
    "<p>Edits and saves stay in this browser.</p>",
    [{ label: "Done", primary: true, action: close }],
  );

$("profile").onclick = () =>
  openModal(
    "Account",
    "Interactive preview",
    "<p>The people and permission assignments are the exact sample data from your supplied HTML file.</p>",
    [{ label: "Close", primary: true, action: close }],
  );

$("currency").onclick = () =>
  openModal(
    "Display currency",
    "Permission settings are independent of currency.",
    '<label class="formrow"><span>Currency</span><select id="currencySelect" class="field"><option>BDT</option><option>USD</option><option>EUR</option><option>GBP</option></select></label>',
    [
      { label: "Cancel", action: close },
      {
        label: "Apply",
        primary: true,
        action: () => {
          $("currency").textContent = $("currencySelect").value;
          close();
        },
      },
    ],
  );

$("language").onclick = () =>
  openModal(
    "Language",
    "English is available in this preview.",
    "<p>All original permission descriptions are retained.</p>",
    [{ label: "Done", primary: true, action: close }],
  );

document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (innerWidth <= 900) $("sidebar").classList.add("open");
    $("permissionSearch").focus();
  }
});

window.addEventListener("beforeunload", (e) => {
  if (changedPeople().length) {
    e.preventDefault();
    e.returnValue = "";
  }
});

$("updated").textContent = "Original source data";

render();
