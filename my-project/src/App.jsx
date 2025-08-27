import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout";
import { Details } from "./pages/details";
import { Home } from "./pages/home";
import { Checkout } from "./pages/checkout";
import { Loginpage } from "./pages/login";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Loginpage />} />
        <Route path="/app" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path=":slug" element={<Details />} />
          <Route path="checkout" element={<Checkout />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

