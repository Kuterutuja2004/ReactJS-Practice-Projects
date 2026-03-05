import React from "react";
class Reverse extends React.Component
{
    state={
        num:'',
        reverse:''
    }
    reverseNumber=()=>
    {
        let n=this.state.num.toString()
        let reverse=n.split('').reverse().join('');
        this.setState({rev:reverse})
    }
    render()
    {
        return(
            <>
            Enter the Number:<input type="text" value={this.state.num}
            onChange={(e)=>this.setState({num:e.target.value})}/>
            <br></br>

            <button type="submit" onClick={this.reverseNumber}>Click</button>
            <h1>reverse Number={this.state.rev}</h1>
            </>
        )
    }
}
export default Reverse;