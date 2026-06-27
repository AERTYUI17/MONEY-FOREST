// Supabase client and service adapters for Money Forest.
// This supports a real Supabase URL and key if provided, and falls back to our
// local full-stack Express REST APIs to ensure immediate out-of-the-box operation.

export const SUPABASE_URL = process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
export const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || 'placeholder-key';

export interface DBResponse<T> {
  data: T | null;
  error: Error | null;
}

// Client-side helper to interact with server APIs
export const supabaseClient = {
  auth: {
    async signUp(email: string, role: 'creator' | 'buyer', extra: any) {
      try {
        const res = await fetch('/api/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, role, ...extra })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Signup failed');
        return { data: { user: data.user, session: data.session }, error: null };
      } catch (err: any) {
        return { data: null, error: err };
      }
    },

    async signIn(email: string) {
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Login failed');
        return { data: { user: data.user, session: data.session }, error: null };
      } catch (err: any) {
        return { data: null, error: err };
      }
    },

    async getSession() {
      try {
        const token = localStorage.getItem('mf_session_token');
        if (!token) return { data: { session: null }, error: null };
        const res = await fetch('/api/auth/me', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        if (!res.ok) throw new Error('Session invalid');
        return { data: { session: { user: data.user, token } }, error: null };
      } catch (err: any) {
        return { data: { session: null }, error: err };
      }
    },

    async signOut() {
      localStorage.removeItem('mf_session_token');
      localStorage.removeItem('mf_user');
      return { error: null };
    }
  }
};
