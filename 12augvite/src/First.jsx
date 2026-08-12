function First() {
    let count = 12;
    let name = "Ram"
    let address = "12, Gomti nagar, Lucknow"
    return (
        <>
            <div>
                <h1>This is our First page</h1>
                <h2>Welcome to india</h2>
                <hr></hr>
                <h2>{count}</h2>
                <hr></hr>
                <h2>Name: {name}</h2>
                <hr></hr>
                <h2>Address: {address}</h2>
                <hr></hr>
            </div>
        </>
    )
}

export default First