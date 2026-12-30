import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { useLocation } from 'wouter';
import { HeartButton } from '@/components/cake-tile';
import { ShareActions } from '@/components/share-actions';
import { collection, findTreat, flavourById, img, occasionName, siteLink } from '@/lib/collection';

interface QuickViewApi {
  open: (id: string, list?: string[]) => void;
}

const QuickViewContext = createContext<QuickViewApi | null>(null);

export function useQuickView() {
  const api = useContext(QuickViewContext);
  if (!api) throw new Error('useQuickView needs QuickViewProvider');
  return api;
}

export function QuickViewProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState<string | null>(null);
  const [list, setList] = useState<string[]>([]);
  const [, navigate] = useLocation();
  const open = useCallback((next: string, within?: string[]) => {
    setList(within && within.length > 0 ? within : collection.map((c) => c.id));
    setId(next);
  }, []);
  const api = useMemo(() => ({ open }), [open]);
  const item = findTreat(id);

  const step = (by: number) => {
    if (!id) return;
    const index = list.indexOf(id);
    setId(list[(index + by + list.length) % list.length]);
  };

  return (
    <QuickViewContext.Provider value={api}>
      {children}
      <Dialog.Root open={!!item} onOpenChange={(isOpen) => !isOpen && setId(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="veil fixed inset-0 z-50 bg-zobo/85" />
          {item && (
            <Dialog.Content
              className="dialog-in fixed inset-x-0 bottom-0 z-50 max-h-[94dvh] overflow-y-auto overscroll-contain rounded-t-3xl bg-sugar outline-none md:inset-6 md:m-auto md:grid md:h-fit md:max-h-[min(46rem,calc(100dvh-3rem))] md:max-w-6xl md:grid-cols-[1.15fr_1fr] md:overflow-hidden md:rounded-3xl"
              onKeyDown={(event) => {
                if (list.length < 2) return;
                if (event.key === 'ArrowRight') step(1);
                if (event.key === 'ArrowLeft') step(-1);
              }}
              data-testid={`dialog-quick-view-${item.id}`}
            >
              <div className="photo relative aspect-[5/4] md:aspect-auto md:min-h-[min(40rem,calc(100dvh-3rem))]">
                <img key={item.id} src={img(item.id)} alt={item.alt} className="swap-in absolute inset-0" />
                {list.length > 1 && (
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    <button type="button" onClick={() => step(-1)} aria-label="Previous design" className="grid size-12 place-items-center rounded-full bg-sugar text-zobo transition-transform hover:-translate-x-1" data-testid="button-previous-cake"><ArrowLeft size={20} /></button>
                    <button type="button" onClick={() => step(1)} aria-label="Next design" className="grid size-12 place-items-center rounded-full bg-sugar text-zobo transition-transform hover:translate-x-1" data-testid="button-next-cake"><ArrowRight size={20} /></button>
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-6 p-6 pb-10 md:overflow-y-auto md:p-10 md:pt-20">
                <div>
                  <Dialog.Title className="font-display text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95] text-hibiscus">{item.name}</Dialog.Title>
                  <Dialog.Description className="mt-4 text-lg leading-relaxed">{item.description}</Dialog.Description>
                </div>
                <dl className="grid gap-4 border-y border-border py-5">
                  <div>
                    <dt className="text-sm text-muted-foreground">Lovely for</dt>
                    <dd className="mt-0.5 font-semibold">{item.occasions.map(occasionName).join(', ')}</dd>
                  </div>
                  {item.flavours.length > 0 && (
                    <div>
                      <dt className="text-sm text-muted-foreground">Imagine it in</dt>
                      <dd className="mt-0.5 font-semibold">{item.flavours.map((f) => flavourById(f)?.name).join(', ')}</dd>
                    </div>
                  )}
                </dl>
                <div className="flex items-center gap-3">
                  {item.kind === 'cake' ? (
                    <button
                      type="button"
                      className="btn btn-red flex-1"
                      onClick={() => {
                        setId(null);
                        navigate(`/planner?cake=${item.id}`);
                      }}
                      data-testid={`button-personalise-${item.id}`}
                    >
                      Make it theirs <ArrowRight className="nudge" size={18} />
                    </button>
                  ) : (
                    <p className="flex-1 text-lg font-semibold leading-snug">Know someone who needs these? Send them over.</p>
                  )}
                  <HeartButton key={item.id} item={item} className="shrink-0 !bg-guava" />
                </div>
                <div>
                  {item.kind === 'cake' && <p className="mb-3 text-sm text-muted-foreground">Want a second opinion?</p>}
                  <ShareActions
                    key={item.id}
                    id={`view-${item.id}`}
                    title={`${item.name} by Sugar Cravings`}
                    text={`${item.name} by Sugar Cravings\n${item.short}.\n\n${siteLink(`/collection?cake=${item.id}`)}`}
                  />
                </div>
              </div>
              <Dialog.Close className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-zobo text-sugar transition-transform hover:rotate-90" aria-label="Close quick view" data-testid="button-close-quick-view">
                <X size={21} />
              </Dialog.Close>
            </Dialog.Content>
          )}
        </Dialog.Portal>
      </Dialog.Root>
    </QuickViewContext.Provider>
  );
}
