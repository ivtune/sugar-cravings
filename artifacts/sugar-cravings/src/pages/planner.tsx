import { useEffect, useMemo } from 'react';
import { format, isValid, parseISO } from 'date-fns';
import { Check, RotateCcw, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link, useSearch } from 'wouter';
import { Bow } from '@/components/bow';
import { CakePreview } from '@/components/cake-preview';
import { ShareActions } from '@/components/share-actions';
import { usePageMeta } from '@/hooks/use-page-title';
import { useToast } from '@/hooks/use-toast';
import { findTreat, flavourById, flavours, icings, img, occasionName, occasions, siteLink, sizes, type SizeId } from '@/lib/collection';

const KEY = 'sugar-cravings:plan';

interface Plan {
  cake: string;
  recipient: string;
  occasion: string;
  size: SizeId | '';
  flavour: string;
  icing: string;
  inscription: string;
  date: string;
  notes: string;
}

const blank: Plan = { cake: '', recipient: '', occasion: '', size: '', flavour: '', icing: 'guava', inscription: '', date: '', notes: '' };

const today = () => format(new Date(), 'yyyy-MM-dd');

function initialPlan(search: string): Plan {
  let plan = { ...blank };
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    if (saved && typeof saved === 'object') {
      for (const key of Object.keys(blank) as (keyof Plan)[]) {
        const value = (saved as Record<string, unknown>)[key];
        if (typeof value === 'string') plan = { ...plan, [key]: value };
      }
    }
  } catch {
    // A damaged draft simply starts fresh.
  }
  const params = new URLSearchParams(search);
  const cake = findTreat(params.get('cake'));
  if (cake?.kind === 'cake') plan.cake = cake.id;
  if (flavourById(params.get('flavour') ?? '')) plan.flavour = params.get('flavour')!;
  if (params.get('inscription')) plan.inscription = params.get('inscription')!.slice(0, 32);
  if (!sizes.some((s) => s.id === plan.size)) plan.size = '';
  if (!flavourById(plan.flavour)) plan.flavour = '';
  if (!icings.some((i) => i.id === plan.icing)) plan.icing = 'guava';
  if (plan.date && plan.date < today()) plan.date = '';
  return plan;
}

function niceDate(value: string) {
  const date = parseISO(value);
  return isValid(date) ? format(date, 'EEEE, d MMMM yyyy') : '';
}

const field = 'w-full rounded-xl border-2 border-input bg-card px-4 py-3.5 text-lg outline-none transition-colors placeholder:text-muted-foreground focus:border-hibiscus';
const legend = 'font-display text-3xl leading-tight text-hibiscus md:text-4xl';

export default function Planner() {
  usePageMeta('Plan a cake for someone you love | Sugar Cravings', 'Choose a size, flavour, icing colour, inscription and date, then share your personalised cake enquiry.');
  const search = useSearch();
  const { toast } = useToast();
  const defaults = useMemo(() => initialPlan(search), [search]);
  const { register, watch, setValue, getValues, setError, setFocus, reset, clearErrors, formState: { errors } } = useForm<Plan>({ defaultValues: defaults });
  const plan = watch();
  const inspiration = findTreat(plan.cake);

  useEffect(() => reset(defaults), [defaults, reset]);

  useEffect(() => {
    const subscription = watch((value) => {
      try {
        localStorage.setItem(KEY, JSON.stringify(value));
      } catch {
        // The planner still works when storage is unavailable.
      }
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  const complete = !!plan.size && !!plan.flavour && plan.date >= today();
  const size = sizes.find((s) => s.id === plan.size);
  const flavour = flavourById(plan.flavour);
  const icing = icings.find((i) => i.id === plan.icing) ?? icings[0];

  const rows: [string, string][] = [
    ['For', plan.recipient.trim()],
    ['Occasion', plan.occasion ? occasionName(plan.occasion) : ''],
    ['Inspired by', inspiration?.name ?? ''],
    ['Size', size?.name ?? ''],
    ['Flavour', flavour?.name ?? ''],
    ['Icing', icing.name],
    ['Inscription', plan.inscription.trim()],
    ['Date', plan.date ? niceDate(plan.date) : ''],
    ['Notes', plan.notes.trim()],
  ];
  const text = [
    'Hello Sugar Cravings, I would like to ask about a cake.',
    '',
    ...rows.filter(([, value]) => value).map(([name, value]) => `${name}: ${value}`),
    ...(inspiration ? ['', siteLink(`/collection?cake=${inspiration.id}`)] : []),
    '',
    'Please let me know if this is possible, and the price. Thank you.',
  ].join('\n');

  const guard = () => {
    const values = getValues();
    clearErrors();
    const missing: ('size' | 'flavour' | 'date')[] = [];
    if (!values.size) {
      setError('size', { message: 'Pick a size so they know how big to dream.' });
      missing.push('size');
    }
    if (!values.flavour) {
      setError('flavour', { message: 'Pick a flavour. Go with your first craving.' });
      missing.push('flavour');
    }
    if (!values.date || values.date < today()) {
      setError('date', { message: values.date ? 'That day has passed. Choose one still to come.' : 'Choose the day you would like the cake.' });
      missing.push('date');
    }
    if (missing.length > 0) {
      setFocus(missing[0]);
      toast({ title: 'Almost ready to share', description: `Still needed: ${missing.join(', ')}.` });
      return false;
    }
    return true;
  };

  const startOver = () => {
    const before = getValues();
    reset(blank);
    try {
      localStorage.removeItem(KEY);
    } catch {
      // Nothing stored to remove.
    }
    toast({
      title: 'Fresh plate',
      description: 'Your plan has been cleared.',
      action: (
        <button type="button" onClick={() => { reset(before); try { localStorage.setItem(KEY, JSON.stringify(before)); } catch { /* storage unavailable */ } }} className="ribbon-link shrink-0 font-bold" data-testid="button-undo-clear">Undo</button>
      ),
    });
  };

  return (
    <div className="md:grid md:grid-cols-2">
      <div className="sticky top-16 z-20 h-[32dvh] min-h-56 overflow-hidden bg-guava md:top-20 md:h-[calc(100dvh-5rem)]">
        <CakePreview size={plan.size} flavour={plan.flavour} icing={plan.icing} inscription={plan.inscription} className="mx-auto size-full p-2 md:p-10" />
      </div>

      <div className="px-5 pb-20 pt-10 md:px-12 md:py-16 lg:px-20">
        <h1 className="font-display text-[clamp(3.2rem,6vw,6rem)] leading-[0.92] text-zobo">Make it so them.</h1>
        <p className="mt-4 max-w-md text-lg leading-relaxed">Build the idea here, then send it to anyone you like. Your choices stay on this device as you go.</p>

        <form className="mt-10 space-y-12" onSubmit={(event) => event.preventDefault()} noValidate>
          {inspiration && (
            <div className="flex items-center gap-4 rounded-2xl bg-guava p-3" data-testid="status-inspiration">
              <img src={img(inspiration.id)} alt="" className="size-20 rounded-xl object-cover" />
              <p className="flex-1 leading-snug">Inspired by<br /><span className="font-display text-2xl">{inspiration.name}</span></p>
              <button type="button" onClick={() => setValue('cake', '')} aria-label={`Remove ${inspiration.name} as inspiration`} className="grid size-11 place-items-center rounded-full hover:bg-sugar" data-testid="button-remove-inspiration"><X size={19} /></button>
            </div>
          )}

          <fieldset>
            <legend className={legend}>Who is the lucky one?</legend>
            <div className="mt-5 grid gap-5 lg:grid-cols-2">
              <label className="font-semibold">Their name
                <input {...register('recipient')} maxLength={60} autoComplete="off" className={`${field} mt-2 font-normal`} data-testid="input-recipient" />
              </label>
              <label className="font-semibold">The occasion
                <select {...register('occasion')} className={`${field} mt-2 font-normal`} data-testid="select-occasion">
                  <option value="">Choose one</option>
                  {occasions.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
                </select>
              </label>
            </div>
          </fieldset>

          <fieldset aria-describedby={errors.size ? 'size-error' : undefined}>
            <legend className={legend}>How big a moment?</legend>
            <div className="mt-5 divide-y divide-border border-y border-border">
              {sizes.map((s) => (
                <label key={s.id} className="group flex items-center gap-4 py-4 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-agbalumo">
                  <input type="radio" value={s.id} {...register('size', { onChange: () => clearErrors('size') })} className="peer sr-only" data-testid={`radio-size-${s.id}`} />
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-input text-transparent transition-colors peer-checked:border-hibiscus peer-checked:bg-hibiscus peer-checked:text-sugar"><Check size={18} strokeWidth={3} aria-hidden="true" /></span>
                  <span className="transition-transform duration-300 ease-ribbon group-hover:translate-x-1"><span className="block text-xl font-bold">{s.name}</span><span className="text-muted-foreground">{s.note}</span></span>
                </label>
              ))}
            </div>
            {errors.size && <p id="size-error" role="alert" className="mt-3 font-semibold text-destructive">{errors.size.message}</p>}
          </fieldset>

          <fieldset aria-describedby={errors.flavour ? 'flavour-error' : undefined}>
            <legend className={legend}>What is inside?</legend>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {flavours.map((f) => (
                <label key={f.id} className="flex items-center gap-3 rounded-xl border-2 border-transparent bg-guava/55 p-2.5 transition-colors hover:bg-guava has-[:checked]:border-hibiscus has-[:checked]:bg-guava has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-agbalumo">
                  <input type="radio" value={f.id} {...register('flavour', { onChange: () => clearErrors('flavour') })} className="sr-only" data-testid={`radio-flavour-${f.id}`} />
                  <span className="size-11 shrink-0 rounded-lg" style={{ background: `linear-gradient(${f.sponge} 0 28%, ${f.cream} 28% 40%, ${f.sponge} 40% 62%, ${f.cream} 62% 74%, ${f.sponge} 74%)` }} />
                  <span className="font-bold leading-tight">{f.name}</span>
                </label>
              ))}
            </div>
            <p className="mt-3 min-h-6 text-muted-foreground" aria-live="polite">{flavour ? `${flavour.note}.` : ''}</p>
            {errors.flavour && <p id="flavour-error" role="alert" className="font-semibold text-destructive">{errors.flavour.message}</p>}
          </fieldset>

          <fieldset>
            <legend className={legend}>Dress it in</legend>
            <div className="mt-5 flex flex-wrap gap-3">
              {icings.map((i) => (
                <label key={i.id} title={i.name} className="relative">
                  <input type="radio" value={i.id} {...register('icing')} className="peer sr-only" data-testid={`radio-icing-${i.id}`} />
                  <span className="grid size-13 place-items-center rounded-full border border-zobo/25 text-transparent ring-hibiscus ring-offset-4 ring-offset-sugar transition-transform hover:scale-105 peer-checked:ring-3 peer-focus-visible:ring-3 peer-focus-visible:ring-agbalumo" style={{ backgroundColor: i.color }}><span className="sr-only">{i.name}</span></span>
                </label>
              ))}
            </div>
            <p className="mt-4 font-semibold">{icing.name}</p>
          </fieldset>

          <div>
            <label htmlFor="inscription" className={legend}>Put it in icing</label>
            <input id="inscription" {...register('inscription')} maxLength={32} placeholder="Happy birthday, Mummy" autoComplete="off" aria-describedby="inscription-count" className={`${field} mt-5 !font-script !text-3xl`} data-testid="input-inscription" />
            <p id="inscription-count" className="mt-2 text-sm text-muted-foreground">{32 - plan.inscription.length} characters left. Short and sweet reads best.</p>
          </div>

          <div>
            <label htmlFor="date" className={legend}>When is the big day?</label>
            <input id="date" type="date" min={today()} {...register('date', { onChange: () => clearErrors('date') })} aria-invalid={!!errors.date} aria-describedby={errors.date ? 'date-error' : undefined} className={`${field} mt-5 min-h-14`} data-testid="input-date" />
            {errors.date && <p id="date-error" role="alert" className="mt-3 font-semibold text-destructive">{errors.date.message}</p>}
          </div>

          <div>
            <label htmlFor="notes" className={legend}>Anything else?</label>
            <textarea id="notes" {...register('notes')} rows={3} maxLength={400} placeholder="Family colours, a favourite flower, allergies to ask about" className={`${field} mt-5 resize-y`} data-testid="input-notes" />
          </div>
        </form>

        <section className="relative mt-20 rounded-3xl bg-zobo px-6 pb-7 pt-16 text-sugar md:px-9 md:pb-9" aria-labelledby="summary-title">
          <span className={`absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 origin-top bg-hibiscus transition-transform duration-700 ease-ribbon ${complete ? 'scale-y-100' : 'scale-y-0'}`} aria-hidden="true" />
          <Bow className={`bow absolute -top-14 left-1/2 w-36 -translate-x-1/2 ${complete ? 'scale-100 opacity-100' : 'scale-75 opacity-60'}`} />
          <div className="relative">
            <h2 id="summary-title" className="bg-zobo pr-4 font-display text-4xl leading-tight md:text-5xl">{complete ? 'All wrapped up.' : 'Your cake so far'}</h2>
            <dl className="mt-6 bg-zobo" data-testid="text-enquiry-summary">
              {rows.filter(([, value]) => value).map(([name, value]) => (
                <div key={name} className="grid grid-cols-[6.5rem_1fr] gap-3 border-t border-guava/25 py-3">
                  <dt className="text-guava">{name}</dt>
                  <dd className="min-w-0 break-words font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mb-5 mt-5 bg-zobo leading-relaxed text-guava">Send it to Sugar Cravings or share it with a fellow planner. WhatsApp lets you choose the chat, and nothing goes until you press send.</p>
            <div className="bg-zobo"><ShareActions id="plan" title="My Sugar Cravings cake plan" text={text} guard={guard} /></div>
          </div>
        </section>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <button type="button" onClick={startOver} className="flex min-h-11 items-center gap-2 font-bold text-hibiscus" data-testid="button-clear-plan"><RotateCcw size={17} aria-hidden="true" /> Start over</button>
          <Link href="/collection" className="ribbon-link font-bold text-hibiscus" data-testid="link-planner-collection">Look for inspiration</Link>
        </div>
      </div>
    </div>
  );
}
