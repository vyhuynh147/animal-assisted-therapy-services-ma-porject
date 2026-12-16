
import dogImg from "./dog.png";

export function Newspage () {
    return (
        <div className="News_page">
            {/* <News_header/> */}
            <NewsImg/>
            {/* <h1> News </h1> */}
        </div>
    );
}

// function News_header () {
//     return (
//         <div className="news_Header">
//             <title> News </title>
//         </div>
//     );
// }


function NewsImg () {
    return (
        <div className="news_img">
            <img src = {dogImg} alt = "news main image" className="news-img" />
            <div className="news_imgtitle">
                <h1> News </h1>
            </div>
        </div>
    );
}
