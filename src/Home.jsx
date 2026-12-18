import { Link } from "react-router-dom";
import dogImg from "./dog.png";
import dogWoofster from "./Dogwoofster.png";
import aatsCanineImg from "./aats_canine.png";
import puppyholycross from "./Dogholycross.png";
import Dogtraining from "./gina.png";
import Therapydog from "./therapydogtraining.png";
import AnimalassistedImg from "./Animalassistedtherapy.png";

 
 export function Home () {
    return (
        <div>
            <Header/>
            <MainImg/>
            <Topic/>
            <News/>
            <Schedule_homepage/>
            <Services_homepage/>
            <Partnership/>
        </div>
    );
}


function Header() {
  return (
    <div className= "Header"> 
      <title> Animal Assisted Therapy Services <br/> MA </title>
    </div>
  );
}

function MainImg () {
  return (
    <div className="Img">
      <img src = {dogImg} alt = "Main Img" className="main-img" />
      <div className= "Img_title">
        <h1> Animal Assisted Therapy Services Massachusetts </h1>
        <div className="Img_text">
          <h3> 501c3 Nonprofit organization proudly serving Massachusetts </h3>
        </div>
      </div>
    </div>
  );
}

function Topic () {
  return (
    <div className="Topic">
      <div className="Topic_title1">
        <div className= "ImgNews">
          <div className="Topic_text1">
            <h2> Connecting People Through Animals </h2>
            
            
            <p>  At AATS MA, we believe that animals have a special way of bringing people comfort and happiness.
            Through animal assisted therapy we connect people with trained therapy animals to create meaningful experiences,
            build connections, and bring a little more joy to everyday life.
            </p>
          </div>
          
          <a href="https://www.milb.com/worcester/news/woofsters-wonderdogs-season-recap" target="_blank"  rel="noopener noreferrer" className="Topic_link">
            <img src = {dogWoofster} alt = "Dog News in worcester Red Sox" className="topic_img"/>
          </a>
        </div>
      </div>
    </div>
  );
}


function News () {
  return (
    <div className="News">
      <div className="News_topic">
        <h2> News </h2>

        <div className="News_grid">
          <div className="News_card">
            <a href="https://www.theyankeexpress.com/2021/02/25/348443/aats-of-massachusetts-provides-canine-comfort-to-many" target="_blank"  rel="noopener noreferrer" className="News_link" >
              <img src={aatsCanineImg} alt="picture of the newsAATS of Massachusetts canine "className="News_img"/>
              <h3> AATS of Massachusetts provides canine comfort to many </h3>
              <p> An AaTs Therapy Dog Team visits surgical residents at UMass</p>
            </a>  
          </div>

          <div className="News_card">
            <a href="https://magazine.holycross.edu/stories/inside-key-roles-therapy-dogs-play-and-campus" target="_blank" rel="noopener noreferrer" className="News_link">
              <img src= {puppyholycross} alt=" picture of the news HolyCross" className="News_img"/>
              <h3> Holy Cross Magazine </h3>
              <p> Inside the Key Roles Therapy Dogs Play on and off Campus </p>
            </a>
          </div>
        </div>
        < div className="News_button_wrapper">
          <Link to="/news" className="News_button"> More News </Link>
        </div>           
      </div>
    </div>
  );
}


function Schedule_homepage () {
  return (
    <div className="Schedule_title">
      <h2> Schedule a Therapy Dog Visit! </h2>

      <div className="Schedule_text">
        <p> Would you like to bring the comfort and joy of a therapy dog to community? </p>
        <p> Get in touch with us to learn more about scheduling a visit! </p>
      </div>

      <div className="Schedule_button_homepage">
        <Link to="/contact" className="Schedule_button"> Book Schedule </Link>
      </div>
    </div>
  );
}



function Services_homepage () {
  return (
    <div className="Services_Homepage">

      <div className="Services_header">
        <h2> Services </h2>
      </div>
      <div className="Services_title ">
        <div className=" Services_grid">
          <div className="Services_card">
             <img src= {Dogtraining} alt=" Picture of dog training class " className="Services_img"/>
             <Link to= "/programs/dog-training" className="Services_link"> Dog Training Classes </Link>
          </div>

          <div className="Services_card">
            <img src= {Therapydog} alt=" Picture of therapy dog traning" className="Services_img"/>
            <Link to="/programs/therapy-dog-training" className="Services_link"> Therapy Dog Training</Link>
          </div>

          <div className="Services_card">
            <img src= {AnimalassistedImg} alt="Picture of Animal assisted therapy " className="Services_img"/>
            <Link to="/programs/animal-assisted-therapy" className="Services_link"> Animal Assisted Therapy</Link>
          </div>
        </div>
      </div>
    </div>
  );
}


function Partnership () {
  return (
    <div className="Partner_homepage">
      <div className= "Partner_header">
        <h2> Partnerships </h2>
      </div>
    </div>
  );
}





