import React from "react"
import { Math } from "../../component/Math"
import Card from "../../component/Card"
function App(){
      const title="Hello"
      const src="https://picsum.photos/200/300"
  return(
    <div style={{textAlign:"center",marginTop:"50px"}}>
      <h1>Hello, React!</h1>
      <p>My first App</p>
      <Card title={title} imageUrl={src}/>
      <Math/>
    </div>
  )
}

export default App