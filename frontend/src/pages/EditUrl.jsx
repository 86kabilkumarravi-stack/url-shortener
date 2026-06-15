import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { getUrl, updateUrl } from '@/api/urls.js';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { ErrorState } from '@/components/ErrorState.jsx';
import { LoadingState } from '@/components/LoadingState.jsx';

export const EditUrl = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const response = await getUrl(id);
        setOriginalUrl(response.data.url.originalUrl);
        setShortUrl(response.data.url.shortUrl);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);

    try {
      await updateUrl(id, { originalUrl });
      toast.success('URL updated');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingState label="Loading URL" />;
  if (error) return <ErrorState message={error} />;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="glass-panel border-border/40 premium-shadow rounded-2xl p-8 space-y-6 hover-scale">
        <div className="space-y-1.5">
          <h2 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Edit Link</h2>
          <p className="text-sm font-semibold text-primary break-all">{shortUrl}</p>
        </div>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="originalUrl" className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Original Destination URL</Label>
            <Input id="originalUrl" type="url" className="rounded-xl transition-all duration-300 focus:ring-primary/20 focus:border-primary border-border py-6" value={originalUrl} onChange={(event) => setOriginalUrl(event.target.value)} required />
          </div>
          <div className="flex gap-3 pt-2">
            <Button type="submit" className="rounded-xl px-5 py-5 font-bold hover-scale" disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</Button>
            <Button type="button" variant="outline" className="rounded-xl px-5 py-5 font-bold" onClick={() => navigate('/dashboard')}>Cancel</Button>
          </div>
        </form>
      </div>
    </div>
  );
};
