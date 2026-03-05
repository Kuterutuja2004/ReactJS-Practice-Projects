import React, { useState } from "react";

function CrudApp(){
    const[item,setItems]=useState([]);
    const[newItem,setNewItem]=useState('');
    const[editingIndex,setEditingIndex]=useState(null);
    const[editingValue,setEditingValue]=useState('');

    //create
    const addItem=()=>{
        if(newItem.trim() !==''){
            setItems([...item,newItem]);
            setNewItem('');
        }
    };

    //update
    const updateItem=(index)=>{
        const updateItem=[...item];
        updateItem[index]=editingValue;
        setItems(updateItem);
        setEditingIndex(null);
        setEditingValue('');
    };

    //delete
    const deleteItem=(index)=>{
        const filteredItem=item.filter((_,i)=>i!==index);
        setItems(filteredItem);
    };

    return(
        <div style={{padding:'20px'}}>
            <h2>React CRUD example</h2>

            <input
            type="text"
            placeholder="Enter new Item"
            value={newItem}
            onChange={(e)=>setNewItem(e.target.value)}
            />

            <button onClick={addItem}>Add</button>

            <ul>
                {item.map((item,index)=>(
                    <li key={index}>
                        {editingIndex===index?(
                            <>
                            <input
                            type="text"
                            value={editingValue}
                            onChange={(e)=>setEditingValue(e.target.value)}
                            />
                            <button onClick={()=>updateItem(index)}>
                                Save</button>
                                
                                </>
                        ):(
                            <>
                            {item}
                            <button onClick={()=>{setEditingIndex(index);
                                setEditingValue(item);
                            }}>Edit</button>
                            <button onClick={()=>deleteItem(index)}>delete</button>
                            </>
                        
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default CrudApp;