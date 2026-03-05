import { useState } from "react";

function Palindrome(){
    const [num,setNum]=useState()
    const [rev,setRev]=useState()

        const Palin=()=>
        {
            let n=parseInt(num)
            let temp=n
            let r=0
            while(n>0)
            {
                let rem=n%10
                r=r*10+rem
                n=parseInt(n/10)
            }
            if(r==temp)
            {
                alert("Number is Palidrome")
            }
            else{
                alert("Number is Not Palidrome")
            }
        }
        return(
            <>
                enter a Number:<input type="text" value={num}
                onChange={(e)=>setNum(e.target.value)}/>
                <br></br>
                <button type="submit" onClick={(Palin)}>click</button>
                
            </>
        )
}
export default Palindrome;