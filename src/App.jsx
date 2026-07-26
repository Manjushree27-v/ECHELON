import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import Domains from "./pages/Domains/Domains";
import ScrollToHash from "./components/ScrollToHash";
import ScrollToTop from "./components/ScrollToTop";

import Communication from "./pages/Domains/Communication/Communication";
import VLSI from "./pages/Domains/VLSI/VLSI";
import Defence from "./pages/Domains/Defence/Defence";
import AI from "./pages/Domains/AI/AI";
import Healthcare from "./pages/Domains/Healthcare/Healthcare";
import Innovation from "./pages/Domains/Innovation/Innovation";

function App() {

    return (

        <>
          <ScrollToTop />
            <ScrollToHash />

              <Routes>

    <Route path="/" element={<Home />} />

    <Route path="/domains" element={<Domains />} />

    <Route
        path="/domains/communication"
        element={<Communication />}
    />

    <Route
        path="/domains/vlsi"
        element={<VLSI />}
    />

    <Route
        path="/domains/defence"
        element={<Defence />}
    />

    <Route
        path="/domains/ai"
        element={<AI />}
    />

    <Route
        path="/domains/healthcare"
        element={<Healthcare />}
    />

    <Route
        path="/domains/innovation"
        element={<Innovation />}
    />

</Routes>

        </>

    );

}

export default App;