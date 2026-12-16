import logo from "./logo.png";
import {Link} from "react-router-dom";

export function Navbar() {
    return (
        <nav className = "Navbar"> 
            <div className="nav_container">

                <div className="nav_logo">
                    <Link to= "/">
                        <img src = {logo} alt = "assma logo" className="Logo"/>
                    </Link>
                </div>
        
                <ul className="nav_links">
                    <li><Link to="/"> Home </Link></li>

                    <li className="dropdown">
                        <Link to= "/aboutus"> About Us </Link>

                        <ul className="dropdown_menu">
                            <li><Link to="/aboutus/director"> President & Director </Link></li>
                            <li><Link to= "/aboutus/news"> News </Link></li>
                            <li><Link to= "/aboutus/pawpals"> Paw Pals </Link></li>
                        </ul>
                    </li>

                    <li className="dropdown1">
                        <Link to= "/programs"> Programs </Link>

                        <ul className="dropdown_menu1">
                            <li><Link to="/programs/dog-training"> Dog Training Classes </Link></li>
                            <li><Link to="/programs/therapy-dog-training"> Therapy Dog Training </Link></li>
                            <li><Link to= "/programs/animal-assisted-therapy"> Animal Assisted Therapy </Link></li>
                        </ul>
                    </li>

                    <li><Link to= "/contact"> Contact Us </Link></li>
                </ul>

            </div>
        </nav>
    );
}

