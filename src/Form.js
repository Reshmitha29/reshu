import { useState } from "react";

function Form(props) {

    const [name, setName] = useState("");

    return (
        <div>

            

            <form>

                <label>Name:</label>

                <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                />

                <br />

                <h1>Nice Name {name}</h1>
                <h1>{name} Art has got {props.noLike} likes</h1>

            </form>

        </div>
    );
}

export default Form;