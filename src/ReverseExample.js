import { useState } from "react";

function ReverseExample(){
    const [num,setNum]=useState()
    const [rev,setRev]=useState()

        const Reverse=()=>
        {
            let n=parseInt(num)
            let r=0
            while(n>0)
            {
                let rem=n%10
                r=r*10+rem
                n=parseInt(n/10)
            }
            setRev(r)
        }
        return(
            <>
                enter a Number:<input type="text" value={num}
                onChange={(e)=>setNum(e.target.value)}/>
                <br></br>
                <button type="submit" onClick={(Reverse)}>click</button>
                <h1>Reverse Number is:{rev}</h1>
            </>
        )
}
export default ReverseExample;