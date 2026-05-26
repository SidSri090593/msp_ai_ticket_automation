import { Navigate, Route, Routes } from "react-router-dom";
import { TicketPage } from "./components/TicketPage";
import { ServiceBoardPage } from "./pages/ServiceBoardPage";
import { TicketDetailPage } from "./pages/TicketDetailPage";

export default function App() {
  return (
    <Routes>
      <Route element={<TicketPage />}>
        <Route index element={<Navigate to="/service-board" replace />} />
        <Route path="/service-board" element={<ServiceBoardPage />} />
        <Route path="/tickets/:ticketId" element={<TicketDetailPage />} />
      </Route>
    </Routes>
  );
}
