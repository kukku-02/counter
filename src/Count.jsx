


import { Button } from 'react-bootstrap'
import React, { useState, useEffect } from 'react'

function Counter() {
  const [counter, setCounter] = useState(0)
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCounter(prev => prev + 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  function resetCounter() {
    setCounter(0)
  }

  return (
    <div>
      <div className="container border" style={{ marginTop: "200px" }}>
        <div className="text-center">
          <h1 className='text-success p-2'>Counter Application</h1>
          <h1 className='fw-bolder'>{counter}</h1>
        </div>

        <div className="text-center p-3">
          <Button className='m-3 bg-warning border-warning' onClick={resetCounter}>
            Reset
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Counter
