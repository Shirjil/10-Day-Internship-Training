import { api } from './api.js';
import { query, validate } from './logic.js';

const $ = (id) => document.getElementById(id);
const form = $('form');
let employees = [];
let editingId = null;

// textContent (never innerHTML) stops typed text from running as HTML
const element = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });
const button = (label, onClick) => Object.assign(element('button', label), { type: 'button', onclick: onClick });
const message = (text) => { $('message').textContent = text; };

// One place to handle errors from any action
const run = async (action) => {
  try { message(''); await action(); } catch (error) { message(error.message); }
};

function render() {
  const rows = query(employees, { search: $('search').value, department: $('filter').value, sort: $('sort').value });
  $('rows').replaceChildren(...rows.map((e) => {
    const row = document.createElement('tr');
    const actions = document.createElement('td');
    actions.append(button('Details', () => showDetails(e.id)), button('Edit', () => edit(e)),
      button('Delete', () => remove(e)));
    row.append(...[e.id, e.name, e.department, e.salary].map((v) => element('td', v)), actions);
    return row;
  }));
  $('count').textContent = `${rows.length} of ${employees.length} employees`;
}

async function refresh() {
  employees = await api.list();
  const selected = $('filter').value;
  const names = [...new Set(employees.map((e) => e.department))].sort();
  $('filter').replaceChildren(new Option('All departments', ''), ...names.map((n) => new Option(n, n)));
  $('filter').value = names.includes(selected) ? selected : '';
  render();
}

const showDetails = (id) => run(async () => {
  const e = await api.get(id);
  $('details').textContent = `#${e.id} ${e.name} | ${e.email} | ${e.department} | salary ${e.salary}`;
});

function edit(employee) {
  editingId = employee.id;
  for (const key of ['name', 'email', 'department', 'salary']) form.elements[key].value = employee[key];
  $('form-title').textContent = `Edit employee #${employee.id}`;
  form.elements.name.focus();
}

function resetForm() {
  editingId = null;
  form.reset();
  $('form-title').textContent = 'Add employee';
}

const remove = (employee) => run(async () => {
  if (!confirm(`Delete ${employee.name}?`)) return;
  await api.remove(employee.id);
  if (editingId === employee.id) resetForm();
  $('details').textContent = '';
  await refresh();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  run(async () => {
    const { clean, errors } = validate(Object.fromEntries(new FormData(form)));
    if (errors.length) throw new Error(errors.join('. '));
    await (editingId ? api.update(editingId, clean) : api.add(clean));
    resetForm();
    $('details').textContent = '';
    await refresh();
  });
});
$('cancel').addEventListener('click', resetForm);
for (const id of ['search', 'filter', 'sort']) $(id).addEventListener('input', render);
run(refresh);
