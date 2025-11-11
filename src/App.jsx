import { useState } from "react";


const App = ()=>{

  const [count,setCount]= useState(0);

  const inc =()=>{
    setCount(count+1);
  }

  const dec =()=>{
    setCount(count-1);
  }
    return(
      <div >
        <h1>COUNTER APP</h1>
        <br />
        <div className="ctn">
        <h1>Counter:{count}</h1>
        <button onClick={()=>{inc()}}>INCREMENT</button>
        <button onClick={()=>{dec()}}>DECREMENT</button>
        </div>
      </div>
    )
}

export default App;