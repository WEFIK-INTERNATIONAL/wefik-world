import { ArrowUpRight } from 'lucide-react';
import { SafeImage } from '@/components/ui/safe-image';
import { CLIENT_QUOTES } from '@/lib/data/client-quotes';

export function ClientQuotes() {
  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
      {CLIENT_QUOTES.map((client, i) => (
        <li key={client.name} className={`cf-card flex flex-col p-6 sm:p-7 ${
            // Five quotes: three in the first row, two wider ones in the second.
            i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
          } ${i === 4 ? 'md:max-lg:col-span-2' : ''}`}>
          <figure className="flex flex-1 flex-col justify-between">
            <blockquote className="text-[17px] leading-relaxed text-[var(--text-primary)]">
              “{client.quote}”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <SafeImage
                src={client.photo}
                alt=""
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover shrink-0"
              />
              <span className="min-w-0 text-[15px]">
                <span className="block font-semibold text-[var(--text-primary)]">{client.name}</span>
                <span className="block text-[var(--text-secondary)]">{client.role}</span>
              </span>
            </figcaption>
          </figure>
          <a
            href={client.project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 pt-4 border-t border-dashed border-[var(--rail-strong)] flex items-center justify-between gap-2 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--brand)] transition-colors"
          >
            See the {client.project.name} project
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
