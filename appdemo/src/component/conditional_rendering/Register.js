import React from 'react'

export default function Register({setState, setUsername}) {
  return (
    <div style={{width: "30%", margin: "50px auto"}}>
        <h2 className="text-primary">REGISTRATION</h2>
        <input type="text" placeholder='ENTER THE USERNAME' className="form-control" onChange={(e) => setUsername(e.target.value)}></input>
        <input type="password" placeholder='ENTER THE PASSWORD' className="form-control"></input>
        <input type="text" placeholder='ENTER THE NAME' className="form-control"></input>
        <input type="text" placeholder='ENTER THE PHONE NUMBER' className="form-control"></input>
        <button className='btn btn-primary' onClick={() => {setState(true)}}>REGISTER</button>
    </div>
  )
}
