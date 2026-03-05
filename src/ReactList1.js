function ReactList1()
{
    const student=[
        {id:1,name:"rutuja"},
        {id:2,name:"akash"},
        {id:3,name:"xyz"},
        {id:4,name:"pqr"},
        {id:5,name:"abc"}
    ]
    return(
        <>
        <h1>Student List</h1>
        <ui type="circle">
            {
                student.map((stud)=>
            (
                <li>{stud.id} {stud.name}</li>
            )
            )
            }
            
        </ui>
        </>
    )
}
export default ReactList1;