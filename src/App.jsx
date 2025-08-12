import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Nav } from "./components/Nav";
import { Home } from "./pages/Home";
import { TopInterest } from "./pages/TopInterest";
import { About } from "./pages/About";
import { DetailPhone } from "./pages/DetailPhone";
import { useState } from "react";
import { Brands } from "./components/Brands";
import { BrandDetails } from "./components/BrandDetails";
import { LatestPhones } from "./pages/LatestPhones";

const recentPhonesInitial = localStorage.getItem("recentPhones")
  ? JSON.parse(localStorage.getItem("recentPhones"))
  : [];

function App() {
  const [recentPhones, setRecentPhones] = useState(recentPhonesInitial);

  const handleRecentPhones = (phones) => {
    setRecentPhones((prevPhones) => {
      const isPhoneExist = prevPhones.some(
        (phone) => phone.slug === phones.slug
      );
      if (isPhoneExist) return prevPhones;

      const updatedPhones = [phones, ...prevPhones];
      if (updatedPhones.length > 6) updatedPhones.pop();

      localStorage.setItem("recentPhones", JSON.stringify(updatedPhones));

      return updatedPhones;
    });
  };

  return (
    <div>
      <BrowserRouter>
        <header>
          <Nav />
        </header>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                recentPhones={recentPhones}
                handleRecentPhones={handleRecentPhones}
              ></Home>
            }
          />
          <Route
            path="/top-interest"
            element={
              <TopInterest
                handleRecentPhones={handleRecentPhones}
              ></TopInterest>
            }
          />
          <Route
            path="/latest-phones"
            element={
              <LatestPhones
                handleRecentPhones={handleRecentPhones}
              ></LatestPhones>
            }
          />
          <Route path="/brands" element={<Brands></Brands>}></Route>
          <Route
            path="/brands/:slug"
            element={
              <BrandDetails
                handleRecentPhones={handleRecentPhones}
              ></BrandDetails>
            }
          ></Route>
          <Route
            path="/phone/:slug"
            element={<DetailPhone></DetailPhone>}
          ></Route>
          <Route path="/about" element={<About></About>} />
          <Route path="*" element={<h1>About Section</h1>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
