import { Button } from "react-bootstrap"
import React from "react"

function Bootstrap(){
    return(
        <div className="Conntainer mt-5">
            <Button class="btn btn-lg" variant="default">click Me</Button>
            <Button class="btn btn-primary" variant="primary">click Me</Button>
            <Button class="btn btn-md" variant="success">click Me</Button>
            <Button class="btn btn-sm" variant="info">click Me</Button>
            <Button variant="warning">click Me</Button>
            <Button variant="danger">click Me</Button>
            <Button variant="link">click Me</Button>
            <Button type="button" class="btn btn-danger btn-sm">Small</Button>
        </div>
    )
}
export default Bootstrap;