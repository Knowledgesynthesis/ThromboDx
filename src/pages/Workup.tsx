import { WorkupNavigator } from '@/components/workup/WorkupNavigator';

export function Workup() {
  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Workup navigator</h1>
        <p className="text-muted-foreground">
          Enter what you know about a patient with low platelets. The navigator names the pattern, what to exclude first
          and the next test, and links to the lesson behind each rule.
        </p>
      </div>
      <WorkupNavigator />
    </div>
  );
}
