import React from "react";
class ConstExample extends React.Component
{
    constructor(props)
    {
        super(props)
        this.state={
            name:"Rutuja"
        }
    }
    render(){
        return(
            <>
            <h1>Hello {this.state.name}</h1>
            </>
        )
    }
}
export default ConstExample;