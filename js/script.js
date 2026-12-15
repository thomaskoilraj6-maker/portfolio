// --- Simple form feedback ---
const form = document.getElementById("contactForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you for reaching out, " + document.getElementById("name").value + "!");
  form.reset();
});

// --- Tab bar active state on scroll ---
const dockItems = document.querySelectorAll(".tab-item");
const sections = Array.from(dockItems).map((item) => {
  const id = item.getAttribute("href").replace("#", "");
  return document.getElementById(id);
});

function updateActiveDockItem() {
  let currentIndex = 0;
  const scrollPos = window.scrollY + window.innerHeight / 3;

  sections.forEach((section, i) => {
    if (section && section.offsetTop <= scrollPos) {
      currentIndex = i;
    }
  });

  dockItems.forEach((item, i) => {
    item.classList.toggle("active", i === currentIndex);
  });
}

window.addEventListener("scroll", updateActiveDockItem);
window.addEventListener("load", updateActiveDockItem);