const title = "Design in Progress";
const target = document.getElementById("typed-title");
let index = 0;
function typeTitle() {
  if (!target || index >= title.length) return;
  target.textContent += title[index++];
  window.setTimeout(typeTitle, 95);
}
window.setTimeout(typeTitle, 350);

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-link")];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
    }
  });
}, {rootMargin:"-35% 0px -55% 0px"});
sections.forEach(section => observer.observe(section));