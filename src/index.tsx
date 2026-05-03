import { Hono } from 'hono'
import { renderer } from './renderer'
import { destinations, itineraries, tipsBudget } from './data/destinations'

const app = new Hono()

app.use(renderer)

// ===== API Routes =====
app.get('/api/destinations', (c) => {
  const category = c.req.query('category')
  const region = c.req.query('region')
  const search = c.req.query('q')?.toLowerCase()

  let result = destinations
  if (category && category !== 'all') result = result.filter((d) => d.category === category)
  if (region && region !== 'all') result = result.filter((d) => d.region === region)
  if (search)
    result = result.filter(
      (d) =>
        d.name.toLowerCase().includes(search) ||
        d.tagline.toLowerCase().includes(search) ||
        d.description.toLowerCase().includes(search) ||
        d.region.toLowerCase().includes(search)
    )

  return c.json({ count: result.length, data: result })
})

app.get('/api/destinations/:id', (c) => {
  const dest = destinations.find((d) => d.id === c.req.param('id'))
  if (!dest) return c.json({ error: 'Not found' }, 404)
  return c.json(dest)
})

app.get('/api/itineraries', (c) => c.json(itineraries))
app.get('/api/tips', (c) => c.json(tipsBudget))

app.get('/api/stats', (c) => {
  const stats = {
    total: destinations.length,
    byCategory: {
      pantai: destinations.filter((d) => d.category === 'pantai').length,
      gunung: destinations.filter((d) => d.category === 'gunung').length,
      kota: destinations.filter((d) => d.category === 'kota').length,
      kuliner: destinations.filter((d) => d.category === 'kuliner').length,
    },
    byRegion: {
      Banyumas: destinations.filter((d) => d.region === 'Banyumas').length,
      Cilacap: destinations.filter((d) => d.region === 'Cilacap').length,
      Purbalingga: destinations.filter((d) => d.region === 'Purbalingga').length,
      Banjarnegara: destinations.filter((d) => d.region === 'Banjarnegara').length,
      Kebumen: destinations.filter((d) => d.region === 'Kebumen').length,
    },
    trending: destinations.filter((d) => d.trending).length,
    hiddenGems: destinations.filter((d) => d.hiddenGem).length,
  }
  return c.json(stats)
})

// ===== Main UI =====
app.get('/', (c) => {
  const trending = destinations.filter((d) => d.trending)
  const hiddenGems = destinations.filter((d) => d.hiddenGem)
  const categories = [
    { id: 'all', label: 'Semua', icon: 'fa-globe-asia', count: destinations.length },
    { id: 'pantai', label: 'Pantai', icon: 'fa-umbrella-beach', count: destinations.filter((d) => d.category === 'pantai').length },
    { id: 'gunung', label: 'Gunung & Alam', icon: 'fa-mountain', count: destinations.filter((d) => d.category === 'gunung').length },
    { id: 'kota', label: 'Kota & Budaya', icon: 'fa-city', count: destinations.filter((d) => d.category === 'kota').length },
    { id: 'kuliner', label: 'Kuliner', icon: 'fa-bowl-rice', count: destinations.filter((d) => d.category === 'kuliner').length },
  ]
  const regions = ['all', 'Banyumas', 'Cilacap', 'Purbalingga', 'Banjarnegara', 'Kebumen']

  return c.render(
    <>
      {/* ===== Sticky Glass Navigation ===== */}
      <nav class="glass-nav fixed top-0 left-0 right-0 z-40">
        <div class="max-w-7xl mx-auto px-5 py-3 flex items-center justify-between">
          <a href="#top" class="flex items-center gap-2">
            <span class="text-2xl">🌄</span>
            <div class="leading-tight">
              <div class="font-display font-extrabold text-lg text-emerald-900">Barlingmascakeb</div>
              <div class="text-[10px] text-stone-500 uppercase tracking-widest">Wisata 2026</div>
            </div>
          </a>
          <div class="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600">
            <a href="#destinations" class="hover:text-emerald-700">Destinasi</a>
            <a href="#trending" class="hover:text-emerald-700">Trending</a>
            <a href="#itineraries" class="hover:text-emerald-700">Itinerary</a>
            <a href="#tips" class="hover:text-emerald-700">Tips & Biaya</a>
          </div>
          <a
            href="#itineraries"
            class="bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-lg shadow-emerald-700/20 transition"
          >
            <i class="fa-solid fa-route mr-1.5"></i> Rencana Trip
          </a>
        </div>
      </nav>

      {/* ===== Hero ===== */}
      <header id="top" class="hero-bg hero-grain relative min-h-screen flex items-center justify-center text-white overflow-hidden">
        <div class="relative z-10 text-center px-6 max-w-5xl mx-auto fade-up">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur border border-white/25 text-xs uppercase tracking-[0.2em] mb-7">
            <span class="w-1.5 h-1.5 bg-amber-300 rounded-full animate-pulse"></span>
            Deep Research Edition · 2026
          </div>
          <h1 class="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] mb-6">
            Pesona <span class="italic text-amber-300">Barlingmascakeb</span>
          </h1>
          <p class="text-lg md:text-2xl text-white/90 max-w-3xl mx-auto mb-2">
            Pantai eksotis Samudra Hindia, lereng <strong>Gunung Slamet</strong>,
            <br class="hidden md:block" /> Negeri di Atas Awan <strong>Dieng</strong>, hingga warisan kuliner Wong Ngapak.
          </p>
          <p class="text-sm md:text-base text-white/70 mb-10 italic">
            Banjarnegara · Purbalingga · Banyumas · Cilacap · Kebumen
          </p>
          <div class="flex flex-wrap justify-center gap-3">
            <a href="#destinations" class="bg-white text-emerald-900 font-semibold px-7 py-3.5 rounded-full hover:bg-amber-50 transition shadow-xl">
              <i class="fa-solid fa-compass mr-2"></i>Jelajahi {destinations.length} Destinasi
            </a>
            <a href="#itineraries" class="bg-white/10 hover:bg-white/20 backdrop-blur text-white font-semibold px-7 py-3.5 rounded-full border border-white/30 transition">
              <i class="fa-solid fa-route mr-2"></i>Lihat Itinerary
            </a>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-3xl mx-auto">
            {[
              { num: destinations.filter((d) => d.category === 'pantai').length, label: 'Pantai', icon: '🏖️' },
              { num: destinations.filter((d) => d.category === 'gunung').length, label: 'Gunung & Alam', icon: '🏔️' },
              { num: destinations.filter((d) => d.category === 'kota').length, label: 'Kota & Budaya', icon: '🏛️' },
              { num: destinations.filter((d) => d.category === 'kuliner').length, label: 'Kuliner', icon: '🍲' },
            ].map((s) => (
              <div class="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-4">
                <div class="text-3xl mb-1">{s.icon}</div>
                <div class="text-3xl font-extrabold">{s.num}+</div>
                <div class="text-xs text-white/80 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div class="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 text-xs flex flex-col items-center gap-1 animate-bounce">
          <i class="fa-solid fa-chevron-down"></i>
          <span class="uppercase tracking-widest">Scroll</span>
        </div>
      </header>

      {/* ===== Marquee strip ===== */}
      <section class="bg-emerald-900 text-amber-100 py-4 overflow-hidden border-y border-amber-300/20">
        <div class="marquee">
          <div class="marquee-track text-sm font-medium uppercase tracking-[0.25em]">
            {[
              '🌊 Pantai Menganti',
              '🏔️ Sunrise Sikunir',
              '🍜 Sroto Sokaraja',
              '🌋 Gunung Slamet',
              '🏝️ Pulau Nusakambangan',
              '🎭 Dieng Culture Festival 28-30 Agt 2026',
              '💧 Curug Cipendok 90m',
              '🍲 Mendoan Khas Banyumas',
            ].map((m) => <span class="whitespace-nowrap">{m}</span>)}
          </div>
          <div class="marquee-track text-sm font-medium uppercase tracking-[0.25em]" aria-hidden="true">
            {[
              '🌊 Pantai Menganti',
              '🏔️ Sunrise Sikunir',
              '🍜 Sroto Sokaraja',
              '🌋 Gunung Slamet',
              '🏝️ Pulau Nusakambangan',
              '🎭 Dieng Culture Festival 28-30 Agt 2026',
              '💧 Curug Cipendok 90m',
              '🍲 Mendoan Khas Banyumas',
            ].map((m) => <span class="whitespace-nowrap">{m}</span>)}
          </div>
        </div>
      </section>

      {/* ===== Trending Section ===== */}
      <section id="trending" class="py-20 px-6 max-w-7xl mx-auto">
        <div class="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div class="text-xs uppercase tracking-[0.3em] text-amber-600 font-bold mb-2">
              <i class="fa-solid fa-fire-flame-curved mr-1"></i> Hot 2026
            </div>
            <h2 class="font-display text-4xl md:text-5xl font-extrabold text-emerald-900">Trending Sekarang</h2>
            <p class="text-stone-600 mt-2 max-w-2xl">Destinasi yang paling viral di kalangan wisatawan tahun ini.</p>
          </div>
          <a href="#destinations" class="text-emerald-700 hover:text-emerald-900 font-semibold text-sm">Lihat semua →</a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trending.slice(0, 6).map((d) => (
            <article
              class="dest-card bg-white rounded-2xl overflow-hidden shadow-md cursor-pointer"
              onclick={`openDestination('${d.id}')`}
            >
              <div class="image-wrap relative h-56 overflow-hidden">
                <img src={d.image} alt={d.name} class="dest-img w-full h-full object-cover" loading="lazy" />
                <span class="ribbon ribbon-trending"><i class="fa-solid fa-fire mr-1"></i>Trending</span>
                <span class={`absolute bottom-3 right-3 region-${d.region.toLowerCase()} text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full`}>
                  {d.region}
                </span>
              </div>
              <div class="p-5">
                <h3 class="font-display text-xl font-bold text-emerald-900 mb-1">{d.name}</h3>
                <p class="text-amber-600 text-sm font-medium italic mb-2">{d.tagline}</p>
                <p class="text-stone-600 text-sm line-clamp-2">{d.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ===== Destinations Section ===== */}
      <section id="destinations" class="py-20 px-6 bg-gradient-to-b from-stone-50 to-white">
        <div class="max-w-7xl mx-auto">
          <div class="text-center mb-12">
            <div class="text-xs uppercase tracking-[0.3em] text-emerald-600 font-bold mb-2">
              <i class="fa-solid fa-compass mr-1"></i> Jelajahi
            </div>
            <h2 class="font-display text-4xl md:text-5xl font-extrabold text-emerald-900 mb-3">Direktori Destinasi</h2>
            <p class="text-stone-600 max-w-2xl mx-auto">
              {destinations.length} destinasi pilihan dari laporan deep research — pantai, gunung, kota, hingga kuliner.
            </p>
          </div>

          {/* Search */}
          <div class="max-w-2xl mx-auto mb-8 relative">
            <input
              id="searchInput"
              type="text"
              placeholder="Cari nama destinasi, daerah, atau jenis wisata..."
              class="w-full pl-12 pr-4 py-3.5 rounded-full bg-white border-2 border-stone-200 focus:border-emerald-500 focus:outline-none text-stone-700 shadow-sm"
            />
            <i class="fa-solid fa-search absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"></i>
          </div>

          {/* Category filter pills */}
          <div class="flex flex-wrap justify-center gap-2 mb-5">
            {categories.map((c) => (
              <button
                data-category={c.id}
                class={`filter-pill ${c.id === 'all' ? 'active' : ''} bg-white border border-stone-200 text-stone-700 px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2`}
              >
                <i class={`fa-solid ${c.icon}`}></i>
                {c.label}
                <span class="bg-stone-100 text-stone-500 text-xs px-2 py-0.5 rounded-full">{c.count}</span>
              </button>
            ))}
          </div>

          {/* Region filter */}
          <div class="flex flex-wrap justify-center gap-2 mb-12">
            {regions.map((r) => (
              <button
                data-region={r}
                class={`region-pill ${r === 'all' ? 'active bg-emerald-700 text-white' : 'bg-white border border-stone-200 text-stone-600'} text-xs uppercase tracking-wider font-bold px-3.5 py-1.5 rounded-full transition`}
              >
                {r === 'all' ? 'Semua Daerah' : r}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div id="destinationGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {destinations.map((d) => (
              <article
                data-id={d.id}
                data-category={d.category}
                data-region={d.region}
                data-search={`${d.name} ${d.tagline} ${d.region} ${d.category}`.toLowerCase()}
                class="dest-card destination-item bg-white rounded-2xl overflow-hidden shadow-sm cursor-pointer"
                onclick={`openDestination('${d.id}')`}
              >
                <div class="image-wrap relative h-52 overflow-hidden">
                  <img src={d.image} alt={d.name} class="dest-img w-full h-full object-cover" loading="lazy" />
                  {d.trending && (
                    <span class="ribbon ribbon-trending"><i class="fa-solid fa-fire mr-1"></i>Trending</span>
                  )}
                  {d.hiddenGem && (
                    <span class="ribbon ribbon-gem"><i class="fa-solid fa-gem mr-1"></i>Hidden Gem</span>
                  )}
                  <div class="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
                    <span class={`region-${d.region.toLowerCase()} text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full`}>
                      {d.region}
                    </span>
                  </div>
                </div>
                <div class="p-5">
                  <div class="flex items-start gap-2 mb-1.5">
                    <span class="text-[10px] uppercase tracking-widest font-bold text-emerald-600">
                      {d.category === 'pantai' && '🏖️ Pantai'}
                      {d.category === 'gunung' && '🏔️ Alam'}
                      {d.category === 'kota' && '🏛️ Kota'}
                      {d.category === 'kuliner' && '🍲 Kuliner'}
                    </span>
                  </div>
                  <h3 class="font-display text-lg font-bold text-emerald-900 leading-tight mb-1">{d.name}</h3>
                  <p class="text-amber-600 text-xs font-medium italic mb-2">{d.tagline}</p>
                  <p class="text-stone-600 text-sm line-clamp-2">{d.description}</p>
                  {d.ticket && (
                    <div class="mt-3 pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                      <span class="text-stone-500"><i class="fa-solid fa-ticket mr-1 text-emerald-600"></i>{d.ticket}</span>
                      <span class="text-emerald-700 font-bold">Detail →</span>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div id="emptyState" class="hidden text-center py-16 text-stone-500">
            <i class="fa-solid fa-magnifying-glass text-4xl mb-3"></i>
            <p>Tidak ada destinasi yang cocok. Coba kata kunci atau filter lain.</p>
          </div>
        </div>
      </section>

      {/* ===== Hidden Gems ===== */}
      <section class="py-20 px-6 bg-gradient-to-br from-purple-50 via-white to-amber-50">
        <div class="max-w-7xl mx-auto">
          <div class="text-center mb-12">
            <div class="text-xs uppercase tracking-[0.3em] text-purple-600 font-bold mb-2">
              <i class="fa-solid fa-gem mr-1"></i> Hidden Gem
            </div>
            <h2 class="font-display text-4xl md:text-5xl font-extrabold text-emerald-900 mb-3">Permata Tersembunyi</h2>
            <p class="text-stone-600 max-w-2xl mx-auto">
              Destinasi sepi yang masih jarang tersentuh wisatawan — surga bagi para pencari ketenangan.
            </p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hiddenGems.map((d) => (
              <article
                class="dest-card bg-white rounded-2xl overflow-hidden shadow-md cursor-pointer border border-purple-100"
                onclick={`openDestination('${d.id}')`}
              >
                <div class="image-wrap relative h-48 overflow-hidden">
                  <img src={d.image} alt={d.name} class="dest-img w-full h-full object-cover" loading="lazy" />
                  <span class="ribbon ribbon-gem"><i class="fa-solid fa-gem mr-1"></i>Hidden Gem</span>
                </div>
                <div class="p-5">
                  <span class={`region-${d.region.toLowerCase()} text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full inline-block mb-2`}>
                    {d.region}
                  </span>
                  <h3 class="font-display text-lg font-bold text-emerald-900 mb-1">{d.name}</h3>
                  <p class="text-stone-600 text-sm line-clamp-2">{d.tagline}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Itineraries ===== */}
      <section id="itineraries" class="py-20 px-6 bg-emerald-900 text-white relative overflow-hidden">
        <div class="absolute inset-0 opacity-10" style="background-image: radial-gradient(circle at 20% 30%, #5eead4 1px, transparent 1px), radial-gradient(circle at 80% 70%, #fbbf24 1px, transparent 1px); background-size: 40px 40px;"></div>
        <div class="relative max-w-7xl mx-auto">
          <div class="text-center mb-14">
            <div class="text-xs uppercase tracking-[0.3em] text-amber-300 font-bold mb-2">
              <i class="fa-solid fa-route mr-1"></i> Itinerary
            </div>
            <h2 class="font-display text-4xl md:text-5xl font-extrabold mb-3">Rencanakan Perjalananmu</h2>
            <p class="text-emerald-100 max-w-2xl mx-auto">
              Pilihan rencana perjalanan dari one-day-trip hingga grand tour 7 hari.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-7">
            {itineraries.map((it) => (
              <div class="itin-card text-stone-800 rounded-3xl p-7 shadow-2xl">
                <div class="flex items-center gap-3 mb-3">
                  <div class="text-4xl">{it.icon}</div>
                  <div>
                    <div class="text-xs uppercase tracking-widest text-emerald-700 font-bold">{it.duration}</div>
                    <h3 class="font-display text-2xl font-extrabold text-emerald-900">{it.theme}</h3>
                  </div>
                </div>
                <p class="text-stone-600 mb-5 text-sm">{it.description}</p>
                <div class="relative pl-12 space-y-4">
                  <div class="timeline-line"></div>
                  {it.schedule.map((s, i) => (
                    <div class="relative">
                      <div class="absolute -left-12 top-0.5 w-7 h-7 rounded-full bg-emerald-700 text-white text-xs font-bold flex items-center justify-center shadow-md">
                        {i + 1}
                      </div>
                      <div class="text-xs font-bold text-amber-700 uppercase tracking-wider">{s.time}</div>
                      <div class="text-sm text-stone-700 mt-0.5">{s.activity}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Tips & Budget ===== */}
      <section id="tips" class="py-20 px-6 max-w-7xl mx-auto">
        <div class="text-center mb-12">
          <div class="text-xs uppercase tracking-[0.3em] text-emerald-600 font-bold mb-2">
            <i class="fa-solid fa-lightbulb mr-1"></i> Info Praktis
          </div>
          <h2 class="font-display text-4xl md:text-5xl font-extrabold text-emerald-900 mb-3">Tips, Biaya & Akses</h2>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Budget */}
          <div class="bg-gradient-to-br from-emerald-700 to-emerald-900 text-white rounded-3xl p-7 shadow-xl">
            <div class="text-amber-300 text-xs uppercase tracking-[0.25em] font-bold mb-3">
              <i class="fa-solid fa-wallet mr-1"></i> Budget per Hari
            </div>
            <div class="font-display text-4xl font-extrabold mb-1">{tipsBudget.budgetPerDay}</div>
            <div class="text-emerald-200 text-sm mb-5">Backpacker friendly · 2026</div>
            <ul class="space-y-3">
              {tipsBudget.components.map((c) => (
                <li class="flex justify-between items-center text-sm border-b border-white/15 pb-2">
                  <span class="text-emerald-100">{c.item}</span>
                  <span class="font-bold whitespace-nowrap ml-3">{c.cost}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Best Time */}
          <div class="bg-white rounded-3xl p-7 shadow-md border border-stone-100">
            <div class="text-emerald-600 text-xs uppercase tracking-[0.25em] font-bold mb-3">
              <i class="fa-solid fa-calendar-check mr-1"></i> Waktu Terbaik
            </div>
            <h3 class="font-display text-2xl font-extrabold text-emerald-900 mb-5">Kapan Berangkat?</h3>
            <div class="space-y-4">
              {tipsBudget.bestTime.map((b) => (
                <div class="border-l-4 border-amber-400 pl-4">
                  <div class="font-bold text-emerald-900 text-sm">{b.period}</div>
                  <div class="text-stone-600 text-sm">{b.note}</div>
                </div>
              ))}
            </div>
            <div class="mt-6 pt-6 border-t border-stone-100">
              <div class="text-emerald-600 text-xs uppercase tracking-[0.25em] font-bold mb-3">
                <i class="fa-solid fa-train mr-1"></i> Akses Transportasi
              </div>
              {tipsBudget.transportHubs.map((t) => (
                <div class="text-sm mb-2">
                  <strong class="text-emerald-900">{t.name}</strong>
                  <div class="text-stone-600 text-xs">{t.note}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div class="bg-amber-50 border border-amber-200 rounded-3xl p-7">
            <div class="text-amber-700 text-xs uppercase tracking-[0.25em] font-bold mb-3">
              <i class="fa-solid fa-circle-info mr-1"></i> Tips Penting
            </div>
            <h3 class="font-display text-2xl font-extrabold text-emerald-900 mb-5">Sebelum Berangkat</h3>
            <ul class="space-y-3">
              {tipsBudget.tips.map((t, i) => (
                <li class="flex gap-3 text-sm text-stone-700">
                  <span class="flex-shrink-0 w-5 h-5 rounded-full bg-amber-400 text-white text-xs font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===== CTA Footer ===== */}
      <footer class="bg-gradient-to-br from-emerald-900 via-emerald-950 to-stone-900 text-white py-16 px-6">
        <div class="max-w-5xl mx-auto text-center">
          <div class="text-5xl mb-4">🌄</div>
          <h2 class="font-display text-3xl md:text-5xl font-extrabold mb-4">
            Mlaku-mlaku Bareng,<br/>
            <span class="text-amber-300 italic">Inyong Lan Rika!</span>
          </h2>
          <p class="text-emerald-100 max-w-2xl mx-auto mb-8">
            Selamat berpetualang di tanah Wong Ngapak — miniatur Indonesia dalam radius berkendara 4–5 jam.
          </p>
          <div class="flex flex-wrap justify-center gap-3 mb-10">
            {['Banjarnegara', 'Purbalingga', 'Banyumas', 'Cilacap', 'Kebumen'].map((r) => (
              <span class="bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm font-medium">{r}</span>
            ))}
          </div>
          <div class="text-xs text-emerald-300/70 border-t border-white/10 pt-6 max-w-3xl mx-auto">
            Disusun berdasarkan deep research report 2026 dari sumber resmi pemerintah daerah, Tripadvisor, Traveloka, Kompas, dan platform pariwisata terkemuka.
            <br />© 2026 Wisata Barlingmascakeb · Built with <i class="fa-solid fa-heart text-amber-300"></i> on Cloudflare Pages
          </div>
        </div>
      </footer>

      {/* ===== Modal ===== */}
      <div id="destModal" class="hidden fixed inset-0 z-50 modal-backdrop items-center justify-center p-4">
        <div id="destModalContent" class="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
          {/* dynamic content */}
        </div>
      </div>
    </>
  )
})

export default app
