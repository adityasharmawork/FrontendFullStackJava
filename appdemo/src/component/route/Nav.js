import React from 'react'
import "./Nav.css"

export default function Nav() {
  return (
    <div className="mContainer">
        <div className="lContainer">
            <h2>TRAINING APP</h2>
        </div>
        <div className="rContainer">
            <a href="/state" >STATE</a>
            <a href="/profile" >PROFILE</a>
            <a href="/props" >PROPS</a>
            <a href="/pdrilling" >PROPS DRILLING</a>
            <a href="/condrend" >CONDREND</a>
            <a href="/context" >CONTEXT</a>
            <a href="/axios" >AXIOS</a>
            <a href="/useEffect" >USEEFFECT</a>
            <a href="/preport" >PRODUCT REPORT</a>
            <a href="/product" >PRODUCT</a>
        </div>
    </div>
  )
}
