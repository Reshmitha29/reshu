import Form from "./Form";
import Like from "./Like";
function Details(){
    return(
        
        <div>
            <div className="container">
                <div className="like">
                <Like />

            </div>
            
            <div className="DisplayName">
                <h1>Hello Makkale..</h1>
                <h2>Suggest a name for my Art</h2>
            <Form />
            </div>
            </div>
        </div>
        
        
    )
}

export default Details; 