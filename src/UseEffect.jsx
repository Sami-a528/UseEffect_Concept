import React, { useEffect, useState } from 'react'

const UseEffect = () => {
    const [num, setNum] = useState(0);
    const [num2, setNum2] = useState(0)

    useEffect(function () {
        console.log("useEffect is running...");
    }, [num])

    return (
        <div>
            <h1>Value of Num1 is {num}</h1>
            <h1>Value of Num2 is {num2}</h1>
            <button onClick={() => {
                setNum(num + 1);
                setNum2(num2 + 2);
            }}>click</button>
        </div>
    )
}

export default UseEffect