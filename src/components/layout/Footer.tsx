import { REVIEW_DATE } from '@/data/references';

export function Footer() {
  return (
    <footer className="border-t mt-12 py-6 no-print">
      <div className="px-4 text-center text-xs text-muted-foreground space-y-1">
        <p className="text-sm font-medium">Made by Bashar Hasan, MD</p>
        <p>
          Content checked against guidelines current to {REVIEW_DATE}. A teaching tool: confirm doses and decisions with
          local protocols and your team.
        </p>
      </div>
    </footer>
  );
}
