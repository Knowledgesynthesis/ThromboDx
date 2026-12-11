import { ExternalLink } from 'lucide-react';
import { allRefs, doiUrl, REVIEW_DATE, type RefTopic } from '@/data/references';

const order: { topic: RefTopic; title: string }[] = [
  { topic: 'TTP', title: 'TTP' },
  { topic: 'HUS', title: 'HUS' },
  { topic: 'DIC', title: 'DIC and sepsis' },
  { topic: 'ITP', title: 'ITP' },
  { topic: 'HIT', title: 'HIT and anti-PF4 disorders' },
  { topic: 'General', title: 'Other' },
];

export function References() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Sources</h1>
        <p className="text-muted-foreground">
          Every recommendation on this site traces to one of these guidelines or trials. Each citation was checked against
          PubMed; the content was last reviewed in {REVIEW_DATE}.
        </p>
      </div>
      {order.map(({ topic, title }) => {
        const items = allRefs.filter((r) => r.topic === topic).sort((a, b) => b.year - a.year);
        if (!items.length) return null;
        return (
          <section key={topic} className="space-y-3">
            <h2 className="text-xl font-semibold">{title}</h2>
            <ul className="space-y-3">
              {items.map((r) => (
                <li key={r.id} className="rounded-lg border bg-card p-4 space-y-1.5">
                  <p className="text-sm">{r.citation}</p>
                  <p className="text-sm text-muted-foreground">{r.note}</p>
                  <a
                    href={r.doi ? doiUrl(r.doi) : `https://pubmed.ncbi.nlm.nih.gov/${r.pmid}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                  >
                    {r.doi ? `doi:${r.doi}` : `PubMed ${r.pmid}`}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
