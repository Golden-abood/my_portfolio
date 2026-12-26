import "./App.css";
import { lazy } from "react";
import { BrowserRouter } from "react-router-dom";
import {
  Navbar,
  Hero,
  About,
  Experience,
  Tech,
  Works,
  Contact,
} from "./components/index";
import { Lazy3D } from "./components/canvas";

const StarsCanvas = lazy(
  () => import("./components/canvas/Stars").then((m) => ({ default: m.default }))
);

function App() {
  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary">
        <div className="bg-center bg-no-repeat bg-cover bg-hero-pattern">
          <Navbar />
          <Hero />
        </div>
        <About />
        <Experience />
        <Tech />
        <Works />
        {/* <Feedbacks /> */}
        <div className="relative z-0">
          <Contact />
          <Lazy3D>
            <StarsCanvas />
          </Lazy3D>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
