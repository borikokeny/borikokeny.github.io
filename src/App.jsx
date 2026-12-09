import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import PhysicalProducts from "./pages/Physicalproducts";
import FunFashionFactory from "./pages/Funfashionfactory";
import CityQueen from "./pages/CityQueen";
import ErintettekLanca from "./pages/ErintettekLanca";
import Fuzode from "./pages/Fuzode";
import About from "./pages/About";
import Contact from "./pages/Contact";

import BidifyPage from "./pages/project-pages/BidifyPage";
import HolidazePage from "./pages/project-pages/HolidazePage";
import JimsPage from "./pages/project-pages/JimsPage";
import InternationalSourcing from "./pages/Sourcing";
import YiwuSourcingPage from "./pages/sourcing-pages/Yiwu";
import FactoryStockSelectionPage from "./pages/sourcing-pages/Factory";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/physical-products" element={<PhysicalProducts />} />
        <Route
          path="/physical-products/fun-fashion-factory"
          element={<FunFashionFactory />}
        />
        <Route path="/physical-products/city-queen" element={<CityQueen />} />
        <Route
          path="/physical-products/erintettek-lanca"
          element={<ErintettekLanca />}
        />
        <Route path="/physical-products/fuzode" element={<Fuzode />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/international-sourcing"
          element={<InternationalSourcing />}
        />
        <Route
          path="/sourcing/yiwu-seasonal-sourcing"
          element={<YiwuSourcingPage />}
        />
        <Route
          path="/sourcing/factory-stock-selection"
          element={<FactoryStockSelectionPage />}
        />

        <Route path="/projects/bidify" element={<BidifyPage />} />
        <Route path="/projects/holidaze" element={<HolidazePage />} />
        <Route path="/projects/jims" element={<JimsPage />} />
      </Route>
    </Routes>
  );
}
