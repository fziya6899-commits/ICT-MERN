import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const Statebasics = () =>{
const[name,setname]=useState("Adarshin")
const [a,seta]=useState()
  const inputHandler = (e) =>{
    console.log(e.target.value)
    setname(e.target.value)
  }

  const submit=()=>{
    seta(name);
  }
  return (
    <div>
      <br /><br /><br />
     <h1>welcome {a}</h1>
     <TextField variant='outlined' onChange={inputHandler}/><br /><br />
    <Button variant='contained' onClick={submit}>add</Button>
    



    </div>
  )
}


export default Statebasics
