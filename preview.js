// Illustrative records only. No reads or writes to the installed archive.
const items = [
  { name:'Espresso machine', model:'De’Longhi · Dedica', category:'Kitchen', status:'Under warranty', purchase:'12 Sept 2025', end:'12 Sept 2028', files:3, note:'Pump inspected and machine descaled.', icon:'M4 4h16v5H4zM6 9v11h14M9 12h8v2a4 4 0 0 1-8 0zM17 12h2a2 2 0 0 1-2 4' },
  { name:'Hunter 350', model:'Royal Enfield · Bike', category:'Vehicles', status:'Under warranty', purchase:'28 Jul 2025', end:'28 Jul 2028', files:2, note:'Oil changed and chain adjusted.', icon:'M8 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M5 17l4-8h7l3 8M7 6h4M13 4h2l1 5' },
  { name:'Living room TV', model:'Sony · Bravia', category:'Electronics', status:'Expires soon', purchase:'14 Jan 2025', end:'14 Jan 2027', files:1, note:'No service entries yet.', icon:'M2 4h20v14H2zM8 21h8M12 18v3' },
  { name:'Washing machine', model:'Bosch · Series 6', category:'Laundry', status:'Expired', purchase:'4 May 2023', end:'4 May 2025', files:2, note:'Drain filter replaced.', icon:'M4 2h16v20H4zM4 7h16M7 4.5h1M16 14a4 4 0 1 1-8 0 4 4 0 1 1 8 0' },
]
const find = document.querySelector('#find')
const filter = document.querySelector('#filter')
const reset = document.querySelector('#reset')
const list = document.querySelector('#records')
const record = document.querySelector('#record')
let selected = items[0]
function show(item) {
  selected = item
  for (const row of list.children) row.setAttribute('aria-pressed', String(row.dataset.name === item?.name))
  record.innerHTML = item ? `
    <small>Sample · 23 Dec 2026</small>
    <h3>${item.name}</h3><p>${item.model} · ${item.category}</p>
    <dl><div><dt>Purchased</dt><dd>${item.purchase}</dd></div>
    <div><dt>Warranty ends</dt><dd>${item.end}</dd></div>
    <div><dt>Documents</dt><dd>${item.files} ${item.files === 1 ? 'file' : 'files'}</dd></div></dl>
    <div class="history"><strong>Service history</strong><p>${item.note}</p></div>`
    : '<h3>No matching items</h3><p>Try another name or clear the filters.</p>'
}
function render() {
  const query = find.value.trim().toLowerCase()
  const matches = items.filter(item => (!filter.value || item.status === filter.value)
    && [item.name, item.category, item.model].join(' ').toLowerCase().includes(query))
  document.querySelector('#count').textContent = matches.length + (matches.length === 1 ? ' item' : ' items')
  reset.hidden = !(filter.value || find.value)
  list.replaceChildren()
  for (const item of matches) {
    const row = document.createElement('button')
    row.dataset.name = item.name
    row.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${item.icon}"/></svg>
      <span><strong>${item.name}</strong><small>${item.model}</small></span>
      <small>${item.status}</small><span aria-hidden="true">›</span>`
    row.onclick = () => show(item)
    list.append(row)
  }
  show(matches.includes(selected) ? selected : matches[0])
}
find.oninput = filter.onchange = render
reset.onclick = () => { find.value = filter.value = ''; render(); find.focus() }
render()
const theme = document.querySelector('#theme')
theme.onclick = () => theme.setAttribute('aria-pressed', String(document.querySelector('#archive-demo').classList.toggle('night')))

const month = document.querySelector('.month')
for (const day of [...'MTWTFSS', ...Array.from({length:31}, (_, index) => index + 1)]) {
  const cell = document.createElement(typeof day === 'number' ? 'span' : 'b')
  cell.textContent = day
  if (day === 12) cell.className = 'due'
  month.append(cell)
}
function updateReminder() {
  const day = 12 - Number(document.querySelector('[name=lead]:checked').value)
  month.querySelector('.alert')?.classList.remove('alert')
  month.children[6 + day].classList.add('alert')
  document.querySelector('#reminder').textContent = 'Reminder on ' + day + ' Mar · Service due 12 Mar'
}
document.querySelectorAll('[name=lead]').forEach(input => { input.onchange = updateReminder })
updateReminder()

// Keep the anchor's native ZIP download while showing first-launch help.
const macGuide = document.querySelector('#mac-guide')
function showMacGuide() {
  macGuide.showModal()
  macGuide.scrollTop = 0
}
document.querySelector('#mac-download').addEventListener('click', showMacGuide)
document.querySelector('.mac-help').addEventListener('click', showMacGuide)
