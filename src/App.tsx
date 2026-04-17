import React, { useState } from "react";
import AppHomePage from "./pages/AppHomePage";
import ReservationRecordsPage from "./pages/ReservationRecordsPage";
import SeatReservationHomePage from "./pages/SeatReservationHomePage";

type PageKey = "app-home" | "seat-home" | "records";

export default function App() {
  const [page, setPage] = useState<PageKey>("app-home");

  function navigate(nextPage: PageKey) {
    setPage(nextPage);
  }

  if (page === "records") {
    return <ReservationRecordsPage onBack={() => navigate("seat-home")} onClose={() => navigate("app-home")} />;
  }

  if (page === "seat-home") {
    return (
      <SeatReservationHomePage
        onOpenRecords={() => navigate("records")}
        onClose={() => navigate("app-home")}
      />
    );
  }

  return <AppHomePage onOpenSeatReservation={() => navigate("seat-home")} />;
}
