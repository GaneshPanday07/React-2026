import 'bootstrap/dist/css/bootstrap.min.css'
import { Container, Row, Col, Form} from 'react-bootstrap'
import { useState } from 'react'
function Add() {
    let [firstNumber, setFirstNumber] = useState(0)
    let [secondNumber, setSecondNumber] = useState(0)
   let [result, setResult] = useState(0)
    function getFirstNumber(e) {
        firstNumber = e.target.value
        setFirstNumber(firstNumber)
        calculate()
    }
    function getSecondNumber(e) {
        secondNumber = e.target.value
        setSecondNumber(secondNumber)
        calculate()
    }
    
    function calculate() {
        setResult(parseInt(firstNumber) +parseInt(secondNumber))
    }
    

    return (
        
            <Container className='d-flex align-items-center justify-content-center min-vh-100'>
                <Row className='w-100 justify-content-center'>
                    <Col xs={12} md={6} lg={6} className="border p-4 rounded bg-white">
                    <h3 className="text-center text-danger">Simple Intrest Calculater</h3><br></br>
                        <Form>
                            <Form.Group>
                                <Form.Label>FirstNumber:</Form.Label>
                                <Form.Control type="number" onChange={getFirstNumber}></Form.Control>
                            </Form.Group>
                            {firstNumber}     
                            <Form.Group>
                                <Form.Label>SecondNumber:</Form.Label>
                                <Form.Control type="number" onChange={getSecondNumber}></Form.Control>
                            </Form.Group>
                            {secondNumber}
                            <Form.Group>
                                <Form.Label>Result </Form.Label>
                                <Form.Control type="number" value={result}></Form.Control>
                            </Form.Group>
                        </Form>
                    </Col>
                </Row>
            </Container>
    )
}

export default Add