const { useState } = require("react");


function CountApp(){
    const[count,setCount]=useState(0);
    return(
    <div>
        <p>You Clicked -{count}times</p>
        <button onClick={()=>setCount(count+1)}>clickMe</button>
    </div>
    )
}
export default CountApp;