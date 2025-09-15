import { useState } from "react"
import "./divisao.scss"

function calcular(){
    const [num1, setNum1] = useState(0)
    const [num2, setNum2 ] = useState(0)
    const [resultado, setResultado] = useState(0)

    function calcular() {
        let resultado = num1 / num2 
        setResultado(resultado)
    }

    return(
        <div className="conteiner">
            <h1>Exercicio B - Divisão</h1>
            <p className="text1">Informe os valores nos campos abaixo para calcular a divisão deles</p>
            <br />
            
            <div className="conta">
            <label>Numero 1</label>
            <br />
            <input value= {num1} onChange={(e) => setNum1(e.target.value)} />
            <br />
            <label>Numero 2</label>
            <br />
            <input value= {num2} onChange={(e) => setNum2(e.target.value)} />
            </div>
            
                <button className="sub" onClick={calcular}>Executar</button>
            <p>Resultado: {resultado}</p>
        </div>
    )
}

export default calcular ;