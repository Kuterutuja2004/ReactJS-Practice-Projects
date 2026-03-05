import react from "react";
class StateEx1 extends react.Component
{
    state={
        num1:'',
        num2:'',
        sum:0,
    }
    add=()=>
    {
        this.setState({sum:parseInt(this.state.num1)+parseInt(this.state.num2)})
    }
    render()
    {
        return(
            <>
            Enter First Number:<input type="text" name="num1" value={this.state.num1}
            onChange={(e)=>this.setState({num1:e.target.value})}/><br></br>

            Enter second Number:<input type="text" name="num1" value={this.state.num2}
            onChange={(e)=>this.setState({num2:e.target.value})}/><br></br>
            <button type="submit"onClick={this.add}>click</button>
            
            <h1>sum= {this.state.sum}</h1>
            </>
        )
    }
}
export default StateEx1;