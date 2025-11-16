import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import RoleForm from "./pages/RoleForm";
import ResultPage from "./pages/ResultPage";
import BlockchainPage from "./pages/BlockchainPage"; // ✅ Import BlockchainPage

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/role/:role" element={<RoleForm />} />
        <Route path="/result" element={<ResultPage />} />
        <Route path="/blockchain" element={<BlockchainPage />} /> {/* ✅ New route */}
      </Routes>
    </Router>
  );
}

export default App;
