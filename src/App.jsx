import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Nav } from "./components/Nav";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { TopInterest } from "./pages/TopInterest";
import { DetailPhone } from "./pages/DetailPhone";
import { LatestPhones } from "./pages/LatestPhones";
import { Brands } from "./components/Brands";
import { BrandDetails } from "./components/BrandDetails";
import { RecentPhonesProvider } from "./context/RecentPhonesContext";

function App() {
  return (
    <div>
      <BrowserRouter>
        <RecentPhonesProvider>
          <header>
            <Nav />
          </header>
          <Routes>
            <Route path="/" element={<Home></Home>} />
            <Route path="/top-interest" element={<TopInterest></TopInterest>} />
            <Route
              path="/latest-phones"
              element={<LatestPhones></LatestPhones>}
            />
            <Route path="/brands" element={<Brands></Brands>}></Route>
            <Route
              path="/brands/:slug"
              element={<BrandDetails></BrandDetails>}
            ></Route>
            <Route
              path="/phone/:slug"
              element={<DetailPhone></DetailPhone>}
            ></Route>
            <Route path="/about" element={<About></About>} />
            <Route path="*" element={<h1>About Section</h1>} />
          </Routes>
        </RecentPhonesProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
