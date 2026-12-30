import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, X } from 'lucide-react';
import { Link } from 'wouter';
import { Bow } from '@/components/bow';
import { useQuickView } from '@/components/quick-view';
import { ShareActions } from '@/components/share-actions';
import { toggleFavourite, useFavourites } from '@/hooks/use-favourites';
import { findTreat, img, siteLink, type Treat } from '@/lib/collection';

export function FavouritesDrawer({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const ids = useFavourites();
  const quickView = useQuickView();
  const items = ids.map(findTreat).filter((item): item is Treat => !!item);
  const text = `My Sugar Cravings shortlist\n\n${items.map((i) => `${i.name}: ${i.short}\n${siteLink(`/collection?cake=${i.id}`)}`).join('\n\n')}\n\nWhich one would you choose?`;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="veil fixed inset-0 z-50 bg-zobo/75" />
        <Dialog.Content className="drawer-in fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col bg-guava text-ink outline-none" data-testid="drawer-favourites">
          <header className="flex items-start justify-between gap-4 px-6 pb-5 pt-6 md:px-8">
            <div>
              <Dialog.Title className="font-display text-5xl leading-none text-zobo">Your shortlist</Dialog.Title>
              <Dialog.Description className="mt-3">Kept on this device, ready for your next visit.</Dialog.Description>
            </div>
            <Dialog.Close className="grid size-12 shrink-0 place-items-center rounded-full bg-zobo text-sugar transition-transform hover:rotate-90" aria-label="Close shortlist" data-testid="button-close-favourites"><X size={21} /></Dialog.Close>
          </header>
          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-8 pb-20 text-center">
              <Bow className="w-44" />
              <h3 className="mt-6 font-display text-3xl text-zobo">Nothing tucked away yet</h3>
              <p className="mt-3 max-w-xs">Tap the heart on any cake and it will be here when you come back.</p>
              <Link href="/collection" onClick={() => onOpenChange(false)} className="btn btn-red mt-7" data-testid="link-empty-favourites">Find a favourite <ArrowRight className="nudge" size={18} /></Link>
            </div>
          ) : (
            <>
              <ul className="flex-1 overflow-y-auto px-6 md:px-8">
                {items.map((item) => (
                  <li key={item.id} className="flex items-center gap-4 border-t border-zobo/20 py-4" data-testid={`row-favourite-${item.id}`}>
                    <button
                      type="button"
                      onClick={() => {
                        onOpenChange(false);
                        quickView.open(item.id, ids);
                      }}
                      className="group flex min-w-0 flex-1 items-center gap-4 rounded-xl text-left"
                      data-testid={`button-open-favourite-${item.id}`}
                    >
                      <span className="photo size-24 shrink-0 rounded-xl"><img src={img(item.id)} alt="" className="transition-transform duration-500 group-hover:scale-110" /></span>
                      <span>
                        <span className="block font-display text-2xl leading-tight">{item.name}</span>
                        <span className="text-sm">{item.short}</span>
                      </span>
                    </button>
                    <button type="button" onClick={() => toggleFavourite(item.id)} aria-label={`Remove ${item.name}`} className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-sugar" data-testid={`button-remove-favourite-${item.id}`}><X size={18} /></button>
                  </li>
                ))}
              </ul>
              <footer className="bg-zobo p-6 text-sugar md:px-8">
                <p className="mb-4 text-lg">Cannot choose? Ask someone with taste.</p>
                <ShareActions id="favourites" title="My Sugar Cravings shortlist" text={text} />
              </footer>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
