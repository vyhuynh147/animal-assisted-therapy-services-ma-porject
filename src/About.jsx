import dogImg from "./dog.png";
import Akcimg from "./akc.png";
import Ginatrainer from "./gina.png";
import Kimlead from "./Kim.png";
import Julietrainer from "./julie.png";
import AkcStar from "./starpuppy.png";
import Akccanine from "./Akccgc.png";
// import polarImg from "./Polarimg.png";

export function About() {
  return (
    <div className="About_page">
      <Aboutmain_img/>
      <Intro/>
      <Mission/>
      <Teams/>
      <Member/>
      <Img_Akc/>
      
    </div>
  );
}


function Aboutmain_img () {
  return (
    <div className="About_img">
          {/* <img src = {polarImg} alt = "About main image" className="Aboutmain_img" /> */}
      <img src = {dogImg} alt = "About main image" className="Aboutmain_img" />
      <div className="Aboutimg_title">
        <h1> About Animal Assisted Therapy Services Massachusetts </h1>
      </div>
    </div>
  );
}

function Intro () {
  return (
    <div className="Intro">
      <div className="Img_intro">
        <img src={Akcimg} alt="AKC image log" className="Img_intrologo" />
        <div className="Intro_topic">
          <h2> AATS MA is an AKC Approved Therapy Dog Organization</h2>
          <div className="Intro_title">
            <p> Animal Assisted Therapy Ma is a 501c3 nonprofit organization dedicated to providing professional
              <br/> and compassionate therapy dog visits throughout Massachusetts.
              <br/>We also offer quality and informed dog training services to the local community. 
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Mission () {
  return (
    <div className="Mission">
      <div className="Mission_title">
        <h2> Our Mission </h2>
        <div className="Mission_para">
          <p> To provide professional and compassionate therapy dog visits to facilities throughout Massachusetts <br/>while ofering quality
            and informed dog training services to our local community. </p>
        </div>
      </div>
    </div>
  );
}





function Teams () {
  return (
    <div className="Teams">
      <div className="Our_teams">
        <h2> Meet Our Teams </h2>
        <div className="Active_teams">
          <h3> AATS MA has over 70 active therapy dog teams and 3 therapy cats. </h3>
        </div>
      </div>
    </div>
  );
}


function Member () {
  return (
    <div className="Member_img">
      <div className="Gina_img">
        <img src= {Ginatrainer} alt="Picture of Gina Holland" className="Ginamember_img"/>
        <div className="Kim_img">
          <img src = {Kimlead} alt = "Picture of Kim O'Neil" className="Kimmember_img" />
          <div className="Julie_img">
            <img src= {Julietrainer} alt="Picture of Julie Mitchell" className="Juliemember_img" />
          </div>
        </div>
      </div>
    </div>

  );
}

function Img_Akc () {
  return (
    <div className="Akc_puppy">
      <div className="Start_puppy">
        <img src={AkcStar} alt= " Picture of AKC start puppy logo" />
        <div className="Akc_canine">
          <img src= {Akccanine} alt= "Picture of AKC Canine Good Citizen"/>
        </div>
      </div>
    </div>
  );
}
