import react from "react";
class Area extends react.Component
{
    state={
        area:'',
        radius:'',
        pi:3.14,
    }
    CalculateArea=()=>
    {
        this.setState({area:3.14*parseInt(this.state.radius)*parseInt(this.state.radius)})
    }
    render()
    {
        return(
            <>
            Enter radius:<input type="text" name="num1" value={this.state.radius}
            onChange={(e)=>this.setState({radius:e.target.value})}/><br></br>

           
            <button type="submit"onClick={this.CalculateArea}>Area</button>
            
            <h1>Area= {this.state.area}</h1>
            </>
        )
    }
}
export default Area;