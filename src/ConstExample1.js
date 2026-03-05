import React from "react";
class ConstExample1 extends React.Component{
    constructor(props)
    {
        super(props)
        this.state={
            name:''
        }
        this.datashow=this.datashow.bind(this);
    }
    datashow()
    {
        this.setState({name:"rutuja"})
    }
    render()
    {
        return(
            <>
            <h1>Hello {this.state.name}</h1>
            <button type="submit" onClick={this.datashow}>click</button>
            </>
        )
    }
}
export default ConstExample1;