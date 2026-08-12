function Add() {
    let Firstno = 10;
    let secondno = 20;
    let sum = firstno + secondno;
    
    return(
        <>
        
        <div>
            <h1>Sum of two numbers</h1>
            <hr></hr>
            <h2>Firstno: {firstno}</h2>
            <hr></hr>
            <h2>Secoondno: {secondno}</h2>
            <hr></hr>
            <h2>Sum: {sum}</h2>
            <hr></hr>
        </div>
        
        </>
    )
}

export default Add;