
import { useState } from 'react';
export function App() {

const [show , setShow] = useState(false);
  return (
    <div>
      <h1>Nadeem Joyia</h1>
      <p>Welcome to my app!</p>
,<button onClick={()=>setShow(!show)}>{show ? "Hide" :"Show" }Detaile</button>
{show && 
<div>
<h2>full stack developer</h2>
<p>am passionated with my work</p>  
 </div>}
    </div>
    
  )
}
export default App;