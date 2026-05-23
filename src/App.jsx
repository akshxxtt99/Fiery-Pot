import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Loader from "./components/Loader";
import CursorGlow from "./components/CursorGlow";

import Home from "./pages/Home";
import Franchise from "./pages/Franchise";

import ScrollProgress from "./components/ScrollProgress"
import BackToTop from "./components/BackToTop";
import ChatBot from "./components/ChatBot";
function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    setTimeout(() => {
      setLoading(false);
    }, 2500);

  }, []);

  if (loading) {
    return <Loader />;
  }

  return (

    <>
    
     <ScrollProgress />
      <CursorGlow />
      <BackToTop />
      <ChatBot />
      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/franchise"
          element={<Franchise />}
        />

      </Routes>

    </>

  );

}

export default App;