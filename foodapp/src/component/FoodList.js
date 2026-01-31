import React from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'

function FoodList() {

    let[food,setFood]=useState([]);

    useEffect(()=>{ 
        axios.get("http://localhost:1032/food/fetch")
        .then((res)=>{
            console.log(res.data);
            setFood(res.data);
        })
        .catch((error)=>{
            console.log(error);
            alert("SOMETHING WENT WRONG FOR FETCHING DATA ");
        })
    },[])

  return (
    <div>
      <h2 className='text-primary'>LIST OF FOODS AVAILABLE</h2>
      {
        food.length>0 ? 
        <div style={{width:"30%",margin:"50px auto"}}> 
          <table className='table table-hover table-striped'>
           <thead className='table table-dark'>
             <tr>
                <th>FOOD ID</th>
                <th>FOOD NAME</th>
                <th>PRICE</th>
             </tr>
           </thead>
           <tbody>
            {
                food.map((element,index)=>{
                    return(
                        <tr>
                            <td>{element.fid}</td>
                            <td>{element.fname}</td>
                            <td>{element.price}</td>
                        </tr>
                    )
                })
            }
           </tbody>
          </table>
        </div>
         :<h2>NO FOODS AVILABLE</h2>
      }
    </div>

  )

}

export default FoodList
