function App() {
  const buttonFunction = async () => {
    const res = await fetch("http://localhost:4000/admin-refresh");
    console.log(res);
  };
  return (
    <div>
      <button onClick={buttonFunction}>Refresh Posts</button>
    </div>
  );
}

export default App;
