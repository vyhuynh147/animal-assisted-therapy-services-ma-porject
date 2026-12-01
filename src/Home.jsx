import dogImg from "./dog.png";
 
 export function Home () {
    return (
        <div>
            <Header/>
            <MainImg/>
            <Topic/>
            {/* <News/> */}
        </div>
    );
}


function Header() {
  return (
    <div className= "Header"> 
      <title> Animal Assisted Therapy Services MA </title>
    </div>
  );
}

function MainImg () {
  return (
    <div className="Img">
      <img src = {dogImg} alt = "Main Img" className="main-img" />
      <div className= "Img_text">
        <h1> Animal Assisted Therapy Services <br/> MA </h1>
        <h3> 501c3 Nonprofit organization proudly serving Massachusetts </h3>
      </div>
    </div>
  );
}



function Topic () {
    return (
        <div className= "Topic" id = "kandhy">
            <h2> Connecting People Through Animals </h2>
            <p> At AATS MA, we believe that animals have a special way of bringing people comfort and happiness.
              <br/>Through animal assisted therapy we connect people with trained therapy animals to create meaningful experiences,
              <br/>build connections, and bring a little more joy to everyday life.</p>
            <img src = {dogImg} alt = ""/>
        </div>
    );
}

// function News () {
//   return (
//     <div className="News">
       
//     </div>
//   );
// }





