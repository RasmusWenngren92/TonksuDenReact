import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Helmet } from "react-helmet";
import { ModalProvider } from "./contexts/ModalContext";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <ModalProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/booking"
            element={<HomePage showBookingModal={true} />}
          />
        </Routes>
      </Router>
    </ModalProvider>
  );
}

export default App;
