import { Link } from "react-router-dom";
import dogImg from "./dog.png";
// import dogPlushy from "./dog_plushy.png";
import dogWoofster from "./Dogwoofster.png";
import aatsCanineImg from "./aats_canine.png";
import puppyholycross from "./Dogholycross.png";
 
 export function Home () {
    return (
        <div>
            <Header/>
            <MainImg/>
            <Topic/>
            <News/>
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
      </div>
    </div>
  );
}







