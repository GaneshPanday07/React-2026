import { useState } from "react"
function SimpleIntrest() {
    let [principle, setPrinciple] = useState(0)
    let [rate, setRate] = useState(0)
    let [time, setTime] = useState(0)
    function getPriciple(e) {
        setPrinciple(e.target.value)   
    }
    function getRate(e) {
        setRate(e.target.value)
    }
    function getTime(e) {
        setTime(e.target.value)
    }
    

    return(
        <>
        
            <h1>Simple Intrest Calculator</h1>
            <table>
                <tr>
                    <td>Principle</td>
                    <td> <input type="text" onChange={getPrinciple}></input> </td>
                </tr>
                {principle}
                <tr>
                    <td>Rate</td>
                    <td> <input type="text" onChange={getRate}></input></td>
                </tr>
                {rate}
                <tr>
                    <td>Time</td>
                    <td> <input type="text" onChange={getTime}></input></td>
                </tr>
                {time}
                <tr>
                    <td>Result</td>
                    <td><input type="text"></input></td>
                </tr>
            </table>

        </>
    )
}
export default SimpleIntrest