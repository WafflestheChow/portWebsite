const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');
const body = document.body;

const setActiveTab = (id) => {
  tabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.tab === id));
  panels.forEach((panel) => panel.classList.toggle('active', panel.dataset.panel === id));
};

tabs.forEach((tab) => {
  tab.addEventListener('click', () => setActiveTab(tab.dataset.tab));
});

const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => observer.observe(item));

const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('main section');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((section) => navObserver.observe(section));

const LOADER_DURATION = 1900;

window.addEventListener('load', () => {
  setTimeout(() => {
    body.classList.remove('is-loading');
    body.classList.add('is-loaded');
  }, LOADER_DURATION);
});
