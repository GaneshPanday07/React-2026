import { useState } from "react"
import { Button } from "react-bootstrap"
function ColorChanger() {
    let [color, setColor] = useState('pink')
    return(
        
        <div>
            <h1>Current color is: {color}</h1>
            <div style={{
                height: '300px',
                width: '300px',
                border: '2px solid black',
                margin: '50px',
                backgroundColor: color
            }}>

            </div>
            <Button variant="primary" className = "m-3" onClick = {() => setColor('blue')}>Blue</Button>
            <Button variant="danger" className = "m-3" onClick = {()=> selColor('red')}>Red</Button>
            <Button variant="success" className = "m-3" onClick = {() => setColor('green')}>Green</Button>
            
        </div>

    )
}
 
export default ColorChanger