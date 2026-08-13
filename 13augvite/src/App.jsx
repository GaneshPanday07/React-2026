import {useState} from 'react'

function app() {
  let [count, setCount] = useState(12)
  function doIncrease() {
    count++;
    setCount(count)
    console.log(count, 'count Increase')
  }
  function doDecrease() {
    count--;
    setCount(count)
    console.log(count, 'count decrese')
  }
  return(
    <>
      <h1> We are going to learn Hook in react js</h1>
      <hr></hr>
      <h1>count value is : {count} </h1>
      <hr></hr>
      <input type="button" value="Increase" onClick={doIncrease}></input>
      <br></br>
      <br></br>
      <input type="button" value="Decrease" onClick={doDecrease}></input>
      <hr></hr>
      <h1>count value is : {count} </h1>

    </>
  )
}
export default app