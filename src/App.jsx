import { useState } from 'react'
import "./App.css";
// import Form from "./Components/form/form";
import Demo from "./Components/Demo";

function App(){
  // const [color, setColor] = useState("White");

  return(
    // <div className='Container'>
    //   <h2>Color Change Box</h2>

    //   {/* Box */}
    //   <div className='box' style={{backgroundColor: color}}></div>

    //   {/* Radio Button */}
    //   <div className='radio-Group'>
    //     <label > <input type="radio" name='Color' onChange={() => setColor("red")}/> Red </label><br />
    //     <label > <input type="radio" name='Color' onChange={() => setColor("yellow")}/> Yellow </label><br />
    //     <label > <input type="radio" name='Color' onChange={() => setColor("Blue")}/> Blue</label><br />
    //   </div>
    // </div>

    <div>
      {/* <Form /> */}
      <Demo />
    </div>
  );
}

export default App;



