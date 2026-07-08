import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import EventList from "./components/EventList";
import EventForm from "./components/EventForm";
import EventDetail from "./components/EventDetail";
import NotFound from "./components/NotFound";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<EventList />} />
        <Route path="/nuevo" element={<EventForm />} />
        <Route path="/eventos/:id" element={<EventDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
