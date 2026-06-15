import { Link, Navigate, Outlet } from 'react-router-dom';
import { Link2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { ThemeToggle } from '@/components/ThemeToggle.jsx';
import { LoadingState } from '@/components/LoadingState.jsx';

export const AuthLayout = () => {
  const { isAuthenticated, booting } = useAuth();

  if (booting) return <LoadingState label="Preparing app" />;
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  return (
    <main className="relative min-h-screen bg-background overflow-hidden">
      {/* Ambient background glows */}
      <div className="ambient-glow bg-primary left-[-150px] top-[20%] w-[500px] h-[500px] opacity-10" />
      <div className="ambient-glow bg-accent right-[-150px] bottom-[20%] w-[500px] h-[500px] opacity-10" />

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-4 py-6">
        <Link to="/login" className="flex items-center gap-3 text-base font-bold">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-accent text-primary-foreground shadow-lg shadow-primary/20">
            <Link2 className="h-5 w-5" />
          </span>
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Shortlink Console
          </span>
        </Link>
        <ThemeToggle />
      </header>

      <section className="relative z-10 mx-auto grid min-h-[calc(100vh-100px)] max-w-6xl items-center gap-12 px-4 py-8 lg:grid-cols-[1fr_450px]">
        <div className="max-w-2xl space-y-6">
          <p className="inline-flex items-center rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-primary uppercase">
            🚀 URL Analytics Console
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-foreground">
            Manage links with <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">insights</span> built-in.
          </h1>
          <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
            Generate clean, secure short links instantly. Get detailed visit audit logs, click frequencies, geographic indicators, and client user-agent analytics right out of the box.
          </p>
        </div>
        <div className="relative z-10 w-full">
          <Outlet />
        </div>
      </section>
    </main>
  );
};
