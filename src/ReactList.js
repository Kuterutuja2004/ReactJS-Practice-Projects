function ReactList()
{
    const number=[1,2,3,4,5]
    return(
        <>
        <h1>Number List</h1>
        <ui type="circle">
            {
                number.map((n)=>
            (
                <li>{n}</li>
            )
            )
            }
            
        </ui>
        </>
    )
}
export default ReactList;