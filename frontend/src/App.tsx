import { BrowserRouter, Route, Routes, useParams } from "react-router";
import "./App.css";
import { IncidentPage } from "./pages/IncidentsPage";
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
        <Route path="/incidents/:incidentId" element={<IncidentRoute />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
