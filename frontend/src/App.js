import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "@/App.css";
import LenisProvider from "@/components/LenisProvider";
import Home from "@/pages/Home";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import Refund from "@/pages/Refund";

function ScrollToTop() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);
  return null;
}

export default function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <LenisProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/privacy"
              element={
                <>
                  <ScrollToTop />
                  <Privacy />
                </>
              }
            />
            <Route
              path="/terms"
              element={
                <>
                  <ScrollToTop />
                  <Terms />
                </>
              }
            />
            <Route
              path="/refund"
              element={
                <>
                  <ScrollToTop />
                  <Refund />
                </>
              }
            />
          </Routes>
        </LenisProvider>
      </BrowserRouter>
    </div>
  );
}
