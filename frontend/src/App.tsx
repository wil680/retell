import { BrowserRouter, Route, Routes, useParams } from "react-router";
import "./App.css";
import { IncidentPage } from "./pages/IncidentPage";
import { IncidentsPage } from "./pages/IncidentsPage";
import { LandingPage } from "./pages/LandingPage";

function IncidentRoute() {
  const { incidentId = "" } = useParams();
  return <IncidentPage incidentId={incidentId} />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/incidents" element={<IncidentsPage />} />
        <Route path="/incidents/:incidentId" element={<IncidentRoute />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
