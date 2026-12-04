import dogImg from "./dog.png";
import dogPlushy from "./dog_plushy.png";
import aatsCanineImg from "./aats_canine.png";
 
 export function Home () {
    return (
        <div>
            <Header/>
            <MainImg/>
            <Topic/>
            <News/>
            {/* <NewsImg/> */}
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
        <div className= "Topic">
            <div className="Topic_title1">
              <div className="ImgNews">
                <h2> Connecting People Through Animals </h2>
                <div className="Topic_text1">
                  <p> At AATS MA, we believe that animals have a special way of bringing people comfort and happiness.
                    Through animal assisted therapy we connect people with trained therapy animals to create meaningful experiences,
                    build connections, and bring a little more joy to everyday life.</p>
                    <a href="https://www.theyankeexpress.com/2021/02/25/348443/aats-of-massachusetts-provides-canine-comfort-to-many" target="_blank"  rel="noopener noreferrer" />
                    <img src = {dogPlushy} alt = "Dog News in worcester Red Sox" className="topic-img"/>
              </div>
            </div>
          </div>
        </div> 
    );
}

function News () {
  return  (
    <div className="News">
      <h2> NEWS </h2>
      <div className="Img__aatsCanine">
        <img src={aatsCanineImg} alt = "Aats of MA proides canine comfort to many"/>
      </div>
      <div className="NewsT_title2">
        <h4> AATS of Massachusetss provides canine comfort to many</h4>
      </div>
      <div className="NewsT_text2">
        <p> An AaTs Therapy Dog Team visits surgical residents at UMass </p>
      </div>
    </div>
  );

}





