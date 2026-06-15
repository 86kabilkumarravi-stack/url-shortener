import { NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom';
import { Link2, LogOut, Plus, User } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button.jsx';
import { ThemeToggle } from '@/components/ThemeToggle.jsx';
import { LoadingState } from '@/components/LoadingState.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { cn } from '@/lib/utils.js';

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/urls/new', label: 'Create URL' },
  { to: '/profile', label: 'Profile' }
];

export const AppLayout = () => {
  const { user, isAuthenticated, booting, logout } = useAuth();
  const navigate = useNavigate();

  if (booting) return <LoadingState label="Preparing app" />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out');
    navigate('/login');
  };

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      {/* Ambient Radial Lights */}
      <div className="ambient-glow bg-primary left-[-100px] top-[10%] w-[400px] h-[400px]" />
      <div className="ambient-glow bg-accent right-[-100px] bottom-[10%] w-[400px] h-[400px]" />

      <header className="sticky top-0 z-20 border-b border-border/40 bg-background/70 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-accent text-primary-foreground shadow-lg shadow-primary/25">
              <Link2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Shortlink Console
              </p>
              <p className="hidden text-xs text-muted-foreground sm:block font-medium">{user?.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="default" size="sm" className="hover-lift shadow-md shadow-primary/15" onClick={() => navigate('/urls/new')}>
              <Plus className="mr-1 h-4 w-4" />
              New Link
            </Button>
            <ThemeToggle />
            <Button variant="ghost" size="icon" className="hover:bg-secondary rounded-lg" onClick={() => navigate('/profile')} aria-label="Profile">
              <User className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:bg-secondary text-destructive hover:text-destructive rounded-lg" onClick={handleLogout} aria-label="Logout">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 pb-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => cn(
                'rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-300 hover:scale-[1.02]',
                isActive
                  ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              )}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
};
