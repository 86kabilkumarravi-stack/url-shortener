import { Link } from 'react-router-dom';
import { Copy, ExternalLink, Pencil, Trash2, BarChart3, Link2, MousePointerClick, Activity } from 'lucide-react';
import { toast } from 'sonner';
import { deleteUrl } from '@/api/urls.js';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx';
import { ErrorState } from '@/components/ErrorState.jsx';
import { LoadingState } from '@/components/LoadingState.jsx';
import { useUrls } from '@/hooks/useUrls.js';

const formatDate = (value) => new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short'
}).format(new Date(value));

export const Dashboard = () => {
  const { urls, setUrls, loading, error } = useUrls();

  const handleCopy = async (shortUrl) => {
    await navigator.clipboard.writeText(shortUrl);
    toast.success('Short URL copied');
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Delete this short URL?');
    if (!confirmed) return;

    try {
      await deleteUrl(id);
      setUrls((current) => current.filter((url) => url.id !== id));
      toast.success('URL deleted');
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <LoadingState label="Loading URLs" />;

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground font-medium">Create and manage short links owned by your account.</p>
        </div>
        <Button asChild className="hover-scale shadow-lg shadow-primary/15 rounded-xl font-bold px-5 py-5">
          <Link to="/urls/new">Create Link</Link>
        </Button>
      </div>

      {/* Stats Section */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="glass-panel border-border/40 premium-shadow hover-scale">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Link2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total Links</p>
              <p className="text-2xl font-extrabold text-foreground">{urls.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-panel border-border/40 premium-shadow hover-scale">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <MousePointerClick className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total Clicks</p>
              <p className="text-2xl font-extrabold text-foreground">{urls.reduce((sum, url) => sum + url.clicksCount, 0)}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-panel border-border/40 premium-shadow hover-scale">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
              <Activity className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Active Links</p>
              <p className="text-2xl font-extrabold text-foreground">{urls.filter((u) => u.clicksCount > 0).length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {error ? <ErrorState message={error} /> : null}
      <Card className="glass-panel border-border/40 premium-shadow">
        <CardHeader>
          <CardTitle>Your URLs</CardTitle>
        </CardHeader>
        <CardContent>
          {urls.length === 0 ? (
            <div className="rounded-md border border-dashed py-12 text-center">
              <p className="text-sm text-muted-foreground">No URLs created yet.</p>
              <Button asChild className="mt-4" size="sm">
                <Link to="/urls/new">Create your first URL</Link>
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Original URL</TableHead>
                  <TableHead>Short URL</TableHead>
                  <TableHead className="text-center">Clicks</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="w-[220px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {urls.map((url) => (
                  <TableRow key={url.id}>
                    <TableCell className="max-w-[360px] truncate">{url.originalUrl}</TableCell>
                    <TableCell>
                      <a className="font-medium text-primary hover:underline" href={url.shortUrl} target="_blank" rel="noreferrer">
                        {url.shortUrl}
                      </a>
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-center font-semibold">{url.clicksCount}</TableCell>
                    <TableCell className="whitespace-nowrap text-muted-foreground">{formatDate(url.createdAt)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" onClick={() => handleCopy(url.shortUrl)} aria-label="Copy short URL">
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" asChild aria-label="Open short URL">
                          <a href={url.shortUrl} target="_blank" rel="noreferrer"><ExternalLink className="h-4 w-4" /></a>
                        </Button>
                        <Button variant="ghost" size="icon" asChild aria-label="View Analytics">
                          <Link to={`/urls/${url.id}/analytics`}><BarChart3 className="h-4 w-4" /></Link>
                        </Button>
                        <Button variant="ghost" size="icon" asChild aria-label="Edit URL">
                          <Link to={`/urls/${url.id}/edit`}><Pencil className="h-4 w-4" /></Link>
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(url.id)} aria-label="Delete URL">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
