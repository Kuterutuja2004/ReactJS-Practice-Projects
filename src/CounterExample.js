import { useEffect, useState } from "react";

function CounterExample(){
    const[count,setCount]=useState(0);

useEffect(()=>{
    document.title=`your click ${count} times `;
});
return(
    <div>
        <p>your click {count} times</p>
        <button onClick={()=>setCount(count+1)}>click</button>
    </div>
);
}
export default CounterExample;