import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import { usePageMeta } from '@/hooks/use-page-title';
import { img } from '@/lib/collection';

export default function NotFound() {
  usePageMeta('Only crumbs here | Sugar Cravings', 'This page could not be found. Head back to the Sugar Cravings collection.');
  return (
    <section className="grid min-h-[80dvh] bg-guava text-zobo md:grid-cols-2">
      <div className="flex flex-col items-start justify-center px-5 py-16 md:px-16">
        <h1 className="font-display text-[clamp(3.6rem,8vw,8rem)] leading-[0.9]">Only crumbs here.</h1>
        <p className="mt-5 max-w-sm text-lg">This page has gone, but there is plenty of cake left.</p>
        <Link href="/collection" className="btn btn-red mt-8" data-testid="link-not-found-collection">Back to the cakes <ArrowRight className="nudge" size={18} /></Link>
      </div>
      <div className="photo min-h-80"><img src={img('doughnuts')} alt="A stack of glazed doughnuts" /></div>
    </section>
  );
}
