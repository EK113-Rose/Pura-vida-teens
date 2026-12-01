/* PuraVidaTeens — the code that makes the pages work.
   ✏️ To change a service, price or bio, edit the lists at the top of this file. */

// ─── 1. WEB3FORMS ACCESS KEY ──────────────────────────────────────────
// This connects the booking form to our team email.
// Until we paste our real key here, the form runs in "test mode"
// (it shows the thank-you message but does NOT send an email).
const WEB3FORMS_ACCESS_KEY = "PASTE-YOUR-WEB3FORMS-ACCESS-KEY-HERE";

// ─── 2. OUR SERVICES ──────────────────────────────────────────────────
const SERVICES = [
  { id: "babysitting",   name: "Babysitting",   price: "From $10", color: "blue",
    about: "Fun, careful help with your kids while you're busy or out.",
    icon: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" },
  { id: "house-sitting", name: "House sitting", price: "Custom",   color: "mint",
    about: "We check on your house, water plants and bring in the mail while you're away.",
    icon: "M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6" },
  { id: "cleaning",      name: "Cleaning",      price: "From $10", color: "blue", size: 28, stroke: 1.6,
    about: "Tidying and cleaning, done properly. Nothing hidden in drawers!",
    icon: "M6 3h8l3 1.5-3 1.5H6zM8 6v3h4V6M12.5 6.5l2.5 4M6 9h8l1.5 3v8a1 1 0 0 1-1 1H5.5a1 1 0 0 1-1-1v-8zM7.5 15h5" },
  { id: "pet-sitting",   name: "Pet sitting",   price: "From $10", color: "mint", size: 32, stroke: 1.3,
    about: "Feeding, walking and cuddling your pets.",
    icon: "M8 13c-2 2-3 4-1 6 1 1 3 0 5 0s4 1 5 0c2-2 1-4-1-6-2-2-6-2-8 0zM6 9a1.5 2 0 1 0 0.1 0M10 6a1.5 2 0 1 0 0.1 0M14 6a1.5 2 0 1 0 0.1 0M18 9a1.5 2 0 1 0 0.1 0" },
  { id: "cooking",       name: "Cooking",       price: "From $10", color: "blue", size: 28, stroke: 1.6,
    about: "Help in the kitchen: food prep, simple meals and baking.",
    icon: "M7 15v-2.2a3.6 3.6 0 0 1 .9-7.1 4.4 4.4 0 0 1 8.2 0 3.6 3.6 0 0 1 .9 7.1V15zM7 15h10v3.5a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1zM10 15v-3M14 15v-3" },
  { id: "tutoring",      name: "Tutoring",      price: "From $10", color: "mint",
    about: "Homework help, reading and practice in the subjects you need.",
    icon: "M2 6c3-1.5 6-1.5 10 1v13c-4-2.5-7-2.5-10-1zM22 6c-3-1.5-6-1.5-10 1v13c4-2.5 7-2.5 10-1z" }
];

// ─── 3. OUR TEAM (first names only!) ──────────────────────────────────
const TEAM = [
  { name: "Frosya", bio: "[BIO: a sentence or two about Frosya and the jobs she loves most.]" },
  { name: "Ellie",  bio: "[BIO: a sentence or two about Ellie and the jobs she loves most.]" }
];

// ─── Helpers (you don't need to change anything below) ────────────────
function icon(path, color, size, stroke) {
  return '<svg width="' + (size || 22) + '" height="' + (size || 22) + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="' +
    color + '" stroke-width="' + (stroke || 2) + '" stroke-linecap="round" stroke-linejoin="round"><path d="' + path + '"></path></svg>';
}
function iconColor(s) { return s.color === "blue" ? "#34588A" : "#3F8A63"; }
function bookLink(s) { return "book.html?service=" + encodeURIComponent(s.id); }
function escapeHTML(t) { const d = document.createElement("div"); d.textContent = t; return d.innerHTML; }

// Home: service buttons + search
function showTiles(list) {
  const box = document.getElementById("tiles");
  if (!box) return;
  if (list.length === 0) {
    box.innerHTML = '<p class="empty glass">No services match. Try "pet", "clean" or "tutor".</p>';
    return;
  }
  box.innerHTML = list.map(function (s) {
    return '<a class="tile ' + s.color + '" href="' + bookLink(s) + '">' +
      '<span class="tile-icon">' + icon(s.icon, iconColor(s), s.size, s.stroke) + '</span>' +
      '<span class="tile-name">' + s.name + '</span></a>';
  }).join("");
}
function setUpSearch() {
  const input = document.getElementById("search");
  if (!input) return;
  input.addEventListener("input", function () {
    const q = input.value.trim().toLowerCase();
    showTiles(SERVICES.filter(function (s) { return s.name.toLowerCase().indexOf(q) > -1; }));
  });
  input.form.addEventListener("submit", function (e) {
    e.preventDefault();
    const q = input.value.trim().toLowerCase();
    const match = SERVICES.find(function (s) { return s.name.toLowerCase().indexOf(q) > -1; });
    if (q && match) window.location.href = bookLink(match);
  });
}

// Services page
function showServiceCards() {
  const box = document.getElementById("service-cards");
  if (!box) return;
  box.innerHTML = SERVICES.map(function (s) {
    return '<article class="card"><div class="card-top">' +
      '<span class="tile-icon" style="background:' + (s.color === "blue" ? "#D3E6FF" : "#EBFFF3") + '">' + icon(s.icon, iconColor(s), s.size, s.stroke) + '</span>' +
      '<h2 class="card-title">' + s.name + '</h2></div>' +
      '<p>' + s.about + '</p>' +
      '<div class="card-bottom"><span class="price">' + s.price + '</span>' +
      '<a class="btn" href="' + bookLink(s) + '">Book ' + s.name.toLowerCase() + '</a></div></article>';
  }).join("");
}

// Our team page
function showTeam() {
  const box = document.getElementById("team-cards");
  if (!box) return;
  const chips = SERVICES.map(function (s) { return '<span class="chip">' + s.name + '</span>'; }).join("");
  box.innerHTML = TEAM.map(function (p) {
    return '<article class="card"><div class="card-top">' +
      '<span class="avatar" aria-hidden="true">' + escapeHTML(p.name.charAt(0)) + '</span>' +
      '<h2 class="person-name">' + escapeHTML(p.name) + '</h2></div>' +
      '<p>' + escapeHTML(p.bio) + '</p><div class="chips">' + chips + '</div></article>';
  }).join("");
}

// Book page
function setUpBooking() {
  const form = document.getElementById("booking-form");
  if (!form) return;
  const select = document.getElementById("service");
  SERVICES.forEach(function (s) {
    const opt = document.createElement("option");
    opt.value = s.name;
    opt.textContent = s.name + " (" + s.price + ")";
    select.appendChild(opt);
  });
  // Pick the service from the link, e.g. book.html?service=pet-sitting
  const wanted = new URLSearchParams(window.location.search).get("service");
  const found = SERVICES.find(function (s) { return s.id === wanted; });
  if (found) select.value = found.name;

  // No booking dates in the past
  const date = document.getElementById("date");
  const today = new Date();
  date.min = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");

  const errorBox = document.getElementById("form-error");
  const button = document.getElementById("send");

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    errorBox.classList.add("hidden");
    if (!form.checkValidity()) { form.reportValidity(); return; }

    const data = Object.fromEntries(new FormData(form));
    if (data.botcheck) return; // spam robot filled the hidden box

    const testMode = WEB3FORMS_ACCESS_KEY.indexOf("PASTE") === 0;
    button.disabled = true;
    button.textContent = "Sending…";

    try {
      if (!testMode) {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: "New booking: " + data.service,
            from_name: "PuraVidaTeens website",
            service: data.service,
            date: data.date,
            time: data.time,
            name: data.name,
            email: data.email,
            message: data.message,
            botcheck: ""
          })
        });
        const result = await res.json();
        if (!result.success) throw new Error(result.message || "Not sent");
      }
      form.classList.add("hidden");
      document.getElementById("test-note").classList.toggle("hidden", !testMode);
      document.getElementById("success").classList.remove("hidden");
      window.scrollTo(0, 0);
    } catch (err) {
      errorBox.textContent = "Sorry, your booking didn't send. Please check your internet and try again.";
      errorBox.classList.remove("hidden");
    } finally {
      button.disabled = false;
      button.textContent = "Send booking";
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  showTiles(SERVICES);
  setUpSearch();
  showServiceCards();
  showTeam();
  setUpBooking();
});
