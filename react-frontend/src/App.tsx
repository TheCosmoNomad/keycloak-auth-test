import { useAuth } from 'react-oidc-context';
import './App.css'

function App() {
  const auth = useAuth();

  const handleLogin = () => {
    auth.signinRedirect();
  };

  const handleSignup = () => {
    // Keycloak specific: trigger registration flow
    auth.signinRedirect({ extraQueryParams: { kc_action: 'register' } });
  };

  const handleLogout = () => {
    auth.signoutRedirect();
  };

  if (auth.isLoading) {
    return (
      <div className="container">
        <p>Loading...</p>
      </div>
    );
  }

  if (auth.error) {
     return (
        <div className="container">
           <p className="error">Oops... {auth.error.message}</p>
        </div>
     );
  }

  if (auth.isAuthenticated) {
    return (
      <div className="container">
        <h1>Welcome back!</h1>
        <p className="description">
          Hello, {auth.user?.profile.preferred_username || auth.user?.profile.name || "User"}!
        </p>
        <div className="button-group">
          <button onClick={handleLogout}>Logout</button>
        </div>
        <div className="token-info">
             <h3>Access Token:</h3>
             <pre>{JSON.stringify(auth.user?.profile, null, 2)}</pre>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Welcome to Our App</h1>
      <p className="description">
        Keycloak authentication testing ground.
      </p>
      <div className="button-group">
        <button onClick={handleLogin}>Login</button>
        <button onClick={handleSignup}>Sign Up</button>
      </div>
    </div>
  )
}

export default App
