import React, { useState } from 'react'
import B from './b';

export default function A() {
    let [text, setText] = useState("");
    return (
        <div>
            <h2>A COMPONENT</h2>
            <input type="text" placeholder="ENTER THE TEXT" onChange={(e) => setText(e.target.value)}></input>
            <B text={text} />
        </div>
    )
}
