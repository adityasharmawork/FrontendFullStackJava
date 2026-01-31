import React from 'react'
import { useState } from 'react'
import axios from 'axios'

function AddFood() {

    let[food,setFood]=useState({
        fid:"",
        fname:"",
        price:""
    })

    let[msg,setMsg]=useState("");

    let[errors,setErrors]=useState({
        efname: "",
        eprice: ""
    });

    const refreshData=()=>{
        setFood({
            fid:"",
            fname:"",
            price:""
        })
        setMsg("");
        setErrors({
            efname: "",
            eprice: ""
        });
    }

    const addData=()=>{
        setErrors({
            efname: "",
            eprice: ""
        });
        axios.post("http://localhost:1032/food/add",food)
        .then((res)=>{
            console.log(res.data);
            setMsg(res.data);
        })
        .catch((error)=>{
           console.log(error.response.data.fname);
           console.log(error.response.data.price);
           setErrors({...errors, efname: error.response.data.fname, eprice: error.response.data.price});
           
        })
        
    }


  return (

    <div style={{width:"30%",margin:"50px auto"}}>
      <h2 className='text-secondary'>FOOD ADD FORM</h2>
      <input type='text' className='form-control' value={food.fid} placeholder='ENTER THE FOOD ID'
       onChange={(event)=>{
         setFood({
            ...food,
            fid:event.target.value
         })

       }}/>
      <input type='text' className='form-control' value={food.fname} placeholder='ENTER THE FOOD NAME'
       onChange={(event)=>{
         setFood({
            ...food,
            fname:event.target.value
         })

       }}/>

       <h5 style={{color:"red"}}>{errors.efname}</h5>
       
     <input type='text' className='form-control' value={food.price} placeholder='ENTER THE FOOD PRICE'
       onChange={(event)=>{
         setFood({
            ...food,
            price:event.target.value
         })

       }}/>

       <h5 style={{color:"red"}}>{errors.eprice}</h5>

       <button className='btn btn-outline-primary' onClick={addData}>ADD</button> &nbsp;&nbsp;
       <button className='btn btn-outline-secondary' onClick={refreshData}>REFRESH</button>
        <h3 className='text-warning'>{msg}</h3>
    </div>

  )

}

export default AddFood