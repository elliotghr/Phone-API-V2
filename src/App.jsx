import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Nav } from "./components/Nav";
import { Home } from "./pages/Home";
import { TopInterest } from "./pages/TopInterest";
import { About } from "./pages/About";
import { DetailPhone } from "./pages/DetailPhone";

function App() {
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
                <TopInterest></TopInterest>
              </>
            }
          />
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
