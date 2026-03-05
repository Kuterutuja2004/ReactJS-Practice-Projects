import React from "react";
class Factorial extends React.Component
{
    state={
        Fact:null,
        num:''
    }
    Factorial=()=>
    {
        let f=1
        for(let i=1;i<=this.state.num;i++)
        {
            f=f*i
        }
        this.setState({fact:f})
    }
    render()
    {
        return(
            <>
            Enter a Number:<input type="text" value={this.state.num}
            onChange={(e)=>this.setState({num:e.target.value})}/>
            <br></br>
            <button type="submit" onClick={this.Factorial}>Factorial</button>
            <h1>Factorial is:{this.state.fact}</h1>
            </>
        )
    }
}
export default Factorial;