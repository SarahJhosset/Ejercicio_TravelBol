import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";

import './index.css';

const Destino = lazy(() => import("./pages/Destino"));
const Promociones = lazy(() => import("./pages/Promociones"));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<main aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destino" element={<Destino />} />
          <Route path="/promociones" element={<Promociones />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;