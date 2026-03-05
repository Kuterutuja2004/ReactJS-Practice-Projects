import React from "react";
class BindingEx extends React.Component
{
    show()
{
    const{a,b}=this.props
    console.log("sum="+(a+b))
}
render(){
    return(
    <>
    <button type="submit" onClick={this.show.bind(this)}>click</button>
    </>
    )
}
}
export default BindingEx;
