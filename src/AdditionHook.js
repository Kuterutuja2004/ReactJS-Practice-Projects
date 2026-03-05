const { useState } = require("react");


function AdditonHook(){
    const[n1,setN1]=useState();
    const[n2,setN2]=useState();
    const[sum,setSum]=useState();
    const add=()=>
    {
        let s=parseInt(n1)+parseInt(n2);
        setSum(s);
    }

    return(
    <div>
        
        Enter first Number:<input type="text" value={n1}
        onChange={(e)=>setN1(e.target.value)}></input>
        <br></br>
        Enter Second Number:<input type="text" value={n2}
        onChange={(e)=>setN2(e.target.value)}></input>
        <br></br>
        <button type="submit" onClick={(add)}>clickMe</button>
        <br></br>
        Sum:{sum}
    </div>
    )
}
export default AdditonHook;