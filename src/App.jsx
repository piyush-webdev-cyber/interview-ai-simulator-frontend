import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const handleSession = async () => {
      const { data } = await supabase.auth.getSession();
      const session = data.session;

      setUser(session?.user || null);

      if (session) {
        const accessToken = session.access_token;
        const refreshToken = session.refresh_token;

        // 🔥 Send tokens to mobile app
        window.location.href =
          `myapp://auth/callback?access_token=${accessToken}&refresh_token=${refreshToken}`;
      }
    };

    handleSession();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);

        if (session) {
          const accessToken = session.access_token;
          const refreshToken = session.refresh_token;

          window.location.href =
            `myapp://auth/callback?access_token=${accessToken}&refresh_token=${refreshToken}`;
        }
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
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