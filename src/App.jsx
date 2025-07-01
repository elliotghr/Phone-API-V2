import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Nav } from "./components/Nav";
import { Home } from "./pages/Home";
import { TopInterest } from "./pages/TopInterest";
import { About } from "./pages/About";
import { DetailPhone } from "./pages/DetailPhone";
import { useState } from "react";
import { Brands } from "./components/Brands";
import { BrandDetails } from "./components/BrandDetails";

function App() {
  const [data, setData] = useState([]);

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
              <>
                <Home></Home>
              </>
            }
          />
          <Route
            path="/top-interest"
            element={
              <>
                <TopInterest data={data} setData={setData}></TopInterest>
              </>
            }
          />
          <Route
            path="/brands"
            element={
              <>
                <Brands></Brands>
              </>
            }
          ></Route>
          <Route
            path="/brands/:slug"
            element={
              <>
                <BrandDetails></BrandDetails>
              </>
            }
          ></Route>
          <Route
            path="/phone/:slug"
            element={
              <>
                <DetailPhone></DetailPhone>
              </>
            }
          ></Route>
          <Route
            path="/about"
            element={
              <>
                <About></About>
              </>
            }
          />
          <Route path="*" element={<h1>About Section</h1>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
