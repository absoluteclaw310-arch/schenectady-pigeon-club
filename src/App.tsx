import React from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import MembersPage from "./pages/MembersPage";
import RaceResultsPage from "./pages/RaceResultsPage";
import RaceSchedulePage from "./pages/RaceSchedulePage";
import HandlerMapPage from "./pages/HandlerMapPage";
import FoundLostPigeonPage from "./pages/FoundLostPigeonPage";
import SpecialRacesPage from "./pages/SpecialRacesPage";
import CheckThisOutPage from "./pages/CheckThisOutPage";
import LinksPage from "./pages/LinksPage";

export default function App() {
  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 bg-gray-50">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/members" element={<MembersPage />} />
            <Route path="/race-results" element={<RaceResultsPage />} />
            <Route path="/race-schedule" element={<RaceSchedulePage />} />
            <Route path="/handler-map" element={<HandlerMapPage />} />
            <Route path="/found-a-lost-pigeon" element={<FoundLostPigeonPage />} />
            <Route path="/special-races" element={<SpecialRacesPage />} />
            <Route path="/check-this-out" element={<CheckThisOutPage />} />
            <Route path="/links" element={<LinksPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </HashRouter>
  );
}
