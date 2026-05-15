import myImage from "./image.jpg";
import { useState } from "react";
function Like(props){
    const [noLike, setNoLike] = useState(0);
    return(
        <>
        Like my art
        <img src={myImage} alt="My Art" />
        <br></br>   
            <button onClick={() => setNoLike(noLike + 1)}>Like</button>
            <h2>No of likes {noLike}</h2>
        </>

        
    )
}

export default Like;