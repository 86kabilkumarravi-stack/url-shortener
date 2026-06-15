import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { createUrl } from '@/api/urls.js';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';

export const CreateUrl = () => {
  const navigate = useNavigate();
  const [originalUrl, setOriginalUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      await createUrl({ originalUrl });
      toast.success('Short URL created');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="glass-panel border-border/40 premium-shadow rounded-2xl p-8 space-y-6 hover-scale">
        <div className="space-y-1.5">
          <h2 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Create Link</h2>
          <p className="text-sm text-muted-foreground font-medium">Paste a full HTTP or HTTPS URL to generate a short link.</p>
        </div>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="originalUrl" className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Original Destination URL</Label>
            <Input id="originalUrl" type="url" placeholder="https://example.com/article-details" className="rounded-xl transition-all duration-300 focus:ring-primary/20 focus:border-primary border-border py-6" value={originalUrl} onChange={(event) => setOriginalUrl(event.target.value)} required />
          </div>
          <div className="flex gap-3 pt-2">
            <Button type="submit" className="rounded-xl px-5 py-5 font-bold hover-scale" disabled={loading}>{loading ? 'Creating...' : 'Create Short URL'}</Button>
            <Button type="button" variant="outline" className="rounded-xl px-5 py-5 font-bold" onClick={() => navigate('/dashboard')}>Cancel</Button>
          </div>
        </form>
      </div>
    </div>
  );
};
