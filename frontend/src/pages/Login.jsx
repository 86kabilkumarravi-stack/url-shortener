import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';

export const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      await login(form);
      toast.success('Welcome back');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel rounded-2xl premium-shadow p-8 space-y-6 hover-scale">
      <div className="space-y-1.5">
        <h2 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Welcome Back
        </h2>
        <p className="text-sm text-muted-foreground font-medium">
          Sign in to your Shortlink Console.
        </p>
      </div>
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <Label htmlFor="email" className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Email Address</Label>
          <Input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" className="rounded-xl transition-all duration-300 focus:ring-primary/20 focus:border-primary border-border" value={form.email} onChange={handleChange} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password" className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Password</Label>
          <Input id="password" name="password" type="password" placeholder="••••••••" autoComplete="current-password" className="rounded-xl transition-all duration-300 focus:ring-primary/20 focus:border-primary border-border" value={form.password} onChange={handleChange} required />
        </div>
        <Button className="w-full rounded-xl py-6 font-bold hover-scale transition-all duration-300" type="submit" disabled={loading}>
          {loading ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>
      <p className="text-center text-sm text-muted-foreground font-medium">
        Need an account?{' '}
        <Link className="font-bold text-primary hover:text-accent hover:underline transition-colors" to="/register">
          Register
        </Link>
      </p>
    </div>
  );
};
