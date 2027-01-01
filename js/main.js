// Shared interactions: mobile navigation, theme switch, FAQ, filters and form validation.
document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-btn');
  const nav = document.querySelector('.nav-links');
  if (menuButton && nav) menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('show');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  const themeButton = document.querySelector('.theme-toggle');
  if (themeButton) {
    const savedTheme = localStorage.getItem('egypt-theme');
    if (savedTheme) document.documentElement.dataset.theme = savedTheme;
    themeButton.addEventListener('click', () => {
      const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = nextTheme;
      localStorage.setItem('egypt-theme', nextTheme);
      themeButton.textContent = nextTheme === 'dark' ? '☀' : '◐';
    });
  }

  document.querySelectorAll('.faq-question').forEach(button => button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    item.classList.toggle('open');
    button.setAttribute('aria-expanded', String(item.classList.contains('open')));
  }));

  const filterButtons = document.querySelectorAll('.filter-btn');
  const artifactCards = document.querySelectorAll('.artifact-card');
  const searchInput = document.querySelector('#artifact-search');
  let activeFilter = 'all';
  function filterArtifacts() {
    const term = searchInput ? searchInput.value.trim().toLowerCase() : '';
    artifactCards.forEach(card => {
      const categoryMatch = activeFilter === 'all' || card.dataset.category === activeFilter;
      const textMatch = card.textContent.toLowerCase().includes(term);
      card.hidden = !(categoryMatch && textMatch);
    });
    const empty = document.querySelector('.empty-state');
    if (empty) empty.style.display = [...artifactCards].some(card => !card.hidden) ? 'none' : 'block';
  }
  filterButtons.forEach(button => button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active'); activeFilter = button.dataset.filter; filterArtifacts();
  }));
  if (searchInput) searchInput.addEventListener('input', filterArtifacts);

  const form = document.querySelector('#contact-form');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = [
      { id: 'name', message: 'من فضلك اكتبي الاسم.' },
      { id: 'email', message: 'من فضلك اكتبي بريدًا إلكترونيًا صحيحًا.', email: true },
      { id: 'subject', message: 'من فضلك اكتبي عنوان الرسالة.' },
      { id: 'message', message: 'من فضلك اكتبي رسالتك.' }
    ];
    let valid = true;
    fields.forEach(field => {
      const input = document.getElementById(field.id);
      const error = document.getElementById(`${field.id}-error`);
      const value = input.value.trim();
      const emailValid = !field.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!value || !emailValid) { error.textContent = field.message; valid = false; }
      else error.textContent = '';
    });
    if (valid) {
      document.querySelector('#form-success').style.display = 'block';
      form.reset();
    } else document.querySelector('#form-success').style.display = 'none';
  });
});
