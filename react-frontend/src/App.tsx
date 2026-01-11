import { useState } from 'react';
import { useAuth } from 'react-oidc-context';
import './App.css'

function App() {
  const auth = useAuth();
  const [resource, setResource] = useState<string | null>(null);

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

  const fetchResource = async () => {
    try {
      const response = await fetch('http://localhost:8000', {
        headers: {
          Authorization: `Bearer ${auth.user?.access_token}`
        }
      });
      if (response.ok) {
        const data = await response.text();
        setResource(data);
      } else {
        setResource(`Error: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      setResource(`Error: ${error}`);
    }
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
          <button onClick={fetchResource}>Fetch Resource</button>
        </div>
        <div className="token-info">
          <h3>Access Token:</h3>
          <pre>{JSON.stringify(auth.user?.profile, null, 2)}</pre>
        </div>
        {resource && (
          <div className="resource-info">
            <h3>Resource Response:</h3>
            <pre>{resource}</pre>
          </div>
        )}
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