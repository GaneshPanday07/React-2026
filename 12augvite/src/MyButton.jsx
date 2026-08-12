function MyButton() {
    let count = 10;
    function doIncrease() {
        count = count + 1;
        console.log(count);
    }
    return(
        <>
            <h1>we will make a button over here</h1>
            <h1>count is : {count}</h1>
            <input type="button" value="Increase" onClick={doIncrease}></input>
            <h2>count is: {count} </h2>
        </>
    )
}
export default MyButton