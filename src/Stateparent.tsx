import { useState } from "react";
import StateCounter from "./StateCounter";

export default function StateParent(){
    const [count, setCount] = useState(0);
    const update = (step: number) => setCount(count + step);

    return (
        <>
        <StateCounter step = {10} onUpdate = {update}/>
        <p>総カウント: {count}</p>
        </>
    )
        
}