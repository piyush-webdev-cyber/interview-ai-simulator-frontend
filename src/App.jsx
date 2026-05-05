import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check session
    supabase.auth.getSession().then(({ data }) => {
      const session = data.session;
      setUser(session?.user || null);

      // 🔥 If logged in → redirect to mobile app
      if (session) {
        window.location.href = "myapp://auth/callback";
      }
    });

    // Listen for auth changes
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);

        // 🔥 Redirect when login happens
        if (session) {
          window.location.href = "myapp://auth/callback";
        }
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        // 🔴 IMPORTANT: use your Vercel URL here
        redirectTo:
          "https://interview-ai-simulator-frontend-axt.vercel.app",
      },
    });
  };

  const logout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Interview AI</h1>

      {!user ? (
        <button onClick={loginWithGoogle}>
          Login with Google
        </button>
      ) : (
        <>
          <p>Welcome: {user.email}</p>
          <p>Redirecting to app...</p>
          <button onClick={logout}>Logout</button>
        </>
      )}
    </div>
  );
}