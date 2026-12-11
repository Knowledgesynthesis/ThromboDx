import { getRef, doiUrl, type RefId } from '@/data/references';
import { ExternalLink } from 'lucide-react';

export function RefList({ ids, compact = false }: { ids: RefId[]; compact?: boolean }) {
  const unique = Array.from(new Set(ids));
  return (
    <ol className={compact ? 'space-y-1 text-xs' : 'space-y-2 text-sm'}>
      {unique.map((id) => {
        const r = getRef(id);
        if (!r) return null;
        return (
          <li key={id} className="text-muted-foreground">
            {compact ? r.short : r.citation}{' '}
            {r.doi ? (
              <a
                href={doiUrl(r.doi)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-primary hover:underline"
              >
                doi:{r.doi}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : r.pmid ? (
              <a
                href={`https://pubmed.ncbi.nlm.nih.gov/${r.pmid}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-primary hover:underline"
              >
                PubMed {r.pmid}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
