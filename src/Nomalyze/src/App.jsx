import { useState } from 'react'
import { Button } from "../src/components/Button.jsx"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="card">
        <Button 
        text="hello" 
        bvariant = "green" 
        tvariant = "textStyle1"
        arrow = {false}
        onClick={() => {}}
        />
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
