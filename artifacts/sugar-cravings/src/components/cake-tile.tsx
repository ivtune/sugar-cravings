import { useState, type CSSProperties } from 'react';
import { Heart, Plus } from 'lucide-react';
import { useFavourites, toggleFavourite } from '@/hooks/use-favourites';
import { useQuickView } from '@/components/quick-view';
import { useToast } from '@/hooks/use-toast';
import { img, type Treat } from '@/lib/collection';

export function HeartButton({ item, className = '' }: { item: Treat; className?: string }) {
  const saved = useFavourites().includes(item.id);
  const [popped, setPopped] = useState(false);
  const { toast } = useToast();
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${item.name} from saved` : `Save ${item.name}`}
      onClick={() => {
        const now = toggleFavourite(item.id);
        setPopped(now);
        toast({
          title: now ? `${item.name} saved` : `${item.name} removed`,
          description: now ? 'It will be waiting here on this device.' : undefined,
        });
      }}
      className={`relative grid size-12 place-items-center rounded-full bg-sugar text-hibiscus transition-transform duration-300 hover:scale-110 active:scale-90 ${popped && saved ? 'heart-pop' : ''} ${className}`}
      data-testid={`button-favourite-${item.id}`}
    >
      <Heart size={21} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
      {popped && saved && [0, 60, 120, 180, 240, 300].map((r) => (
        <span key={r} className="sprinkle" style={{ '--r': `${r}deg` } as CSSProperties} />
      ))}
    </button>
  );
}

export function CakeTile({ item, overlay = false, className = '', list }: { item: Treat; overlay?: boolean; className?: string; list?: string[] }) {
  const { open } = useQuickView();
  return (
    <article className={`group relative flex min-h-0 flex-col ${className}`} data-testid={`card-cake-${item.id}`}>
      <button
        type="button"
        onClick={() => open(item.id, list)}
        aria-label={`Quick view: ${item.name}`}
        className={`flex min-h-0 flex-1 flex-col text-left ${overlay ? '' : 'rounded-2xl'}`}
        data-testid={`button-quick-view-${item.id}`}
      >
        <span className={`photo relative block min-h-0 w-full flex-1 ${overlay ? '' : 'rounded-2xl'}`}>
          <img src={img(item.id)} alt={item.alt} loading="lazy" className="absolute inset-0 transition-transform duration-1000 ease-ribbon group-hover:scale-[1.06]" />
          {overlay && <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-zobo/95 to-transparent" />}
          <span className="absolute bottom-4 right-4 hidden items-center gap-1.5 rounded-full bg-agbalumo px-4 py-2.5 text-sm font-bold text-ink opacity-0 transition duration-300 ease-ribbon group-focus-within:opacity-100 group-hover:opacity-100 md:flex md:translate-y-2 md:group-hover:translate-y-0">
            <Plus size={16} aria-hidden="true" /> Quick view
          </span>
        </span>
        <span className={overlay ? 'pointer-events-none absolute inset-x-5 bottom-5 text-sugar md:inset-x-8 md:bottom-7 md:pr-32' : 'block w-full pt-3'}>
          <span className={`block font-display leading-none ${overlay ? 'text-[clamp(1.9rem,3.4vw,3.4rem)]' : 'text-xl md:text-2xl'}`}>{item.name}</span>
          <span className={`mt-1.5 block leading-snug ${overlay ? 'text-guava' : 'text-sm text-muted-foreground md:text-base'}`}>{item.short}</span>
        </span>
      </button>
      <HeartButton item={item} className="!absolute right-3 top-3" />
    </article>
  );
}
