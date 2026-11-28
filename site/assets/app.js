// desktop-feel site: copy buttons, theme, demo switches, search, rule filter, mobile nav.

const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)

// --- platform-correct shortcut label (DK-02) ---
for (const el of document.querySelectorAll("[data-mod-label]")) el.textContent = isMac ? "⌘K" : "Ctrl K"

// --- copy ---
document.addEventListener("click", async (event) => {
  const btn = event.target.closest?.(".copy")
  if (!btn) return
  try {
    await navigator.clipboard.writeText(btn.dataset.copy)
    btn.dataset.copied = ""
    const iconOnly = btn.classList.contains("copy-icon")
    if (!iconOnly) btn.textContent = "[copied]"
    setTimeout(() => { delete btn.dataset.copied; if (!iconOnly) btn.textContent = "[copy]" }, 1400)
  } catch {
    if (!btn.classList.contains("copy-icon")) btn.textContent = "[select and copy]"
  }
})

// --- theme: system → dark → light → system ---
const themeBtn = document.getElementById("theme-toggle")
function currentTheme() { return document.documentElement.dataset.theme || "system" }
function setTheme(theme) {
  if (theme === "system") delete document.documentElement.dataset.theme
  else document.documentElement.dataset.theme = theme
  try { theme === "system" ? localStorage.removeItem("df-theme") : localStorage.setItem("df-theme", theme) } catch {}
  themeBtn?.setAttribute("aria-label", `Color theme: ${theme}. Switch theme`)
  themeBtn?.setAttribute("title", `Theme: ${theme}`)
}
setTheme(currentTheme())
themeBtn?.addEventListener("click", () => {
  const order = ["system", "dark", "light"]
  setTheme(order[(order.indexOf(currentTheme()) + 1) % order.length])
})

// --- demo ---
for (const demo of document.querySelectorAll(".demo")) {
  if (isMac === false) demo.dataset.os = "win"
  const sync = () => {
    for (const b of demo.querySelectorAll("[data-set]")) {
      b.setAttribute("aria-checked", String(demo.dataset[b.dataset.set] === b.dataset.value))
    }
  }
  sync()
  demo.addEventListener("click", (event) => {
    const b = event.target.closest("[data-set]")
    if (b) { demo.dataset[b.dataset.set] = b.dataset.value; sync(); return }
    if (event.target.closest(".win-side a")) event.preventDefault()
    const row = event.target.closest(".win-list li")
    if (row) select(row)
  })
  const list = demo.querySelector(".win-list")
  function select(row) {
    for (const li of list.children) { li.setAttribute("aria-selected", String(li === row)); li.tabIndex = li === row ? 0 : -1 }
    row.focus()
  }
  list.addEventListener("keydown", (event) => {
    const rows = [...list.children]
    const i = rows.indexOf(document.activeElement)
    const next = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: rows.length - 1 }[event.key]
    if (next === undefined || !rows[next]) return
    event.preventDefault()
    select(rows[next])
  })
  // Desktop mode keeps the chrome's right-click menu away, but not on the selectable error text (DN-06).
  demo.querySelector(".win").addEventListener("contextmenu", (event) => {
    if (demo.dataset.mode !== "desktop" || event.target.closest(".win-error")) return
    event.preventDefault()
  })
}

// --- mobile nav ---
const menuBtn = document.querySelector(".menu-btn")
const sidebar = document.getElementById("sidebar")
menuBtn?.addEventListener("click", () => {
  const open = sidebar.classList.toggle("is-open")
  menuBtn.setAttribute("aria-expanded", String(open))
})

// --- search ---
const search = document.getElementById("search")
const input = document.getElementById("search-input")
const results = document.getElementById("search-results")
const empty = search.querySelector(".search-empty")
const items = JSON.parse(document.getElementById("search-data").textContent)
let active = 0
let lastFocus = null

function render() {
  const q = input.value.trim().toLowerCase()
  const found = (q ? items.filter((it) => `${it.t} ${it.d}`.toLowerCase().includes(q)) : items.filter((it) => it.k === "Skill")).slice(0, 12)
  active = Math.min(active, Math.max(found.length - 1, 0))
  results.innerHTML = found.map((it, i) => `<li role="option" aria-selected="${i === active}"><a href="${it.u}"><span>${escapeHtml(it.t)}</span><small>${escapeHtml(it.k === "Skill" ? "Skill" : it.d)}</small></a></li>`).join("")
  empty.hidden = found.length > 0
}
function escapeHtml(s) { return s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]) }
function openSearch() {
  lastFocus = document.activeElement
  search.hidden = false
  input.value = ""
  active = 0
  render()
  input.focus()
}
function closeSearch() { search.hidden = true; lastFocus?.focus?.() }

document.getElementById("search-open")?.addEventListener("click", openSearch)
document.addEventListener("keydown", (event) => {
  const mod = isMac ? event.metaKey : event.ctrlKey
  if (mod && event.key.toLowerCase() === "k") { event.preventDefault(); search.hidden ? openSearch() : closeSearch() }
  else if (event.key === "Escape" && !search.hidden) closeSearch()
})
search.addEventListener("click", (event) => { if (event.target === search) closeSearch() })
input.addEventListener("input", () => { active = 0; render() })
input.addEventListener("keydown", (event) => {
  const count = results.children.length
  if (event.key === "ArrowDown") { event.preventDefault(); active = (active + 1) % Math.max(count, 1); render() }
  else if (event.key === "ArrowUp") { event.preventDefault(); active = (active - 1 + count) % Math.max(count, 1); render() }
  else if (event.key === "Enter") { const a = results.children[active]?.querySelector("a"); if (a) location.href = a.href }
})

// --- rules filter ---
const filter = document.getElementById("rule-filter")
if (filter) {
  const rows = [...document.querySelectorAll("#rules-table tbody tr")]
  const none = document.getElementById("rule-empty")
  filter.addEventListener("input", () => {
    const q = filter.value.trim().toLowerCase()
    let shown = 0
    for (const row of rows) { const hit = row.textContent.toLowerCase().includes(q); row.hidden = !hit; shown += hit }
    none.hidden = shown > 0
  })
}
