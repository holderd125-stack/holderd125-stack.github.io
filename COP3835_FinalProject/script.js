const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav-links');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {setMenu(false); menu.focus();} });
matchMedia('(min-width: 768px)').addEventListener('change', () => setMenu(false));
const theme = document.querySelector('#theme');
let dark = false;
function setTheme(value) { dark = value; document.body.classList.toggle('dark', dark); theme.setAttribute('aria-pressed', String(dark)); theme.textContent = dark ? 'Light mode' : 'Dark mode'; }
theme.addEventListener('click', () => setTheme(!dark));
const projects = [
 {title:'Responsive website',category:'WEB DESIGN · SAMPLE',description:'A concept for a mobile-first business landing page with a clear call to action.',image:'images/project1.jpg',alt:'Illustrated landing page with desktop and mobile layouts'},
 {title:'Budget tracker',category:'PROGRAMMING · SAMPLE',description:'A concept for tracking income and expenses to make personal budgeting easier.',image:'images/project2.jpg',alt:'Illustrated budget dashboard with spending bars'},
 {title:'Awareness campaign',category:'COMMUNICATION · SAMPLE',description:'A concept for an educational digital campaign that presents information in a simple, visual format.',image:'images/project3.jpg',alt:'Illustrated educational campaign poster with information cards'}
];
const serialized = JSON.stringify(projects);
const restored = JSON.parse(serialized);
function renderProjects(items) {
 const gallery = document.querySelector('#gallery');
 gallery.replaceChildren();
 for (const item of items) {
  const card = document.createElement('article'); card.className = 'project';
  const img = document.createElement('img'); Object.assign(img,{src:item.image,alt:item.alt,loading:'lazy',width:720,height:450});
  const copy = document.createElement('div'); copy.className='copy';
  const tag = document.createElement('p'); tag.className='eyebrow'; tag.textContent=item.category;
  const heading = document.createElement('h3'); heading.textContent=item.title;
  const description = document.createElement('p'); description.textContent=item.description;
  copy.append(tag,heading,description); card.append(img,copy); gallery.append(card);
 }
}
renderProjects(restored);
const form = document.querySelector('#contact-form');
const feedback = document.querySelector('#feedback');
function validateField(field) {
 const error = document.getElementById(field.id + '-error');
 if (!error) return true;
 let message = '';
 if (field.validity.valueMissing) message = 'Please complete this field.';
 else if (field.validity.typeMismatch) message = 'Enter a valid email address.';
 else if (field.minLength > 0 && field.value.trim().length < field.minLength) message = `Enter at least ${field.minLength} characters.`;
 else if (!field.validity.valid) message = field.validationMessage;
 error.textContent = message;
 field.setAttribute('aria-invalid', String(Boolean(message)));
 return !message;
}
form.addEventListener('submit', event => {
 event.preventDefault();
 const fields = [...form.querySelectorAll('input, select, textarea')];
 const invalid = fields.filter(field => !validateField(field));
 if (invalid.length) {feedback.textContent='Please correct the indicated fields.'; invalid[0].focus();}
 else {feedback.textContent='Validation successful. Your demo message was not sent or stored.'; form.reset();}
});
form.addEventListener('input', event => {if(event.target.hasAttribute('aria-invalid')) validateField(event.target);});
