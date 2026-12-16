
import {BrowserRouter, Routes, Route} from "react-router-dom";
import {Navbar} from "./Navbar.jsx";
import "./App.css";

import {Home} from "./Home.jsx";
import {About} from "./About.jsx";
import {Programs} from "./Programs.jsx";
import {Contact} from "./Contact.jsx";

import {Dogtrainingclasses} from "./Dogtrainingclasses.jsx";
import {Therapydogtraining}  from "./Therapydogtraining.jsx";
import {Animalassistedtherapy} from "./Animalassistedtherapy.jsx";

import { Newspage } from "./NewsPage.jsx";
import {Director}from "./Director.jsx";
import {Pawpals} from "./Pawpals.jsx";



function App () {
  return (
    <BrowserRouter>
      <div className = "App">
        {/*  chi co dinh moi trang  */}
        <Navbar/>


        {/*  toan bo nhung page rieng biet nam ben trong route  */}
        <Routes>
          <Route path = "/" element={ <Home />} />

          <Route path = "/aboutus" element={ <About/>} />
          {/* Subpages of about us */}
          <Route path="/aboutus/director" element={ <Director />} />
          <Route path="/aboutus/news" element={<Newspage />} />
          <Route path="/aboutus/pawpal" element={<Pawpals />} />


          <Route path = "/programs" element={ <Programs />} />
          {/* Subpages of programs */}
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