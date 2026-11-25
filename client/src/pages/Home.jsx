import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api, { seedMenu } from '../lib/api'
import MenuItemCard from '../components/MenuItemCard'

const serviceWindows = [
  { slot: 'morning', title: 'Morning Tiffin', time: '6:30 AM–11:00 AM', examples: 'Idli, dosa, pongal and filter coffee' },
  { slot: 'afternoon', title: 'Afternoon Feast', time: '12:00 PM–3:30 PM', examples: 'Meals, rice dishes and biryani' },
  { slot: 'dinner', title: 'Night Tiffin', time: '7:00 PM–10:30 PM', examples: 'Parotta, kurma and Chettinad dishes' },
]

export default function Home() {
  const [popular, setPopular] = useState(() => seedMenu.filter((item) => item.isPopular).slice(0, 6))
  const [offline, setOffline] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    api
      .get('/menu/popular')
      .then((res) => {
        if (Array.isArray(res.data?.items) && res.data.items.length > 0) {
          setPopular(res.data.items)
        }
      })
      .catch(() => setOffline(true))
  }, [])

  return (
    <div className="pb-20">
      {offline && (
        <p role="status" className="mx-auto mt-4 max-w-7xl px-4 text-sm text-stone-700 sm:px-6">
          Menu preview is available. Sign-in and checkout need a live connection.
        </p>
      )}

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="grid items-center gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:gap-10">
          <div className="py-5 sm:py-10">
            <h1 className="max-w-xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Meals from Mylapore.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-stone-700 sm:text-lg">
              South Indian tiffin, meals and dinner favourites. Choose your dishes, see your total, and follow your order online.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button onClick={() => navigate('/menu')} className="btn-island min-h-12">
                Browse the menu <span aria-hidden="true">→</span>
              </button>
              <a
                href="#service-hours"
                className="inline-flex min-h-12 items-center rounded-full px-5 text-sm font-semibold text-ink transition-colors hover:bg-stone-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                View meal times
              </a>
            </div>
            <p className="mt-7 max-w-lg text-sm leading-6 text-stone-600">
              Your first order gets 10% off. Delivery charges are shown before you place your order.
            </p>
          </div>
          <figure className="relative min-h-[320px] overflow-hidden bg-leaf-100 sm:min-h-[460px] lg:min-h-[560px]">
            <img
              src="/images/found/a-top-down-view-of-a-traditional.jpg"
              alt="A South Indian meal arranged on a banana leaf"
              className="absolute inset-0 h-full w-full object-cover [clip-path:ellipse(55%_47%_at_50%_50%)]"
            />
            <figcaption className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-ink">
              Illustrative meal photo, not from our kitchen
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3" aria-label="Ordering benefits">
        <div>
          <h2 className="font-display text-xl font-bold text-ink">Know the total first</h2>
          <p className="mt-2 text-base leading-6 text-stone-700">
            Delivery fees depend on your area, and the full bill is shown before checkout.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-ink">Follow your order</h2>
          <p className="mt-2 text-base leading-6 text-stone-700">
            Check each kitchen status from your account and see when your order is delivered.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-ink">Save on your first order</h2>
          <p className="mt-2 text-base leading-6 text-stone-700">
            The 10% first-order discount is applied automatically at checkout.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              A few menu favourites
            </h2>
            <p className="mt-3 max-w-xl text-base leading-6 text-stone-700">
              Browse by meal time, check dish descriptions and prices, then add items while that service is open.
            </p>
          </div>
          <Link to="/menu" className="btn-island-outline min-h-12 shrink-0">
            Explore the full menu <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((item) => (
            <MenuItemCard key={item._id} item={item} />
          ))}
        </div>
      </section>

      <section id="service-hours" className="bg-stone-200/70 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
                Three menus, set by the hour.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-7 text-stone-700">
                Each menu stays visible all day. Add items to your cart when its service window is open.
              </p>
              <figure className="mt-6">
                <img
                  src="/images/found/port-blair-andamans-indian-dosa.jpg"
                  alt="Illustrative South Indian dosa served with chutney"
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
                <figcaption className="mt-2 text-sm text-stone-600">Serving suggestion, not a Hotel Sri Vari dish photo.</figcaption>
              </figure>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {serviceWindows.map((window) => (
                <article key={window.slot} className="bg-white p-5">
                  <h3 className="font-display text-xl font-bold text-ink">{window.title}</h3>
                  <p className="mt-2 text-sm font-semibold text-brand-700">{window.time}</p>
                  <p className="mt-3 text-sm leading-6 text-stone-700">{window.examples}</p>
                  <Link
                    to={`/menu?slot=${window.slot}`}
                    className="mt-5 inline-flex min-h-10 items-center text-sm font-bold text-brand-700 hover:text-brand-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                  >
                    View this menu <span className="ml-2" aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:py-20">
        <div>
          <p className="text-base font-semibold text-brand-700">Mylapore, Chennai</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            A Mylapore landmark, in pictures.
          </h2>
          <p className="mt-4 text-base leading-7 text-stone-700">
            These photographs show Kapaleeshwarar Temple, not Hotel Sri Vari or its premises.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <figure className="sm:col-span-2">
            <img
              src="/images/found/kapaleeshwarar-temple-mylapore-chennai-india.jpg"
              alt="Kapaleeshwarar Temple and its tank in Mylapore, Chennai"
              loading="lazy"
              className="aspect-[16/8] w-full object-cover"
            />
            <figcaption className="mt-2 text-sm text-stone-700">
              Kapaleeshwarar Temple, Mylapore. Photograph by N. Vivekananthamoorthy.
            </figcaption>
          </figure>
          <figure className="sm:col-span-2">
            <img
              src="/images/found/gopurams-of-kapaleeshwarar-temple-mylapore-chennai-tamil.jpg"
              alt="Historic view of the Kapaleeshwarar Temple gopurams"
              loading="lazy"
              className="aspect-[16/8] w-full object-cover"
            />
            <figcaption className="mt-2 text-sm text-stone-700">
              Temple gopurams in 2012. Photograph by H. Grobe.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-4 bg-brand-900 px-6 py-12 text-white sm:mx-6 sm:px-12 lg:mx-auto lg:max-w-7xl lg:py-16">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Ready to choose your meal?</h2>
            <p className="mt-3 max-w-xl text-base leading-6 text-stone-100">
              Pick a service time, browse the dishes, and see your order total before checkout.
            </p>
          </div>
          <Link
            to="/menu"
            className="inline-flex min-h-12 shrink-0 items-center rounded-full bg-white px-6 text-sm font-bold text-ink transition-colors hover:bg-stone-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            View the menu <span className="ml-3" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
