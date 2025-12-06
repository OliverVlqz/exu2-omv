import { useState } from 'react'
import DiscountController from './modules/discount.controller'

function App() {
  const [data, setData] = useState({
    amount: '',
    discountPercentage: '',
  })
  const [result, setResult] = useState('')

  const handleChange = ({ target }) => {
    const { name, value } = target
    console.log(data)

    setData((prev) => {
      return {
        ...prev,
        [name]: value,
      }
    })
  }

  const calculateDiscount = async () =>
    setResult(await DiscountController.calculateDiscount(data))

  return (
    <>
      <nav className='navbar bg-body-tertiary'>
        <div className='container-fluid'>
          <a
            className='navbar-brand'
            href='#'
          >
            Oliver Martínez Velasquez - 10B
          </a>
        </div>
      </nav>

      <div className='container mt-5'>
        <h2>Calculadora de Descuentos</h2>
        <hr />
        <div className='row'>
          <div className='col-4'>
            <input
              onChange={(e) => handleChange(e)}
              name='amount'
              type='number'
              step='0.01'
              placeholder='Cantidad de dinero'
              className='form-control'
            />
          </div>
          <div className='col-4'>
            <input
              onChange={(e) => handleChange(e)}
              name='discountPercentage'
              type='number'
              step='0.01'
              min='1'
              max='100'
              placeholder='Descuento (%)'
              className='form-control'
            />
          </div>
          <div className='col-4'>
            <button
              onClick={() => calculateDiscount()}
              className='btn btn-success'
            >
              Calcular
            </button>
          </div>
        </div>
        <br />
        <h4>{result}</h4>
      </div>
    </>
  )
}

export default App
