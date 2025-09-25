import React from "react"
import { Math } from "../../component/Math"
import Card from "../../component/Card"
function App(){
      const title="Hello"
      const src="C:\\Users\\acer\\Pictures\\pic\\download.jpg"
  return(
    <div style={{textAlign:"center",marginTop:"50px"}}>
      <h1>Hello, React!</h1>
      <p>My first App</p>
      <Card title={title}/>
      <Math/>
    </div>
  )
}

export default App