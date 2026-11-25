import { Link } from 'react-router-dom'

const imageCredits = [
  {
    title: 'South Indian meal on a banana leaf',
    author: 'Jose Varghese',
    source: 'https://wordpress.org/photos/photo/71268977c5/',
    license: 'https://creativecommons.org/publicdomain/zero/1.0/',
    licenseName: 'CC0',
  },
  {
    title: 'Port Blair, Andamans, Indian Dosa',
    author: 'Vyacheslav Argenberg',
    source: 'https://commons.wikimedia.org/w/index.php?curid=102248530',
    license: 'https://creativecommons.org/licenses/by/4.0/',
    licenseName: 'CC BY 4.0',
  },
  {
    title: 'Kapaleeshwarar Temple, Mylapore, Chennai, India',
    author: 'N. Vivekananthamoorthy',
    source: 'https://commons.wikimedia.org/wiki/File:Kapaleeshwarar_Temple,_Mylapore,_Chennai,_India.jpg',
    license: 'https://creativecommons.org/licenses/by/4.0/',
    licenseName: 'CC BY 4.0',
  },
  {
    title: 'Gopurams of Kapaleeshwarar Temple, Mylapore, Chennai, Tamil Nadu, India (2012)',
    author: 'H. Grobe',
    source: 'https://commons.wikimedia.org/wiki/File:Gopurams_of_Kapaleeshwarar_Temple,_Mylapore,_Chennai,_Tamil_Nadu,_India_(2012).jpg',
    license: 'https://creativecommons.org/licenses/by/3.0/',
    licenseName: 'CC BY 3.0',
  },
]

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-stone-300/40 bg-[#161210] text-stone-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-700 text-white ring-2 ring-brand-100/20">
              <span className="font-display text-base font-extrabold italic tracking-tight">SV</span>
            </span>
            <span className="leading-tight">
              <span className="block font-display text-xl font-bold tracking-tight text-white">Hotel Sri Vari</span>
              <span className="block text-xs font-semibold tracking-wide text-brand-300">South Indian food ordering</span>
            </span>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-6 text-stone-400">
            Browse the menu by service time, check delivery availability for your area, and review the order total before checkout.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="font-display text-base font-bold text-white">Explore</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link to="/menu" className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300">
                Menu and service times
              </Link>
            </li>
            <li>
              <Link to="/login" className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300">
                Staff sign-in
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-stone-800 px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-sm font-bold text-white">Image credits</h2>
          <p className="mt-2 text-xs leading-5 text-stone-400">
            Food images are illustrative and are not photographs of Hotel Sri Vari dishes. Temple photographs show Mylapore landmarks, not the restaurant.
          </p>
          <ul className="mt-4 grid gap-x-8 gap-y-3 text-xs leading-5 text-stone-400 md:grid-cols-2">
            {imageCredits.map((credit) => (
              <li key={credit.title}>
                <a href={credit.source} target="_blank" rel="noreferrer" className="font-semibold text-stone-300 underline decoration-stone-600 underline-offset-2 hover:text-white">
                  {credit.title}
                </a>
                {' '}by {credit.author},{' '}
                <a href={credit.license} target="_blank" rel="noreferrer" className="underline decoration-stone-600 underline-offset-2 hover:text-white">
                  {credit.licenseName}
                </a>
                .
              </li>
            ))}
          </ul>
          <p className="mt-8 border-t border-stone-800 pt-5 text-xs text-stone-500">
            © {new Date().getFullYear()} Hotel Sri Vari
          </p>
        </div>
      </div>
    </footer>
  )
}
