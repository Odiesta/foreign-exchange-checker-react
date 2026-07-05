import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import AppHeader from "./components/header/AppHeader";
import LiveMarketSection from "./components/market/LiveMarketSection";
import CurrencyConverter from "./components/converter/CurrencyConverter";

function App() {
  return (
    <div className="bg-neutral-900">
      <AppHeader />
      <LiveMarketSection />
      <CurrencyConverter />
    </div>
  );
}

export default App;
