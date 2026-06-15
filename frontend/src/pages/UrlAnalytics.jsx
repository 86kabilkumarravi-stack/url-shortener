import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, MousePointerClick, Globe } from 'lucide-react';
import { getUrlAnalytics } from '@/api/urls.js';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx';
import { ErrorState } from '@/components/ErrorState.jsx';
import { LoadingState } from '@/components/LoadingState.jsx';

const formatDate = (value) => {
  if (!value) return 'Never';
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(value));
};

export const UrlAnalytics = () => {
  const { id } = useParams();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const response = await getUrlAnalytics(id);
        setAnalytics(response.data.analytics);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  if (loading) return <LoadingState label="Loading URL analytics" />;
  if (error) return <ErrorState message={error} />;
  if (!analytics) return <ErrorState message="No analytics data available" />;

  const { clicksCount, lastVisitedAt, recentVisits } = analytics;

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild className="hover:bg-secondary rounded-lg" aria-label="Back to Dashboard">
          <Link to="/dashboard">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">URL Analytics</h1>
          <p className="mt-1 text-sm text-muted-foreground font-medium">Detailed visit history and client statistics.</p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="glass-panel border-border/40 premium-shadow hover-scale">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Total Clicks</CardTitle>
            <MousePointerClick className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent className="pt-2">
            <div className="text-4xl font-extrabold text-foreground">{clicksCount}</div>
            <p className="text-xs text-muted-foreground mt-1.5 font-medium">Times the link has been clicked</p>
          </CardContent>
        </Card>

        <Card className="glass-panel border-border/40 premium-shadow hover-scale">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Last Clicked</CardTitle>
            <Calendar className="h-5 w-5 text-accent" />
          </CardHeader>
          <CardContent className="pt-2">
            <div className="text-2xl font-bold text-foreground truncate">{formatDate(lastVisitedAt)}</div>
            <p className="text-xs text-muted-foreground mt-2 font-medium">Most recent click recorded</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Visits Table */}
      <Card className="glass-panel border-border/40 premium-shadow">
        <CardHeader>
          <CardTitle className="text-xl font-bold">Recent Visits</CardTitle>
          <CardDescription className="font-medium">Chronological log of recent clicks.</CardDescription>
        </CardHeader>
        <CardContent>
          {recentVisits.length === 0 ? (
            <div className="rounded-xl border border-dashed py-12 text-center">
              <Globe className="mx-auto h-10 w-10 text-muted-foreground/30 animate-pulse" />
              <p className="mt-3 text-sm font-semibold text-muted-foreground">No visits recorded yet for this URL.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="font-bold">Visited At</TableHead>
                  <TableHead className="font-bold">IP Address</TableHead>
                  <TableHead className="font-bold">Referer</TableHead>
                  <TableHead className="font-bold">User Agent</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentVisits.map((visit) => (
                  <TableRow key={visit.id} className="hover:bg-secondary/40 transition-colors">
                    <TableCell className="whitespace-nowrap font-medium text-foreground">
                      {formatDate(visit.visitedAt)}
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <span className="font-mono text-xs bg-secondary px-2.5 py-1 rounded-lg border font-medium">
                        {visit.ipAddress || 'Unknown'}
                      </span>
                    </TableCell>
                    <TableCell className="max-w-[200px] truncate" title={visit.referer}>
                      {visit.referer ? (
                        <span className="text-xs text-primary bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-lg font-semibold">
                          {visit.referer}
                        </span>
                      ) : (
                        <span className="text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-lg border font-semibold">
                          Direct / None
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="max-w-[300px] truncate text-muted-foreground text-xs font-medium" title={visit.userAgent}>
                      {visit.userAgent || 'Unknown'}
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
