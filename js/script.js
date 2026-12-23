// script.js - JavaScript for my portfolio


// projects - cards are built from this array and filtered by the buttons and search box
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
    year: "Year 2",
    category: "web",
    icon: "bi-flower1",
    status: "Solo",
    code: "https://github.com/MichaelAdeyemi47/petalpod",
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

let currentFilter = "all";
let currentSearch = "";

const projectGrid = document.getElementById("projectGrid");
const noResults = document.getElementById("noResults");

function createProjectCard(project, index) {
  let tags = "";
  for (let i = 0; i < project.tags.length; i++) {
    tags += `<span class="tag">${project.tags[i]}</span> `;
  }

  return `
    <div class="col-md-6 col-lg-4">
      <div class="card project-card h-100" tabindex="0" data-index="${index}">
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

function renderProjects() {
  const search = currentSearch.toLowerCase();
  let html = "";
  let count = 0;

  for (let i = 0; i < projects.length; i++) {
    const project = projects[i];

    let rightCategory = false;
    if (currentFilter === "all" || project.category === currentFilter) {
      rightCategory = true;
    }

    const text = (project.title + " " + project.summary + " " + project.tags.join(" ")).toLowerCase();
    const matchesSearch = text.includes(search);

    if (rightCategory && matchesSearch) {
      html += createProjectCard(project, i);
      count++;
    }
  }

  projectGrid.innerHTML = html;

  if (count === 0) {
    noResults.classList.remove("d-none");
  } else {
    noResults.classList.add("d-none");
  }

  addCardClicks();
}

function addCardClicks() {
  const cards = document.querySelectorAll(".project-card");

  cards.forEach(card => {
    card.addEventListener("click", () => {
      openProject(card.dataset.index);
    });

    card.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        openProject(card.dataset.index);
      }
    });
  });
}

const filterButtons = document.querySelectorAll("#filterButtons button");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    renderProjects();
  });
});

document.getElementById("projectSearch").addEventListener("input", event => {
  currentSearch = event.target.value.trim();
  renderProjects();
});

const projectModal = new bootstrap.Modal(document.getElementById("projectModal"));

function openProject(index) {
  const project = projects[index];

  let bullets = "";
  for (let i = 0; i < project.details.length; i++) {
    bullets += `<li>${project.details[i]}</li>`;
  }

  let tags = "";
  for (let i = 0; i < project.tags.length; i++) {
    tags += `<span class="tag">${project.tags[i]}</span> `;
  }

  let codeLink = "";
  if (project.code) {
    codeLink = `<a class="btn btn-main btn-sm mt-3" href="${project.code}" target="_blank" rel="noopener"><i class="bi bi-github me-1"></i>View code</a>`;
  }

  document.getElementById("projectModalTitle").textContent = project.title;
  document.getElementById("projectModalBody").innerHTML = `
    <div class="d-flex flex-wrap gap-2 mb-3">
      <span class="badge text-bg-main">${project.year}</span>
      <span class="badge text-bg-secondary">${project.status}</span>
    </div>
    <p>${project.summary}</p>
    <h3 class="h6">What I did</h3>
    <ul>${bullets}</ul>
    <div class="d-flex flex-wrap gap-1">${tags}</div>
    ${codeLink}`;

  projectModal.show();
}

renderProjects();


// contact form - checks the fields then opens the email app (GitHub Pages has no server)
const form = document.getElementById("contactForm");
const messageBox = document.getElementById("message");
const charCount = document.getElementById("charCount");

messageBox.addEventListener("input", () => {
  charCount.textContent = messageBox.value.length;
});

function checkField(field) {
  if (field.checkValidity()) {
    field.classList.remove("is-invalid");
    field.classList.add("is-valid");
    return true;
  } else {
    field.classList.remove("is-valid");
    field.classList.add("is-invalid");
    return false;
  }
}

const fields = form.querySelectorAll("input, textarea");

fields.forEach(field => {
  field.addEventListener("blur", () => {
    checkField(field);
  });
});

form.addEventListener("submit", event => {
  event.preventDefault();

  let allValid = true;
  fields.forEach(field => {
    if (!checkField(field)) {
      allValid = false;
    }
  });

  if (!allValid) {
    return;
  }

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const reason = document.getElementById("reason").value;
  const subject = reason + " - from " + name;
  const body = messageBox.value.trim() + "\n\nFrom: " + name + " (" + email + ")";

  window.location.href = "mailto:AdeyemiBusiness@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

  document.getElementById("toastBody").textContent = "Thanks " + name + "! Your email app should open with your message filled in.";
  const toast = new bootstrap.Toast(document.getElementById("formToast"));
  toast.show();

  form.reset();
  charCount.textContent = "0";
  fields.forEach(field => field.classList.remove("is-valid"));
});


// typing effect
const phrases = ["Cloud Computing Student", "Aspiring Cloud Engineer", "Full-Stack Web Developer", "Team Player"];
const typedText = document.getElementById("typed");
let phraseIndex = 0;
let letterIndex = phrases[0].length;
let deleting = true;

function typeLoop() {
  const phrase = phrases[phraseIndex];

  if (deleting) {
    letterIndex--;
  } else {
    letterIndex++;
  }
  typedText.textContent = phrase.substring(0, letterIndex);

  let delay = 90;
  if (deleting) {
    delay = 45;
  }

  if (!deleting && letterIndex === phrase.length) {
    delay = 1800;
    deleting = true;
  } else if (deleting && letterIndex === 0) {
    deleting = false;
    phraseIndex++;
    if (phraseIndex === phrases.length) {
      phraseIndex = 0;
    }
    delay = 400;
  }

  setTimeout(typeLoop, delay);
}

setTimeout(typeLoop, 2000);


// dark / light mode, saved in localStorage
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

function setTheme(theme) {
  document.documentElement.setAttribute("data-bs-theme", theme);
  localStorage.setItem("theme", theme);

  if (theme === "dark") {
    themeIcon.className = "bi bi-sun";
  } else {
    themeIcon.className = "bi bi-moon-stars";
  }
}

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  setTheme(savedTheme);
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  setTheme("dark");
} else {
  setTheme("light");
}

themeToggle.addEventListener("click", () => {
  if (document.documentElement.getAttribute("data-bs-theme") === "dark") {
    setTheme("light");
  } else {
    setTheme("dark");
  }
});


// copy email to clipboard
const copyButton = document.getElementById("copyEmail");

copyButton.addEventListener("click", () => {
  const email = document.getElementById("emailText").textContent;
  navigator.clipboard.writeText(email);
  copyButton.innerHTML = '<i class="bi bi-check2"></i> Copied';

  setTimeout(() => {
    copyButton.innerHTML = '<i class="bi bi-clipboard"></i> Copy';
  }, 2000);
});


// back to top button + mobile menu
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 600) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

const navLinks = document.querySelectorAll("#navLinks .nav-link");
const menu = document.getElementById("navLinks");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getInstance(menu).hide();
    }
  });
});


// bootstrap set-up + footer year
const tooltips = document.querySelectorAll('[data-bs-toggle="tooltip"]');
tooltips.forEach(el => new bootstrap.Tooltip(el));

document.getElementById("year").textContent = new Date().getFullYear();
