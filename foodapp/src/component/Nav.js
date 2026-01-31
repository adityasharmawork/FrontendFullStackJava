import React from 'react'
import "./Nav.css"
function Nav() {
  return (
    <div className='mConatianer'>
       
        <div className='lContainer'>
           <h2>FOOD APP</h2>
        </div>
        <div className='rContainer'>
           <a href="/addfood">ADD FOOD</a>
           <a href="/delfood">DELETE FOOD</a>
           <a href="/updfood">UPDATE FOOD</a>
           <a href="/foodlist">FOOD LIST</a>
           <a href="/searchfood">SEARCH FOOD</a>
           <a href="/contact">CONTACT</a>
        </div>
    </div>
  )
}

export default Nav
