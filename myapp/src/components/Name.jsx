import { Button } from "@mui/material"
import { useState } from "react"

const Name = () => {
    var [name,setname]=useState()

    const inpt1=()=>{
        setname("React")
    }
    const inpt2=()=>{
    setname("javascript")     
    }
  const inpt3=()=>{
    setname("Html")
  }  
  return (
 <div>
     <br /><br /><br /><br />
    <h1>welcome to {name}</h1>
<Button variant='contained'color='success'onClick={inpt1}>react</Button>&nbsp;&nbsp;
<Button variant='contained'color='error'onClick={inpt2}>javascript</Button>&nbsp;&nbsp;
<Button variant='contained'color='warning'onClick={inpt3}>Html</Button>&nbsp;&nbsp;



       </div>
  )
}

export default Name
