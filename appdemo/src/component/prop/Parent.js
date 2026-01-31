import React, { useState } from 'react'
import Child from './Child'

export default function Parent() {

    let [state, setState] = useState("");

    return (
        <div>
            <h2>PARENT CLASS</h2>
            <input type="text" placeholder="ENTER YOUR NAME" onChange={(e) => setState(e.target.value)} />
            <Child name={state} />
        </div>
    )
}
