"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      
      if (res.ok) {
        window.location.href = '/admin';
      } else {
        const data = await res.json();
        setError(data.error || 'Invalid credentials');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-container/30 blur-[100px] rounded-full pointer-events-none -z-10"></div>

        <Link href="/" className="absolute top-6 left-6 text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 font-semibold">
            <span className="material-symbols-outlined">arrow_back</span>
            Back to Menu
        </Link>

        <div className="w-full max-w-md bg-surface-container-lowest/80 backdrop-blur-2xl rounded-[2rem] p-8 md:p-10 shadow-2xl border border-white/60 relative">
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-primary-container rounded-full flex items-center justify-center border-4 border-background shadow-lg">
                <span className="material-symbols-outlined text-[40px] text-on-primary-container">admin_panel_settings</span>
            </div>
            
            <div className="text-center mt-8 mb-8">
                <h1 className="font-headline-md text-headline-md font-bold text-on-background uppercase tracking-wider mb-2">Admin Login</h1>
                <p className="text-on-surface-variant font-body-md">Sign in to manage the menu.</p>
            </div>

            {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-medium mb-6 text-center border border-red-100 flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-[20px]">error</span>
                    {error}
                </div>
            )}

            <form onSubmit={handleLogin} className="flex flex-col gap-5">
                <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50 group-focus-within:text-primary transition-colors">mail</span>
                    <input 
                        type="email" 
                        placeholder="Email Address" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-surface-container/50 border border-transparent focus:border-primary/50 focus:bg-surface-container-lowest rounded-xl py-4 pl-12 pr-4 text-on-background placeholder:text-on-surface-variant/50 outline-none transition-all font-body-lg shadow-sm focus:shadow-md"
                    />
                </div>
                <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50 group-focus-within:text-primary transition-colors">lock</span>
                    <input 
                        type="password" 
                        placeholder="Password" 
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-surface-container/50 border border-transparent focus:border-primary/50 focus:bg-surface-container-lowest rounded-xl py-4 pl-12 pr-4 text-on-background placeholder:text-on-surface-variant/50 outline-none transition-all font-body-lg shadow-sm focus:shadow-md"
                    />
                </div>
                
                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-primary-container hover:bg-[#acd600] text-on-primary-container rounded-xl py-4 font-bold text-lg mt-4 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
                >
                    {loading ? 'Signing in...' : 'Sign In'}
                    {!loading && <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">login</span>}
                </button>
            </form>
        </div>
    </div>
  );
}
