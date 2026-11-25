import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import api, { seedMenu } from '../lib/api'
import MenuItemCard from '../components/MenuItemCard'
import { useCart } from '../context/CartContext'
import { getNextServiceCategory } from '../lib/serviceHours'

const TABS = [
  {
    id: 'morning',
    label: 'Morning Tiffin',
    time: '6:30 AM – 11:00 AM',
    subtitle: 'Idlis, Dosas & Filter Kaapi',
  },
  {
    id: 'afternoon',
    label: 'Afternoon Feast',
    time: '12:00 PM – 3:30 PM',
    subtitle: 'Saapadu & Biryani',
  },
  {
    id: 'dinner',
    label: 'Night Tiffin',
    time: '7:00 PM – 10:30 PM',
    subtitle: 'Parottas & Chettinad Specials',
  },
]

export default function Menu() {
  const { activeCategory } = useCart()
  const [params, setParams] = useSearchParams()
  const initial = TABS.some((t) => t.id === params.get('slot'))
    ? params.get('slot')
    : activeCategory || getNextServiceCategory()
  const [active, setActive] = useState(initial)
  
  // Instant hydration from bundled seedMenu — zero loading lockup or delay
  const [items, setItems] = useState(() => seedMenu.filter((i) => i.category === initial))
  const [error, setError] = useState('')
  const [offline, setOffline] = useState(false)
  const [query, setQuery] = useState('')
  const [diet, setDiet] = useState('all')

  useEffect(() => {
    let cancelled = false
    setError('')
    // Best effort background sync with server if available
    api
      .get('/menu', { params: { category: active } })
      .then((res) => {
        if (!cancelled && res.data && Array.isArray(res.data.items) && res.data.items.length > 0) {
          setItems(res.data.items)
        }
      })
      .catch(() => {
        if (!cancelled) setOffline(true)
      })
    return () => {
      cancelled = true
    }
  }, [active])

  const activeTab = useMemo(() => TABS.find((t) => t.id === active) || TABS[2], [active])
  const visibleItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return items.filter((item) => {
      const matchesQuery =
        !normalizedQuery ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery)
      const matchesDiet = diet === 'all' || (diet === 'veg' ? item.isVeg : !item.isVeg)
      return matchesQuery && matchesDiet
    })
  }, [diet, items, query])

  const pick = (id) => {
    if (id === active) return
    setActive(id)
    // Instant switch with zero delay
    setItems(seedMenu.filter((i) => i.category === id))
    setParams({ slot: id }, { replace: true })
  }

  const canOrderActiveTab = activeTab.id === activeCategory

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 lg:py-16">
      {/* Header */}
      <header className="text-center max-w-2xl mx-auto">
        <span className="chip bg-brand-100 text-brand-800 text-[10px] uppercase tracking-[0.2em] px-3.5 py-1">
          Daily Kitchen Menu
        </span>
        <h1 className="mt-3 font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-ink">
          South Indian favourites
        </h1>
        <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
          Choose from the morning, afternoon and dinner menus. Prices are sample values and should be confirmed by the restaurant before ordering.
        </p>
        {offline && (
          <p className="mx-auto mt-4 inline-block rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-stone-300">
            Menu preview is available. Sign-in and checkout need a live connection.
          </p>
        )}
      </header>

      {/* Double-Bezel Tab Selector */}
      <div className="mt-10 flex flex-col items-center">
        <div className="no-scrollbar flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full bg-stone-200/70 p-1.5 border border-stone-300/50 shadow-inner">
          {TABS.map((t) => {
            const isSel = active === t.id
            return (
              <button
                key={t.id}
                onClick={() => pick(t.id)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 ease-fluid ${
                  isSel
                    ? 'bg-brand-600 text-white shadow-pop'
                    : 'bg-transparent text-stone-700 hover:text-ink hover:bg-white/60'
                }`}
              >
                <span>{t.label}</span>
                <span
                  className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-tight ${
                    t.id === activeCategory
                      ? isSel
                        ? 'bg-emerald-500 text-white'
                        : 'bg-emerald-100 text-emerald-800'
                      : isSel
                      ? 'bg-white/20 text-white'
                      : 'bg-stone-300/60 text-stone-600'
                  }`}
                >
                  {t.id === activeCategory ? 'Order now' : 'Menu'}
                </span>
              </button>
            )
          })}
        </div>

        {/* Slot Time & Status Eyebrow */}
        <div className="mt-4 text-center">
          <p className="text-xs font-semibold text-stone-500 tracking-wide">
            {activeTab.label} Service · <span className="text-brand-700 font-bold tabular-nums">{activeTab.time}</span> ·{' '}
            {canOrderActiveTab ? (
              <span className="text-emerald-700 font-bold">Ordering is open</span>
            ) : (
              <span className="text-stone-500 font-medium">Ordering is closed for this meal</span>
            )}
          </p>
        </div>
      </div>

      {/* Service Status Notification Banner */}
      {!canOrderActiveTab ? (
        <div className="mt-6 mx-auto max-w-3xl rounded-2xl border border-stone-300/80 bg-stone-100/90 p-4 sm:p-5 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white border border-stone-200 text-xl shadow-inner">
                {activeTab.label.slice(0, 1)}
              </span>
              <div>
                <h2 className="text-sm font-bold text-ink flex items-center gap-2">
                  <span>{activeTab.label} menu</span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider bg-stone-200 text-stone-700 px-2 py-0.5 rounded-full">
                    Orders Closed
                  </span>
                </h2>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                  Orders for this meal are accepted during {activeTab.time}. You can still browse every dish and price now.
                </p>
              </div>
            </div>
            {activeCategory && active !== activeCategory && (
              <button
                onClick={() => pick(activeCategory)}
                className="shrink-0 rounded-full bg-brand-700 px-5 py-2.5 text-xs font-bold text-white hover:bg-brand-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                Order the open menu
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-6 mx-auto max-w-3xl rounded-2xl border border-emerald-300 bg-emerald-50/90 p-4 sm:p-5 shadow-sm">
          <div className="flex items-center gap-3 text-emerald-950">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 text-xl">
              ✓
            </span>
            <div>
              <h2 className="text-sm font-bold text-emerald-950 flex items-center gap-2">
                <span>{activeTab.label} ordering is open</span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded-full">
                  Accepting Orders
                </span>
              </h2>
              <p className="text-xs text-emerald-800 mt-0.5">
                Items in this meal slot can be added to your cart during these hours.
              </p>
            </div>
          </div>
        </div>
      )}

      <section className="mx-auto mt-10 max-w-5xl" aria-label="Find dishes">
        <label className="label" htmlFor="menu-search">Search this menu</label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="menu-search"
            className="input min-h-12 flex-1"
            type="search"
            placeholder="Search by dish or ingredient"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <div className="flex gap-2" role="group" aria-label="Filter by diet">
            {[
              ['all', 'All dishes'],
              ['veg', 'Vegetarian'],
              ['nonveg', 'Non-vegetarian'],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={diet === value}
                onClick={() => setDiet(value)}
                className={`min-h-12 rounded-full px-4 text-xs font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                  diet === value
                    ? 'bg-brand-700 text-white'
                    : 'bg-stone-200 text-stone-800 hover:bg-stone-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-3 text-sm text-stone-600" aria-live="polite">
          Showing {visibleItems.length} of {items.length} dishes
        </p>
      </section>

      {/* Error state */}
      {error && (
        <div className="mx-auto mt-8 max-w-lg rounded-2xl border border-red-200 bg-red-50 p-5 text-center text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Empty state */}
      {visibleItems.length === 0 && (
        <div className="mt-16 text-center py-12 rounded-3xl border border-dashed border-stone-300 bg-stone-50">
          <p className="text-stone-600 font-medium">No dishes match these filters. Try another search.</p>
        </div>
      )}

      {/* Items Grid — displays every dish with price */}
      {visibleItems.length > 0 && (
        <div key={active} className="mt-10 grid animate-fade-up gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleItems.map((item) => (
            <MenuItemCard key={item._id} item={item} />
          ))}
        </div>
      )}

      {/* Footnote banner */}
      <div className="mt-14 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 text-center text-xs text-amber-900 shadow-sm max-w-3xl mx-auto">
        Menu descriptions include the accompaniments served with each dish.
      </div>
    </div>
  )
}
