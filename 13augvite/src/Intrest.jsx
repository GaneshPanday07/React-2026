import 'bootstrap/dist/css/bootstrap.min.css'
import { Container, Row, Col, Form} from 'react-bootstrap'
import { useState } from 'react'
function Intrest() {
    let [principle, setPrinciple] = useState(0)
    let [rate, setRate] = useState(0)
    let [time, setTime] = useState(0)
   let [result, setResult] = useState(0)
    function getPrinciple(e) {
        principle = e.target.value
        setPrinciple(principle)
        calculateIntrest()
    }
    function getRate(e) {
        rate = e.target.value
        setRate(rate)
        calculateIntrest()
    }
    function getTime(e) {
        time = e.target.value
        setTime(time)
        calculateIntrest()
    }
    function calculateIntrest() {
        setResult(principle*rate*time/100)
    }
    

    return (
        
            <Container className='d-flex align-items-center justify-content-center min-vh-100'>
                <Row className='w-100 justify-content-center'>
                    <Col xs={12} md={6} lg={6} className="border p-4 rounded bg-white">
                    <h3 className="text-center text-danger">Simple Intrest Calculater</h3><br></br>
                        <Form>
                            <Form.Group>
                                <Form.Label>principle</Form.Label>
                                <Form.Control type="text" onChange={getPrinciple}></Form.Control>
                            </Form.Group>
                            {principle}     
                            <Form.Group>
                                <Form.Label>Rate</Form.Label>
                                <Form.Control type="text" onChange={getRate}></Form.Control>
                            </Form.Group>
                            {rate}
                            <Form.Group>
                                <Form.Label>Time</Form.Label>
                                <Form.Control type="text" onChange={getTime}></Form.Control>
                            </Form.Group>
                            {time}
                            <Form.Group>
                                <Form.Label>Result</Form.Label>
                                <Form.Control type="text" value={result}></Form.Control>
                            </Form.Group>
                        </Form>
                    </Col>
                </Row>
            </Container>
        
    )
}
export default Intrest