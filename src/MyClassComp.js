import React, {Component} from "react";
class MyClassComp extends(Component){
    constructor(props){
        super(props);
       this.state={count:0};
        console.log('constructor');
    }

    componentDidMount(){
        console.log('Component Mounted');
    }

    componentDidUpdate(){
        console.log('Component update'); 
    }

    componentWillUnmount(){
        console.log('Component Unmounted');
    }
    render()
    {
        return(
            <>
            <h1>{this.state.count}</h1>
            <button onClick={()=>this.setState({
                count:this.state.count+1
            })}>Increment</button>
            </>
        );
    }
}
export default MyClassComp;