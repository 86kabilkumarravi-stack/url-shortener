import { Mail, UserRound } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';

export const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Profile</h1>
        <p className="mt-1 text-sm text-muted-foreground font-medium">Account details for the signed-in user.</p>
      </div>
      <div className="glass-panel border-border/40 premium-shadow rounded-2xl p-8 space-y-6 hover-scale">
        <h2 className="text-xl font-bold">Account</h2>
        <div className="space-y-4">
          <div className="flex items-center gap-4 rounded-xl border border-border/40 p-5 bg-background/40">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <UserRound className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">User ID</p>
              <p className="break-all text-sm font-semibold text-foreground mt-0.5">{user?.id}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-xl border border-border/40 p-5 bg-background/40">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email Address</p>
              <p className="break-all text-sm font-semibold text-foreground mt-0.5">{user?.email}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
