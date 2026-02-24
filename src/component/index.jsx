import { useState } from "react"
import QRCode from "react-qr-code"
import "./style.css"

export const QRcodeGenerator = ()=>{
    const [input,setInput] = useState('')
    const [qr, setQr] = useState('')

    const Generate = ()=>{
        setQr(input)
    }


    return(
        <>
        <div className="upper">
            <input onChange={(e)=>setInput(e.target.value)} name="input" placeholder="value for qr code" ></input>
            <button disabled = {input && input.trim() !== '' ? false : true}onClick={Generate}>Generate</button>
        </div>
        <div>
         <QRCode value={qr} size={200}/>
        </div>
        </>
    )
}