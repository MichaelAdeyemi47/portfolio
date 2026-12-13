// script.js - JavaScript for my portfolio


// ---------- Projects ----------
// all my projects are stored here, the cards on the page are built from this array
// so to add a new project I just add another object
const projects = [
  {
    title: "Disaster Recovery for Small Businesses",
    year: "Year 4",
    category: "cloud",
    icon: "bi-cloud-arrow-up",
    status: "In progress",
    tags: ["AWS", "Disaster recovery", "Research"],
    summary: "Final year project researching how a small business with a limited budget can back up and recover its systems in the cloud.",
    details: [
      "Researching how small organisations handle outages today, and where current solutions fall short.",
      "Building a realistic scenario in AWS and testing how quickly it can be recovered.",
      "Comparing approaches on recovery time, data loss and cost."
    ]
  },
  {
    title: "Virtualised Storage: TrueNAS vs OpenFiler",
    year: "Year 4",
    category: "cloud",
    icon: "bi-hdd-network",
    status: "Completed",
    tags: ["QEMU", "NAS", "ARM64", "Storage"],
    summary: "Hands-on comparison of two network storage systems for a shared developer storage setup.",
    details: [
      "Installed and tested both systems in a virtualised environment using QEMU emulation on an ARM64 laptop.",
      "Compared setup, management, features and fit for a small business.",
      "Wrote an assessment report with a recommendation for the business."
    ]
  },
  {
    title: "VirtualBox Penetration-Testing Lab",
    year: "Year 4",
    category: "cloud",
    icon: "bi-shield-lock",
    status: "Completed",
    tags: ["VirtualBox", "Kali Linux", "Ubuntu Server", "Networking"],
    summary: "Evaluated Oracle VirtualBox for an isolated attacker / middleman / target lab on an ARM64 host.",
    details: [
      "Tested every VirtualBox networking mode and built an isolated three-machine lab.",
      "Worked around ARM64 limits by using ARM builds of Kali Linux and Ubuntu Server.",
      "Evaluated administration, backup, security and automation features."
    ]
  },
  {
    title: "Video Game Sales Dashboard",
    year: "Year 4",
    category: "data",
    icon: "bi-bar-chart-line",
    status: "Completed",
    tags: ["Tableau", "Data cleaning", "Dashboards"],
    summary: "Interactive Tableau dashboard asking whether better critic scores lead to higher video game sales.",
    details: [
      "Cleaned a dataset of 16,719 games down to 7,983 with complete critic scores.",
      "Built five linked charts with filters and highlight actions across genre, region and score.",
      "Found that sales rise with critic score, but the relationship is weak and depends a lot on genre."
    ]
  },
  {
    title: "Applegreen IT Challenge",
    year: "Year 3",
    category: "cloud",
    icon: "bi-display",
    status: "Group project",
    tags: ["Monitoring", "Pitch", "Teamwork"],
    summary: "Team pitch for an AI-powered proactive monitoring solution for Applegreen's retail sites.",
    details: [
      "Worked in a team of four on Applegreen's move from reactive to proactive IT support.",
      "Proposed centralised monitoring to catch problems before they cause downtime at over 120 sites.",
      "Presented the business case and solution as a pitch."
    ]
  },
  {
    title: "Tempo: Music E-Commerce Website",
    year: "Year 2",
    category: "web",
    icon: "bi-music-note-beamed",
    status: "Group project",
    tags: ["Django", "JavaScript", "SQL", "HTML/CSS"],
    summary: "Group-built online music store with a working cart, search and pagination.",
    details: [
      "Built the shopping cart, including adding and removing items with sessions.",
      "Added search and pagination for the product pages.",
      "Helped with testing and deployment, using version control and agile practices."
    ]
  },
  {
    title: "PetalPod: Full-Stack Django Shop",
    year: "Year 1",
    category: "web",
    icon: "bi-flower1",
    status: "Solo · Deployed",
    tags: ["Django", "Bootstrap 5", "CSS", "PythonAnywhere"],
    summary: "My first full-stack website, built solo and deployed live.",
    details: [
      "Designed the whole site with Bootstrap 5 and custom CSS.",
      "Built sign up, login and logout, plus search, pagination and image display.",
      "Full shopping cart and checkout, order management, and deployment on PythonAnywhere."
    ]
  },
  {
    title: "Review a Phone (Roblox game)",
    year: "Personal",
    category: "games",
    icon: "bi-phone",
    status: "In development",
    tags: ["Roblox Studio", "Luau", "Game design"],
    summary: "A tech-reviewer simulator game where players review phones, built with friends in Roblox Studio.",
    details: [
      "Built with friends using Roblox Studio Team Create.",
      "Currently adding a five-floor apartment tower with a customisation system."
    ]
  }
];

// what the user has picked (starts as "all" with no search)
let currentFilter = "all";
let currentSearch = "";

const projectGrid = document.getElementById("projectGrid");
const noResults = document.getElementById("noResults");

// returns the HTML for one project card using a template string
// data-index stores which project it is so the modal can find it later
function createProjectCard(project, index) {
  const tags = project.tags.map(tag => `<span class="tag">${tag}</span>`).join(" ");

  return `
    <div class="col-md-6 col-lg-4">
      <div class="card project-card h-100" tabindex="0" role="button"
           data-index="${index}" aria-label="Open details for ${project.title}">
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between align-items-start mb-3">
            <div class="project-icon"><i class="bi ${project.icon}"></i></div>
            <span class="badge text-bg-light">${project.year}</span>
          </div>
          <h3 class="h5 card-title">${project.title}</h3>
          <p class="card-text text-body-secondary small flex-grow-1">${project.summary}</p>
          <div class="d-flex flex-wrap gap-1 mt-2">${tags}</div>
        </div>
        <div class="card-footer bg-transparent border-0 pt-0 pb-3 px-3 small text-main fw-semibold">
          More details <i class="bi bi-arrow-right"></i>
        </div>
      </div>
    </div>`;
}

// draws the cards that match the chosen category and search text
function renderProjects() {
  const search = currentSearch.toLowerCase();

  // map() first so each project keeps its original index,
  // then filter() keeps only the ones that match
  const matches = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => {
      const matchesFilter = currentFilter === "all" || project.category === currentFilter;
      // search looks through the title, summary and tags
      const searchableText = (project.title + " " + project.summary + " " + project.tags.join(" ")).toLowerCase();
      const matchesSearch = searchableText.includes(search);
      return matchesFilter && matchesSearch;
    });

  projectGrid.innerHTML = matches.map(m => createProjectCard(m.project, m.index)).join("");

  // show the "no projects match" message if nothing was found
  noResults.classList.toggle("d-none", matches.length > 0);
}

// filter buttons - move the active style to the clicked button and redraw
document.querySelectorAll("#filterButtons button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("#filterButtons button").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    currentFilter = button.dataset.filter;   // comes from data-filter="..." in the HTML
    renderProjects();
  });
});

// search box - redraws every time a letter is typed
document.getElementById("projectSearch").addEventListener("input", event => {
  currentSearch = event.target.value.trim();
  renderProjects();
});

// one Bootstrap modal is reused for every project, I just change what's inside it
const projectModal = new bootstrap.Modal(document.getElementById("projectModal"));

function openProject(index) {
  const project = projects[index];
  const bullets = project.details.map(d => `<li>${d}</li>`).join("");
  const tags = project.tags.map(tag => `<span class="tag">${tag}</span>`).join(" ");

  document.getElementById("projectModalTitle").textContent = project.title;
  document.getElementById("projectModalBody").innerHTML = `
    <div class="d-flex flex-wrap gap-2 mb-3">
      <span class="badge text-bg-main">${project.year}</span>
      <span class="badge text-bg-secondary">${project.status}</span>
    </div>
    <p>${project.summary}</p>
    <h3 class="h6">What I did</h3>
    <ul>${bullets}</ul>
    <div class="d-flex flex-wrap gap-1">${tags}</div>`;

  projectModal.show();
}

// the listener is on the grid, not each card (event delegation)
// because the cards get deleted and recreated every time the filter changes
projectGrid.addEventListener("click", event => {
  const card = event.target.closest(".project-card");
  if (card) openProject(card.dataset.index);
});

// so keyboard users can open a card with Enter or Space
projectGrid.addEventListener("keydown", event => {
  const card = event.target.closest(".project-card");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openProject(card.dataset.index);
  }
});

// draw all the projects when the page first loads
renderProjects();


// ---------- Contact form ----------
// GitHub Pages can't send emails (no server), so the form opens the
// visitor's own email app with everything filled in instead
const form = document.getElementById("contactForm");
const messageBox = document.getElementById("message");
const charCount = document.getElementById("charCount");

// live character counter under the message box
messageBox.addEventListener("input", () => {
  charCount.textContent = messageBox.value.length;
});

// check each field when the user clicks out of it so errors show early
// checkValidity() uses the rules in the HTML (required, minlength, type="email")
// is-valid / is-invalid are Bootstrap classes that show the green/red styles
form.querySelectorAll("input, textarea").forEach(field => {
  field.addEventListener("blur", () => {
    field.classList.toggle("is-invalid", !field.checkValidity());
    field.classList.toggle("is-valid", field.checkValidity());
  });
});

form.addEventListener("submit", event => {
  event.preventDefault();   // stop the page reloading

  // check every field again in case they skipped some
  let allValid = true;
  form.querySelectorAll("input, textarea").forEach(field => {
    const ok = field.checkValidity();
    field.classList.toggle("is-invalid", !ok);
    field.classList.toggle("is-valid", ok);
    if (!ok) allValid = false;
  });

  if (!allValid) {
    form.querySelector(".is-invalid").focus();   // jump to the first problem
    return;
  }

  // build the email - encodeURIComponent makes spaces and symbols safe for a link
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const reason = document.getElementById("reason").value;
  const subject = `${reason} - from ${name}`;
  const body = `${messageBox.value.trim()}\n\nFrom: ${name} (${email})`;

  window.location.href = "mailto:AdeyemiBusiness@gmail.com"
    + "?subject=" + encodeURIComponent(subject)
    + "&body=" + encodeURIComponent(body);

  // show the Bootstrap toast in the corner, then clear the form
  document.getElementById("toastBody").textContent =
    `Thanks ${name}! Your email app should open with your message filled in.`;
  bootstrap.Toast.getOrCreateInstance(document.getElementById("formToast")).show();

  form.reset();
  charCount.textContent = "0";
  form.querySelectorAll(".is-valid").forEach(f => f.classList.remove("is-valid"));
});


// ---------- Typing effect ----------
// types each phrase one letter at a time, pauses, deletes it, then does the next one
const phrases = ["Cloud Computing Student", "Aspiring Cloud Engineer", "Full-Stack Web Developer", "Team Player"];
const typedText = document.getElementById("typed");
let phraseIndex = 0;                     // which phrase we're on
let letterIndex = phrases[0].length;     // how many letters are showing (starts full)
let deleting = true;                     // typing or deleting right now

function typeLoop() {
  const phrase = phrases[phraseIndex];

  // add or remove one letter
  if (deleting) {
    letterIndex--;
  } else {
    letterIndex++;
  }
  typedText.textContent = phrase.substring(0, letterIndex);

  let delay = deleting ? 45 : 90;   // deleting is faster than typing

  if (!deleting && letterIndex === phrase.length) {
    delay = 1800;            // finished typing, pause on the full phrase
    deleting = true;
  } else if (deleting && letterIndex === 0) {
    deleting = false;        // finished deleting, go to the next phrase
    phraseIndex = (phraseIndex + 1) % phrases.length;   // % loops back to the first one
    delay = 400;
  }

  setTimeout(typeLoop, delay);   // the function calls itself again after the delay
}

// skip the animation if the user has reduced motion turned on in their settings
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setTimeout(typeLoop, 2000);
}


// ---------- Dark / light mode ----------
// Bootstrap 5.3 switches all its colours when <html> has data-bs-theme="dark"
// the choice is saved in localStorage so it's remembered next time
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

function setTheme(theme) {
  document.documentElement.setAttribute("data-bs-theme", theme);
  themeIcon.className = theme === "dark" ? "bi bi-sun" : "bi bi-moon-stars";   // swap the icon
  try { localStorage.setItem("theme", theme); } catch (e) { }   // try/catch in case storage is blocked
}

// on page load use the saved theme, if there isn't one use the device setting
let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (e) { }
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(savedTheme || (prefersDark ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-bs-theme");
  setTheme(current === "dark" ? "light" : "dark");
});


// ---------- Copy email to clipboard ----------
// button in the contact modal, uses the Clipboard API
const copyButton = document.getElementById("copyEmail");

copyButton.addEventListener("click", async () => {
  const email = document.getElementById("emailText").textContent;
  try {
    await navigator.clipboard.writeText(email);
    copyButton.innerHTML = '<i class="bi bi-check2"></i> Copied';
  } catch (e) {
    copyButton.innerHTML = '<i class="bi bi-x"></i> Copy failed';
  }
  // change the button text back after 2 seconds
  setTimeout(() => { copyButton.innerHTML = '<i class="bi bi-clipboard"></i> Copy'; }, 2000);
});


// ---------- Back to top button + mobile menu ----------
const backToTop = document.getElementById("backToTop");

// only show the back to top button once you've scrolled down 600px
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 600);
});

// on mobile the navbar menu stays open after tapping a link, so close it
document.querySelectorAll("#navLinks .nav-link").forEach(link => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("navLinks");
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});


// ---------- Bootstrap set-up + footer year ----------
// Bootstrap tooltips don't work unless you switch them on with JS
document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => new bootstrap.Tooltip(el));

// footer year updates itself every year
document.getElementById("year").textContent = new Date().getFullYear();
