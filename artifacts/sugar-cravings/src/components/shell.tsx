import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { CakeSlice, Heart, House, PencilLine } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { Bow } from '@/components/bow';
import { FavouritesDrawer } from '@/components/favourites-drawer';
import { useFavourites } from '@/hooks/use-favourites';

const DrawerContext = createContext<() => void>(() => undefined);
export const useOpenFavourites = () => useContext(DrawerContext);

const links = [
  { href: '/', label: 'Home', icon: House },
  { href: '/collection', label: 'Collection', icon: CakeSlice },
  { href: '/planner', label: 'Plan a cake', icon: PencilLine },
];

export function Shell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [drawer, setDrawer] = useState(false);
  const count = useFavourites().length;
  const openDrawer = useMemo(() => () => setDrawer(true), []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location]);

  return (
    <DrawerContext.Provider value={openDrawer}>
      <a href="#main" className="btn btn-orange fixed left-4 top-3 z-[60] -translate-y-24 focus:translate-y-0" data-testid="link-skip">Skip to content</a>
      <header className="sticky top-0 z-40 bg-zobo text-guava">
        <div className="mx-auto flex h-16 max-w-[100rem] items-center justify-between px-5 md:h-20 md:px-10">
          <Link href="/" className="flex items-center gap-2.5 font-display text-2xl leading-none text-sugar md:text-3xl" aria-label="Sugar Cravings, home" data-testid="link-home">
            <Bow className="w-10 md:w-12" /> Sugar Cravings
          </Link>
          <nav className="hidden items-center gap-9 font-semibold md:flex" aria-label="Main">
            {links.slice(1).map(({ href, label }) => (
              <Link key={href} href={href} aria-current={location === href ? 'page' : undefined} className={`py-2 transition-colors hover:text-agbalumo ${location === href ? 'text-agbalumo' : ''}`} data-testid={`link-nav-${label.toLowerCase().replace(/ /g, '-')}`}>{label}</Link>
            ))}
            <button type="button" onClick={openDrawer} className="btn btn-line !min-h-11 !py-2" data-testid="button-open-favourites">
              <Heart size={18} fill={count ? 'currentColor' : 'none'} aria-hidden="true" /> Saved{count > 0 && <span data-testid="text-favourite-count">{count}</span>}
            </button>
          </nav>
        </div>
      </header>

      <main id="main" key={location} className="page-in">{children}</main>

      <footer className="overflow-hidden bg-zobo pb-24 text-guava md:pb-0">
        <div className="mx-auto flex max-w-[100rem] flex-col justify-between gap-8 px-5 pt-16 md:flex-row md:items-end md:px-10 md:pt-24">
          <p className="max-w-md text-xl leading-relaxed">Nigerian cakes and confectionery for the people who make you want to make a fuss.</p>
          <nav className="flex flex-wrap gap-x-8 gap-y-3 font-semibold" aria-label="Footer">
            {links.slice(1).map(({ href, label }) => (
              <Link key={href} href={href} className="ribbon-link hover:text-agbalumo" data-testid={`link-footer-${label.toLowerCase().replace(/ /g, '-')}`}>{label}</Link>
            ))}
            <button type="button" onClick={openDrawer} className="ribbon-link hover:text-agbalumo" data-testid="button-footer-favourites">Your shortlist</button>
          </nav>
        </div>
        <p className="mt-10 whitespace-nowrap text-center font-display text-[14.2vw] leading-[0.95] text-hibiscus md:-mb-[1.5vw]" aria-hidden="true">Sugar Cravings</p>
      </footer>

      <nav className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-4 rounded-2xl bg-ink p-1.5 text-guava shadow-[0_10px_30px_rgb(54_8_25/0.35)] md:hidden" aria-label="Mobile">
        {links.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} aria-current={location === href ? 'page' : undefined} className={`flex min-h-13 flex-col items-center justify-center gap-1 rounded-xl text-xs font-semibold ${location === href ? 'bg-agbalumo text-ink' : ''}`} data-testid={`link-mobile-${label.toLowerCase().replace(/ /g, '-')}`}>
            <Icon size={19} aria-hidden="true" />{label}
          </Link>
        ))}
        <button type="button" onClick={openDrawer} className="flex min-h-13 flex-col items-center justify-center gap-1 rounded-xl text-xs font-semibold" data-testid="button-mobile-favourites">
          <Heart size={19} fill={count ? 'currentColor' : 'none'} aria-hidden="true" />Saved{count > 0 ? ` (${count})` : ''}
        </button>
      </nav>
      <FavouritesDrawer open={drawer} onOpenChange={setDrawer} />
    </DrawerContext.Provider>
  );
}
