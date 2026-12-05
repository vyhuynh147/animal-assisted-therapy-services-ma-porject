
import {BrowserRouter, Routes, Route} from "react-router-dom";
import {Navbar} from "./Navbar.jsx";
import "./App.css";

import {Home} from "./Home.jsx";
import {About} from "./About.jsx";
import {Programs} from "./Programs.jsx";
import {Contact} from "./Contact.jsx";
import { Newspage } from "./NewsPage.jsx";

import {Dogtrainingclasses} from "./Dogtrainingclasses.jsx";
import {Therapydogtraining}  from "./Therapydogtraining.jsx";
import {Animalassistedtherapy} from "./Animalassistedtherapy.jsx";




function App () {
  return (
    <BrowserRouter>
      <div className = "App">
        {/*  chi co dinh moi trang  */}
        <Navbar/>


        {/*  toan bo nhung page rieng biet nam ben trong route  */}
        <Routes>
          <Route path = "/" element = { <Home />} />
          <Route path = "/aboutus" element = { <About/>} />
          <Route path="/news" element={<Newspage />} />
          <Route path = "/programs" element = { <Programs />} />

          <Route path="/programs/dog-training" element={<Dogtrainingclasses />} />
          <Route path="/programs/therapy-dog-training" element={<Therapydogtraining />} />
          <Route path="/programs/animal-assisted-therapy" element={<Animalassistedtherapy />} />
          <Route path = "/contact" element = { <Contact />} />

        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App; 