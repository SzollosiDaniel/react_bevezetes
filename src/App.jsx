import { useState } from 'react'
import './App.css'

function App() {
  const [duplicate,setDuplicate] = useState(1)
  function Duplicate() {
    setDuplicate(duplicate*2)
    console.log(duplicate)
  }
  const [plus,setPlus] = useState(1)
  function increase() {
    setPlus(plus+3)
  }
  const [half,setHalf] = useState(100)
  function Halve() {
    setHalf(half/2)
  }

  const [value,setValue] = useState(1000)
  function Multiply() {
    setValue(value*0.7)
  }

  return<>
      <header>
        <h1>React bevezetés</h1>
      </header>
      <main>
        <section>
          <h2>Első funkció</h2>
          <p>React komponensek</p>
          <p>*2</p>
          <i><b>{ duplicate }</b></i>
          <button onClick={Duplicate} >Duplicate</button>
          <br/>
          <p>+3</p>
          <i><b>{ plus }</b></i>
          <button onClick={increase} >Increase by 3</button>
          <br/>
          <p>/2</p>
          <i><b>{ half }</b></i>
          <button onClick={Halve} >Halve</button>
          <br/>
          <p>*0.7</p>
          <i><b>{ value }</b></i>
          <button onClick={Multiply} >Value's 78%</button>
        </section>
      </main>
      <footer>Név - osztály</footer>
    </>
}

export default App
