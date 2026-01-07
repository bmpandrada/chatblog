import React, { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomeGuest from "./components/HomeGuest";
import { BrowserRouter, Route, Routes } from "react-router";
import About from "./components/About";
import Terms from "./components/Terms";

function Main() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path={"/"} element={<HomeGuest />} />
        <Route path={"/about-us"} element={<About />} />
        <Route path={"/terms"} element={<Terms />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

const root = ReactDOM.createRoot(document.querySelector("#app"));
root.render(
  <StrictMode>
    <Main />
  </StrictMode>,
);

if (module.hot) {
  module.hot.accept();
}
