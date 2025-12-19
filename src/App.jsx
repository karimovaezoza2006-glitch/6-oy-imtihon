import { useState } from "react";
import Children from "./Children";

 

 const App= ()=>{
  const [count, setCount] = useState(0)
  console.log("render")


  // fetch("https://jsonplaceholder.typicode.com/users").then(res=> res.json()).then((data)=>console.log(data))
  return  <div>

    <button onClick={()=> setCount((p)=>p+1)}>+</button>
    <span>{count}</span>
    <button onClick={()=> setCount((p)=>p-1)}>-</button>
    <Children count={count}/>
  </div>
 }
 export default App;