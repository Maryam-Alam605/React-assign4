function App() {
  const isLoggedIn = false;

  return (
    <>{isLoggedIn ? <h1>Welcome Back User! </h1> : <h1> Please log In</h1>}</>
  );
}

export default App;
