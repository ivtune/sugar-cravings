import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Share } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { useToast } from '@/hooks/use-toast';

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    // Append beside the focused control so an open dialog's focus trap permits selection.
    (document.activeElement?.parentElement ?? document.body).appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}

interface Props {
  text: string;
  title: string;
  id: string;
  /** Return false to stop the action, for example when details are missing. */
  guard?: () => boolean;
}

export function ShareActions({ text, title, id, guard }: Props) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const allowed = () => !guard || guard();
  const canShare = typeof navigator.share === 'function';

  const copy = async () => {
    if (!allowed()) return;
    if (await copyText(text)) {
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
      toast({ title: 'Copied', description: 'Ready to paste wherever you like.' });
    } else {
      toast({ title: 'Your browser blocked copying', description: 'Try WhatsApp instead, or select the text and copy it.' });
    }
  };

  const share = async () => {
    if (!allowed()) return;
    try {
      await navigator.share({ title, text });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) {
        toast({ title: 'Sharing did not open', description: 'You can copy the details or use WhatsApp.' });
      }
    }
  };

  return (
    <div className="flex flex-wrap gap-2.5">
      <a
        href={`https://wa.me/?text=${encodeURIComponent(text)}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(event) => {
          if (!allowed()) event.preventDefault();
        }}
        className="btn btn-orange flex-1 whitespace-nowrap"
        data-testid={`button-whatsapp-${id}`}
      >
        <SiWhatsapp size={19} aria-hidden="true" /> WhatsApp
      </a>
      {canShare && (
        <button type="button" onClick={share} className="btn btn-line flex-1" data-testid={`button-share-${id}`}>
          <Share size={18} aria-hidden="true" /> Share
        </button>
      )}
      <button type="button" onClick={copy} className="btn btn-line flex-1" data-testid={`button-copy-${id}`}>
        {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}
