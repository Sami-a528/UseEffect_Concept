import React, { useEffect, useState } from 'react'

const UseEffect2 = () => {
    const [a, setA] = useState(0);
    const [b, setB] = useState(0)

    const aChange = () => {
        console.log("a value changed");
    }

    const bChange = () => {
        console.log("b value changed");
    }

    useEffect(function () {
        aChange()
        console.log("UseEffect is running...");
    },[a])

    return (
        <div>
            <h1>A Values = {a}</h1>
            <h1>B Values = {b}</h1>
            <button onClick={() => {
                setA(a+5)
            }}>A</button>
            <button onClick={() => {
                setB(b+10)
            }}>B</button>
        </div>
    )
}

export default UseEffect2