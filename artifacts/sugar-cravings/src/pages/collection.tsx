import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { Link, useSearch } from 'wouter';
import { Bow } from '@/components/bow';
import { CakeTile } from '@/components/cake-tile';
import { useQuickView } from '@/components/quick-view';
import { usePageMeta } from '@/hooks/use-page-title';
import { collection, findTreat, flavourById, img, occasionName, occasions } from '@/lib/collection';

const kinds = [
  { id: '', label: 'Everything' },
  { id: 'cake', label: 'Cakes' },
  { id: 'treat', label: 'Treats' },
];

export default function Collection() {
  usePageMeta('Cakes and treats to crave | Sugar Cravings', 'Search celebration cakes and sweet treats by occasion, flavour or mood, then save the ones you love.');
  const search = useSearch();
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const [query, setQuery] = useState(params.get('q') ?? '');
  const [occasion, setOccasion] = useState(params.get('occasion') ?? '');
  const [kind, setKind] = useState(params.get('kind') ?? '');
  const { open } = useQuickView();
  const linkedCake = params.get('cake');

  useEffect(() => {
    if (findTreat(linkedCake)) open(linkedCake!);
  }, [linkedCake, open]);

  useEffect(() => {
    const next = new URLSearchParams();
    if (query.trim()) next.set('q', query.trim());
    if (occasion) next.set('occasion', occasion);
    if (kind) next.set('kind', kind);
    const suffix = next.toString();
    window.history.replaceState(window.history.state, '', `${window.location.pathname}${suffix ? `?${suffix}` : ''}`);
  }, [query, occasion, kind]);

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return collection.filter((item) => {
      if (occasion && !item.occasions.some((o) => o === occasion)) return false;
      if (kind && item.kind !== kind) return false;
      const text = [item.name, item.short, item.description, item.tags, item.kind, ...item.occasions.map(occasionName), ...item.flavours.map((f) => flavourById(f)?.name)].join(' ').toLowerCase();
      return words.every((word) => text.includes(word) || (word.length > 3 && text.includes(word.replace(/s$/, ''))));
    });
  }, [query, occasion, kind]);

  const clear = () => {
    setQuery('');
    setOccasion('');
    setKind('');
  };
  const filtered = !!(query || occasion || kind);
  const ids = results.map((r) => r.id);

  return (
    <>
      <section className="bg-guava px-5 pb-8 pt-12 text-zobo md:px-10 md:pb-10 md:pt-20">
        <div className="mx-auto max-w-[95rem]">
          <h1 className="font-display text-[clamp(3.4rem,8.5vw,8.5rem)] leading-[0.9]">I am craving</h1>
          <div className="relative mt-3 border-b-[3px] border-zobo">
            <label htmlFor="collection-search" className="sr-only">Search cakes and treats</label>
            <input id="collection-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="something chocolate" autoComplete="off" className="w-full bg-transparent py-2 pr-16 font-display text-[clamp(2rem,6.4vw,6.4rem)] leading-tight text-hibiscus outline-none placeholder:text-hibiscus/65" data-testid="input-search-collection" />
            {query ? (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-0 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-zobo text-sugar" data-testid="button-clear-search"><X size={22} /></button>
            ) : (
              <Search size={32} className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2" aria-hidden="true" />
            )}
          </div>
          <div className="hide-scroll -mx-5 mt-7 flex gap-2 overflow-x-auto px-5 py-1 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Filter by occasion">
            {occasions.map((o) => (
              <button key={o.id} type="button" aria-pressed={occasion === o.id} onClick={() => setOccasion(occasion === o.id ? '' : o.id)} className={`min-h-11 shrink-0 rounded-full px-5 font-semibold transition-colors ${occasion === o.id ? 'bg-hibiscus text-sugar' : 'bg-sugar hover:bg-agbalumo hover:text-ink'}`} data-testid={`button-filter-${o.id}`}>{o.name}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[100rem] px-5 pb-24 pt-8 md:px-10" aria-label="Collection">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-6" role="group" aria-label="Filter by type">
            {kinds.map((k) => (
              <button key={k.id} type="button" aria-pressed={kind === k.id} onClick={() => setKind(k.id)} className={`min-h-11 text-lg font-bold ${kind === k.id ? 'text-hibiscus' : 'text-muted-foreground hover:text-hibiscus'}`} data-testid={`button-kind-${k.id || 'all'}`}><span className={kind === k.id ? 'ribbon-link' : ''}>{k.label}</span></button>
            ))}
          </div>
          <div className="flex items-center gap-5">
            <p aria-live="polite" data-testid="text-result-count">{results.length} to crave</p>
            {filtered && <button type="button" onClick={clear} className="ribbon-link font-bold text-hibiscus" data-testid="button-clear-filters">Clear all</button>}
          </div>
        </div>

        {results.length > 0 ? (
          <div className="grid auto-rows-[17.5rem] grid-flow-dense grid-cols-2 gap-x-4 gap-y-7 md:auto-rows-[25rem] md:gap-x-6 md:gap-y-9 lg:grid-cols-4">
            {results.map((item) => <CakeTile key={item.id} item={item} list={ids} className={`swap-in ${item.feature ? 'col-span-2 md:row-span-2' : ''}`} />)}
          </div>
        ) : (
          <div className="flex flex-col items-center rounded-3xl bg-guava px-6 py-16 text-center text-zobo" data-testid="status-empty-collection">
            <Bow className="w-36" />
            <h2 className="mt-6 max-w-xl font-display text-4xl leading-tight md:text-5xl">Not in the box. Yet.</h2>
            <p className="mt-3 max-w-md text-lg">Loosen the search, or turn that craving into a cake of your own.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={clear} className="btn btn-red" data-testid="button-reset-collection">Show everything</button>
              <Link href="/planner" className="btn btn-line" data-testid="link-empty-planner">Plan a cake</Link>
            </div>
          </div>
        )}
      </section>

      <section className="grid bg-hibiscus text-sugar md:grid-cols-2">
        <div className="photo h-80 md:h-[36rem]"><img src={img('piping')} alt="A pastry chef piping ruffles of blush buttercream" loading="lazy" className="drift" /></div>
        <div className="flex flex-col items-start justify-center px-5 py-16 md:px-16">
          <h2 className="font-display text-[clamp(3rem,5.6vw,5.6rem)] leading-[0.94]">Got one in your head?</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-guava">Choose the shape, the flavour and the words. Watch it come together as you go.</p>
          <Link href="/planner" className="btn btn-orange mt-8" data-testid="link-collection-planner">Plan a cake <ArrowRight className="nudge" size={18} /></Link>
        </div>
      </section>
    </>
  );
}
