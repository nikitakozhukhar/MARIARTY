import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="app">
      <Router basename="/fs-2-frontend">
        <div className="flex flex-col min-h-[100vh]">
          <Routes>
            {/* <Route path="/" element={<HomePage />} />
            <Route path="/train" element={<TrainViewPage />} />
            <Route path="/place" element={<PlaceViewPage />} />
            <Route path="/passangers" element={<PassangersPage />} />
            <Route path="/confirmation" element={<ConfirmationPage />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="/success" element={<SuccessPage />} />
            <Route path="*" element={} /> */}
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;