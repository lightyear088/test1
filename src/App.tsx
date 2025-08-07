import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import { Counter } from './components/Counter'

function App() {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(true)


  const fun = () => {
    setCount((count) => count + 1)
    console.log(count % 2 == 1)
    setIsVisible(count % 2 == 1)
  }
  const fun1 = () => {
    setCount((count) => count + 1)
    console.log(count % 2 == 1)
    setIsVisible(count % 2 == 1)
  }


  return (
    <>
      <div>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={fun}>
          <button onClick={fun1}>тык</button>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <div>
        {
          isVisible ? <Counter click={setCount} value={count}></Counter> : <></>
        }
      </div>

    </>
  )
}

export default App
