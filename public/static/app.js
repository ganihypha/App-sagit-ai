// ===== Wisata Barlingmascakeb — Frontend Logic =====

let _destinations = []
let _activeCategory = 'all'
let _activeRegion = 'all'
let _searchQuery = ''

document.addEventListener('DOMContentLoaded', async () => {
  // Fetch full destination data for modal usage
  try {
    const r = await fetch('/api/destinations')
    const j = await r.json()
    _destinations = j.data
  } catch (e) {
    console.error('Failed to load destinations API', e)
  }

  // ===== Category pill filter =====
  document.querySelectorAll('[data-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-category]').forEach((b) => b.classList.remove('active'))
      btn.classList.add('active')
      _activeCategory = btn.dataset.category
      applyFilters()
    })
  })

  // ===== Region pill filter =====
  document.querySelectorAll('[data-region]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-region]').forEach((b) => {
        b.classList.remove('active', 'bg-emerald-700', 'text-white')
        b.classList.add('bg-white', 'border', 'border-stone-200', 'text-stone-600')
      })
      btn.classList.add('active', 'bg-emerald-700', 'text-white')
      btn.classList.remove('bg-white', 'border', 'border-stone-200', 'text-stone-600')
      _activeRegion = btn.dataset.region
      applyFilters()
    })
  })

  // ===== Search =====
  const search = document.getElementById('searchInput')
  if (search) {
    search.addEventListener('input', (e) => {
      _searchQuery = e.target.value.trim().toLowerCase()
      applyFilters()
    })
  }

  // ===== Modal close =====
  document.getElementById('destModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'destModal') closeDestination()
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDestination()
  })
})

function applyFilters() {
  const items = document.querySelectorAll('.destination-item')
  let visibleCount = 0
  items.forEach((el) => {
    const matchCat = _activeCategory === 'all' || el.dataset.category === _activeCategory
    const matchRegion = _activeRegion === 'all' || el.dataset.region === _activeRegion
    const matchSearch = !_searchQuery || (el.dataset.search || '').includes(_searchQuery)
    const visible = matchCat && matchRegion && matchSearch
    el.style.display = visible ? '' : 'none'
    if (visible) visibleCount++
  })
  document.getElementById('emptyState')?.classList.toggle('hidden', visibleCount > 0)
}

function openDestination(id) {
  const d = _destinations.find((x) => x.id === id)
  if (!d) return
  const modal = document.getElementById('destModal')
  const content = document.getElementById('destModalContent')

  const ribbons = []
  if (d.trending)
    ribbons.push('<span class="bg-amber-500 text-white text-xs font-bold uppercase px-3 py-1 rounded-full"><i class="fa-solid fa-fire mr-1"></i>Trending</span>')
  if (d.hiddenGem)
    ribbons.push('<span class="bg-purple-500 text-white text-xs font-bold uppercase px-3 py-1 rounded-full"><i class="fa-solid fa-gem mr-1"></i>Hidden Gem</span>')

  const catLabel = {
    pantai: '🏖️ Pantai',
    gunung: '🏔️ Gunung & Alam',
    kota: '🏛️ Kota & Budaya',
    kuliner: '🍲 Kuliner',
  }[d.category]

  content.innerHTML = `
    <div class="relative">
      <button onclick="closeDestination()" class="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 hover:bg-white shadow-lg flex items-center justify-center text-stone-700 hover:text-emerald-700">
        <i class="fa-solid fa-xmark text-lg"></i>
      </button>
      <div class="relative h-72 md:h-96 overflow-hidden rounded-t-3xl">
        <img src="${d.image}" alt="${d.name}" class="w-full h-full object-cover" />
        <div class="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
          <div class="flex flex-wrap items-center gap-2 mb-2">
            ${ribbons.join('')}
            <span class="region-${d.region.toLowerCase()} text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">${d.region}</span>
            <span class="bg-white/15 backdrop-blur border border-white/20 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">${catLabel}</span>
          </div>
          <h2 class="font-display text-3xl md:text-4xl font-extrabold text-white">${d.name}</h2>
          <p class="text-amber-200 italic mt-1">${d.tagline}</p>
        </div>
      </div>
      <div class="p-6 md:p-8">
        <p class="text-stone-700 leading-relaxed mb-6">${d.description}</p>

        <div class="grid grid-cols-2 gap-3 mb-6">
          ${
            d.ticket
              ? `<div class="bg-emerald-50 border border-emerald-100 rounded-xl p-4">
            <div class="text-[10px] uppercase tracking-widest text-emerald-700 font-bold mb-1"><i class="fa-solid fa-ticket mr-1"></i> Tiket Masuk</div>
            <div class="font-bold text-emerald-900 text-sm">${d.ticket}</div>
          </div>`
              : ''
          }
          ${
            d.hours
              ? `<div class="bg-amber-50 border border-amber-100 rounded-xl p-4">
            <div class="text-[10px] uppercase tracking-widest text-amber-700 font-bold mb-1"><i class="fa-solid fa-clock mr-1"></i> Jam Buka</div>
            <div class="font-bold text-amber-900 text-sm">${d.hours}</div>
          </div>`
              : ''
          }
        </div>

        <h3 class="font-display text-lg font-extrabold text-emerald-900 mb-3"><i class="fa-solid fa-star text-amber-400 mr-2"></i>Highlight</h3>
        <ul class="grid grid-cols-1 md:grid-cols-2 gap-2 mb-6">
          ${d.highlights
            .map(
              (h) =>
                `<li class="flex gap-2 text-sm text-stone-700"><i class="fa-solid fa-check text-emerald-500 mt-1"></i><span>${h}</span></li>`
            )
            .join('')}
        </ul>

        <a href="https://www.google.com/maps/search/${encodeURIComponent(d.name + ' ' + d.region)}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-5 py-3 rounded-full transition">
          <i class="fa-solid fa-location-dot"></i>
          Buka di Google Maps
        </a>
      </div>
    </div>
  `

  modal.classList.remove('hidden')
  modal.classList.add('flex')
  document.body.style.overflow = 'hidden'
}

function closeDestination() {
  const modal = document.getElementById('destModal')
  modal.classList.add('hidden')
  modal.classList.remove('flex')
  document.body.style.overflow = ''
}

window.openDestination = openDestination
window.closeDestination = closeDestination
