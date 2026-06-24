import react from "react";
export default function State(){
    const [myfavthing, setmyfavthing] = react.useState([]);

    function handleclick(){
        setmyfavthing(prev => [...prev, "food"]);
        console.log(myfavthing);

    }


    return(
        <>
        <h1>hello i m learning states here</h1>
        <button onClick={handleclick}>{myfavthing}</button>
        </>
    )
}
