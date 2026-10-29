import { useDispatch } from "react-redux";
import { fetchRooms } from "./Redux/Reducer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect } from "react";

import Booking from "./pages/Booking";
import MainPage from "./pages/MainPage";
import ScrollToTop from "./components/interactive/ScrollReset";

import "./css/App.css";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import Room from "./pages/Rooms";
import Contact from "./pages/Contact";
import Availability from "./pages/Availability";
import Gallery from "./pages/Gallery";
import Navbar from "./components/Navbar";
import Footer from "./pages/Footer";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchRooms());
  }, []);
  return (
    <>
      <PayPalScriptProvider
        options={{
          "client-id": import.meta.env.VITE_PAYPAL_CLIENT_ID,
          currency: "USD",
          intent: "capture",
          components: "buttons",
        }}
      >
        <Router>
          <Navbar />
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/Room/:room_name" element={<Booking />} />
            <Route path="/Availability" element={<Availability />} />
            <Route path="/Gallery" element={<Gallery />} />
            <Route path="/Rooms" element={<Room />} />
            <Route path="/Contact" element={<Contact />} />
          </Routes>
          <Footer />
        </Router>
      </PayPalScriptProvider>
    </>
  );
}

export default App;
