import { useEffect, useState } from "react";

function CounterExample1(){
    const[count,setCount]=useState(0);

const useDoucumentTitle=title=>{
    useEffect(()=>{
    document.title=title;
    },[title])
}


const incrementCount=()=>setCount(count+1);
useDoucumentTitle(`You cliked ${count} times`);
return(
    <div>
        <p>your click {count} times</p>
        <button onClick={incrementCount}>click</button>
    </div>
);
}
export default CounterExample1;