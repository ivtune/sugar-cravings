import { useState } from 'react';
import { ArrowRight, Heart } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { Bow } from '@/components/bow';
import { CakePreview } from '@/components/cake-preview';
import { CakeTile } from '@/components/cake-tile';
import { useQuickView } from '@/components/quick-view';
import { useOpenFavourites } from '@/components/shell';
import { useFavourites } from '@/hooks/use-favourites';
import { usePageMeta } from '@/hooks/use-page-title';
import { collection, findTreat, flavours, img, occasions } from '@/lib/collection';

const wall = ['midnight-drip', 'hibiscus-crown', 'coral-bead', 'strawberry-avalanche', 'owambe-gold'];
const wallLayout = [
  'h-[30rem] md:col-span-7 md:row-span-2 md:h-auto',
  'h-[22rem] md:col-span-5 md:h-auto',
  'h-[22rem] md:col-span-5 md:h-auto',
  'h-[22rem] md:col-span-5 md:h-auto',
  'h-[30rem] md:col-span-7 md:h-auto',
];
const plateSizes = ['md:w-[27%]', 'md:w-[19%]', 'md:w-[24%]', 'md:w-[17%]'];

function Hero() {
  return (
    <section className="relative overflow-hidden bg-zobo text-guava md:min-h-[min(54rem,calc(100dvh-5rem))]">
      <div className="hero-photo relative h-[52dvh] min-h-80 overflow-hidden md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[64%]">
        <img src={img('hero')} alt="A tall guava-pink cake with crimson glaze, strawberries and a slice cut out to show its layers" fetchPriority="high" className="hero-cake size-full object-cover object-center" />
        <div className="lid lid-l" />
        <div className="lid lid-r" />
        <Bow className="lid-bow" />
      </div>
      <div className="relative z-10 mx-auto flex max-w-[100rem] flex-col justify-center px-5 pb-14 md:min-h-[min(54rem,calc(100dvh-5rem))] md:px-10 md:pb-0">
        <div className="-mt-10 md:mt-0 md:w-[46%]">
          <h1 className="font-display text-[clamp(3.5rem,7.3vw,7.6rem)] leading-[0.9] text-guava">
            Someone you love is about to <span className="text-agbalumo">gasp.</span>
          </h1>
          <p className="mt-6 max-w-sm text-lg leading-relaxed md:text-xl">Big, beautiful celebration cakes from Nigeria. Pick the one that sounds like them.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/collection" className="btn btn-orange" data-testid="link-hero-collection">Choose their cake <ArrowRight className="nudge" size={18} /></Link>
            <Link href="/planner" className="btn btn-line" data-testid="link-hero-planner">Plan your own</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function WelcomeBack() {
  const saved = useFavourites();
  const openFavourites = useOpenFavourites();
  if (saved.length === 0) return null;
  return (
    <button type="button" onClick={openFavourites} className="flex w-full items-center justify-center gap-3 bg-agbalumo px-5 py-4 text-left font-bold text-ink transition-colors hover:bg-[#ff9a43]" data-testid="button-welcome-back">
      <Heart size={19} fill="currentColor" className="shrink-0" aria-hidden="true" />
      <span>{saved.length === 1 ? `${findTreat(saved[0])?.name} is on your shortlist` : `${saved.length} favourites on your shortlist`}</span>
      <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
    </button>
  );
}

function Occasions() {
  const [active, setActive] = useState(0);
  return (
    <section className="py-20 md:py-0" aria-labelledby="occasions-title">
      <div className="md:hidden">
        <h2 id="occasions-title" className="px-5 font-display text-6xl leading-[0.92] text-hibiscus">What are we celebrating?</h2>
        <div className="hide-scroll mt-9 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5">
          {occasions.map((o) => (
            <Link key={o.id} href={`/collection?occasion=${o.id}`} className="photo relative h-[27rem] w-[80vw] max-w-80 shrink-0 snap-start rounded-2xl text-sugar" data-testid={`link-occasion-mobile-${o.id}`}>
              <img src={img(o.image)} alt={o.alt} loading="lazy" className="absolute inset-0" />
              <span className="absolute inset-0 bg-gradient-to-t from-zobo via-zobo/20 via-45% to-transparent" />
              <span className="absolute inset-x-5 bottom-5"><span className="block font-display text-4xl">{o.name}</span><span className="mt-1.5 block leading-snug">{o.line}</span></span>
            </Link>
          ))}
        </div>
      </div>
      <div className="hidden min-h-[52rem] grid-cols-[1fr_1fr] md:grid">
        <div className="photo relative">
          {occasions.map((o, i) => (
            <img key={o.id} src={img(o.image)} alt={i === active ? o.alt : ''} aria-hidden={i !== active} loading="lazy" className={`absolute inset-0 transition duration-700 ease-ribbon ${i === active ? 'scale-100 opacity-100' : 'scale-110 opacity-0'}`} />
          ))}
          <p key={active} className="swap-in absolute bottom-8 left-8 max-w-sm rounded-2xl bg-zobo px-6 py-5 text-xl leading-snug text-sugar">{occasions[active].line}</p>
        </div>
        <div className="flex flex-col justify-center px-10 py-20 lg:px-20">
          <h2 className="mb-8 text-2xl font-semibold">What are we celebrating?</h2>
          <ul>
            {occasions.map((o, i) => (
              <li key={o.id} className="border-t border-hibiscus/25 last:border-b">
                <Link href={`/collection?occasion=${o.id}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} className={`flex items-center justify-between py-3 font-display text-[clamp(2.8rem,5vw,5.2rem)] leading-none transition-colors duration-300 ${i === active ? 'text-hibiscus' : 'text-[#c0647b]'}`} data-testid={`link-occasion-${o.id}`}>
                  <span className={`transition-transform duration-500 ease-ribbon ${i === active ? 'translate-x-3' : ''}`}>{o.name}</span>
                  <ArrowRight size={34} strokeWidth={1.7} className={`transition duration-500 ease-ribbon ${i === active ? 'opacity-100' : '-translate-x-5 opacity-0'}`} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Wall() {
  return (
    <section className="bg-guava" aria-labelledby="wall-title">
      <div className="mx-auto flex max-w-[100rem] flex-col gap-6 px-5 pb-10 pt-20 md:flex-row md:items-end md:justify-between md:px-10 md:pb-14 md:pt-28">
        <h2 id="wall-title" className="max-w-4xl font-display text-[clamp(3.4rem,8vw,8rem)] leading-[0.9] text-zobo">Go on, stare.</h2>
        <Link href="/collection" className="ribbon-link w-fit shrink-0 text-lg font-bold text-zobo" data-testid="link-wall-collection">See the whole collection</Link>
      </div>
      <div className="grid md:auto-rows-[26rem] md:grid-cols-12 lg:auto-rows-[32rem]">
        {wall.map((id, i) => <CakeTile key={id} item={findTreat(id)!} overlay list={wall} className={wallLayout[i]} />)}
      </div>
    </section>
  );
}

function Inside() {
  const [note, setNote] = useState(flavours[2].note);
  return (
    <section className="grid bg-hibiscus text-sugar md:grid-cols-[5fr_7fr]" aria-labelledby="inside-title">
      <div className="photo h-[26rem] !bg-zobo md:h-auto md:min-h-[50rem]">
        <img src={img('slice')} alt="A fork pulling through moist red velvet cake and thick cream" loading="lazy" className="drift" />
      </div>
      <div className="flex flex-col justify-center px-5 py-16 md:px-14 lg:px-20">
        <h2 id="inside-title" className="text-2xl font-semibold text-guava">And then you cut it.</h2>
        <ul className="mt-7 flex flex-wrap gap-x-[0.35em] font-display text-[clamp(3rem,6.4vw,6.8rem)] leading-[1.02]">
          {flavours.map((f, i) => (
            <li key={f.id}>
              <Link href={`/planner?flavour=${f.id}`} onMouseEnter={() => setNote(f.note)} onFocus={() => setNote(f.note)} className="transition-colors duration-200 hover:text-guava focus-visible:text-guava" data-testid={`link-flavour-${f.id}`}>{f.name}{i < flavours.length - 1 ? ',' : '.'}</Link>
            </li>
          ))}
        </ul>
        <p className="mt-9 hidden min-h-8 text-xl text-guava md:block"><span key={note} className="swap-in block">{note}.</span></p>
        <p className="mt-7 text-lg text-guava md:mt-3">Pick the flavour they would steal from your plate.</p>
      </div>
    </section>
  );
}

function Treats() {
  const { open } = useQuickView();
  const items = ['cupcakes', 'chin-chin', 'parfaits', 'doughnuts'].map((id) => findTreat(id)!);
  const allTreats = collection.filter((c) => c.kind === 'treat').map((c) => c.id);
  return (
    <section className="mx-auto max-w-[100rem] px-5 py-20 md:px-10 md:py-32" aria-labelledby="treats-title">
      <div className="md:flex md:items-end md:justify-between md:gap-10">
        <h2 id="treats-title" className="max-w-3xl font-display text-[clamp(3rem,6vw,6rem)] leading-[0.94] text-hibiscus">Small things, serious cravings.</h2>
        <p className="mt-5 max-w-xs text-lg leading-relaxed md:mb-2 md:mt-0">For the glove box, the office, or the drawer nobody else knows about.</p>
      </div>
      <div className="mt-12 grid grid-cols-2 items-start gap-x-4 gap-y-9 md:mt-16 md:flex md:items-end md:justify-between">
        {items.map((item, i) => (
          <button key={item.id} type="button" onClick={() => open(item.id, allTreats)} className={`group rounded-3xl text-center ${plateSizes[i]}`} data-testid={`button-treat-${item.id}`}>
            <span className="photo block aspect-square rounded-full"><img src={img(item.id)} alt={item.alt} loading="lazy" className="transition-transform duration-1000 ease-ribbon group-hover:rotate-6 group-hover:scale-110" /></span>
            <span className="mt-5 block font-display text-2xl leading-tight md:text-3xl">{item.name}</span>
            <span className="mt-1 block text-muted-foreground">{item.short}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function SayIt() {
  const [words, setWords] = useState('');
  const [, navigate] = useLocation();
  return (
    <section className="overflow-hidden bg-agbalumo text-ink" aria-labelledby="say-title">
      <div className="mx-auto grid max-w-[100rem] items-center gap-6 px-5 pt-20 md:grid-cols-2 md:px-10 md:py-20">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            navigate(`/planner${words.trim() ? `?inscription=${encodeURIComponent(words.trim())}` : ''}`);
          }}
        >
          <h2 id="say-title" className="font-display text-[clamp(3.4rem,7vw,7rem)] leading-[0.9] text-zobo">Say it in icing.</h2>
          <label htmlFor="say-words" className="mt-8 block text-xl">What should their cake say?</label>
          <input id="say-words" value={words} onChange={(event) => setWords(event.target.value)} maxLength={32} placeholder="Happy birthday, Mummy" autoComplete="off" className="mt-3 w-full max-w-xl border-b-[3px] border-zobo bg-transparent py-3 font-script text-4xl text-zobo outline-none placeholder:text-zobo/65 focus:border-sugar md:text-5xl" data-testid="input-home-inscription" />
          <button type="submit" className="btn btn-red mt-8" data-testid="button-continue-planner">Build the rest <ArrowRight className="nudge" size={18} /></button>
        </form>
        <div className="mx-auto w-full max-w-xl">
          <CakePreview size="two-tier" flavour="red-velvet" icing="guava" inscription={words || 'Happy birthday, Mummy'} className="w-full" />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  usePageMeta('Sugar Cravings | Showstopping celebration cakes, Nigeria', 'Showstopping Nigerian celebration cakes and sweet treats. Browse by occasion, save your favourites, and plan a cake for someone you love.');
  return (
    <>
      <Hero />
      <WelcomeBack />
      <Occasions />
      <Wall />
      <Inside />
      <Treats />
      <SayIt />
    </>
  );
}
