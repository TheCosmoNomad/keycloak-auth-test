import './App.css'

function App() {
  const handleLogin = () => {
    console.log("Login clicked");
  };

  const handleSignup = () => {
    console.log("Signup clicked");
  };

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