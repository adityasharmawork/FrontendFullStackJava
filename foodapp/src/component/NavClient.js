import React from 'react'
import "./Nav.css"

function NavClient() {
  return (
    <div className='mConatianer'>
       
        <div className='lContainer'>
           <h2>FOOD APP CLIENT MENU</h2>
        </div>
        <div className='rContainer'>
           <a href="/addorder">ADD ORDER</a>
           <a href="/foodlist">FOOD LIST</a>
           <a href="/searchfood">SEARCH FOOD</a>
           <a href="/billing">BILLING</a>
        </div>
    </div>
  )
}

export default NavClient
