import "./App.css";

import { useState } from "react";
import LandingPage from "./components/LandingPage";
import ProductPage from "./components/ProductPage";

function App() {
  const [started, setStarted] = useState(false);

  return (
    <>
      {started ? (
        <ProductPage />
      ) : (
        <LandingPage onStart={() => setStarted(true)} />
      )}
    </>
  );
}

export default App;
