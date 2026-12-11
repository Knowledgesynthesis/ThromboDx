import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useAppStore } from '@/store';

export function Settings() {
  const { settings, updateSettings } = useAppStore();

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">Display, units and saved progress.</p>
      </div>

      {/* Theme Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Customize the look and feel</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Theme</label>
            <div className="flex gap-3">
              {(['light', 'dark', 'system'] as const).map((theme) => (
                <Button
                  key={theme}
                  variant={settings.theme === theme ? 'default' : 'outline'}
                  onClick={() => updateSettings({ theme })}
                  className="capitalize"
                >
                  {theme}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Font Size</label>
            <div className="flex gap-3">
              {(['small', 'medium', 'large'] as const).map((size) => (
                <Button
                  key={size}
                  variant={settings.fontSize === size ? 'default' : 'outline'}
                  onClick={() => updateSettings({ fontSize: size })}
                  className="capitalize"
                >
                  {size}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Units Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Units</CardTitle>
          <CardDescription>Select your preferred unit system</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <Button
              variant={settings.units === 'us' ? 'default' : 'outline'}
              onClick={() => updateSettings({ units: 'us' })}
            >
              US Units
            </Button>
            <Button
              variant={settings.units === 'si' ? 'default' : 'outline'}
              onClick={() => updateSettings({ units: 'si' })}
            >
              SI Units
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            {settings.units === 'us'
              ? 'Fibrinogen in mg/dL, creatinine in mg/dL. Calculators show both.'
              : 'Fibrinogen in g/L, creatinine in µmol/L. Calculators show both.'}
          </p>
        </CardContent>
      </Card>

      {/* Accessibility */}
      <Card>
        <CardHeader>
          <CardTitle>Accessibility</CardTitle>
          <CardDescription>Options for enhanced accessibility</CardDescription>
        </CardHeader>
        <CardContent>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.reducedMotion}
              onChange={(e) => updateSettings({ reducedMotion: e.target.checked })}
              className="h-5 w-5 rounded border-gray-300 text-primary focus:ring-2 focus:ring-primary"
            />
            <div>
              <p className="font-medium">Reduce Motion</p>
              <p className="text-sm text-muted-foreground">
                Minimize animations and transitions
              </p>
            </div>
          </label>
        </CardContent>
      </Card>

      {/* Data Management */}
      <Card>
        <CardHeader>
          <CardTitle>Data Management</CardTitle>
          <CardDescription>Manage your app data</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="p-4 rounded-lg border border-destructive/50 bg-destructive/10">
            <h4 className="font-semibold mb-2">Reset progress and settings</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Progress is stored only in this browser. Resetting deletes it permanently.
            </p>
            <Button variant="destructive" size="sm" onClick={handleReset}>
              Reset Application
            </Button>
          </div>

        </CardContent>
      </Card>

    </div>
  );
}
