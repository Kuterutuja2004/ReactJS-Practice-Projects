import React from "react";
import { useTable } from "react-table";


const TableExample=()=>{
    const data=React.useMemo(()=>[
    {name:'Ayaan',age:23,city:'Nashik'},
    {name:'Akash',age:32,city:'Nashik'},
    {name:'Rohit',age:35,city:'Nashik'},
    {name:'Dhoni',age:21,city:'Nashik'},
    {name:'Aman',age:45,city:'Nashik'},
    {name:'Akshay',age:24,city:'Nashik'},
],[]
);

const columns=React.useMemo(()=>
[
    {Header:'Name',accessor:'name'},
    {Header:'Age',accessor:'age'},
    {Header:'City',accessor:'city'},

],[]);

const{
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
}=useTable(
    {
        columns,
        data
    }
);
return(
    <div>
        <table {...getTableProps()} className="TableExample">
            <thead>
                {headerGroups.map(headerGroup=>(
                    <tr {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map(column =>(
                    <th {...column.getHeaderProps()}>{column.render('Header')}</th>
                ))}
                </tr>
            ))}

            </thead>
            <tbody{...getTableBodyProps()}>
                {rows.map(row=>{
                    prepareRow(row);
                    return(
                        <tr{...row.getRowProps()}>
                        {row.cells.map(cell=>(
                            <td{...cell.getCellProps()}>
                            {cell.render('Cell')}</td>
                        ))}
                        </tr>
                    );
                })}
            </tbody>
        </table>
    </div>
        );
};
export default TableExample;