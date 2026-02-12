import Products from "./pages/Products";
import Login from "./pages/Login";

function App() {

  const token = localStorage.getItem("token");

  if (!token) {
    return <Login />;
  }
  return <Products />;
}

export default App;
