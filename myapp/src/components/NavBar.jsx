import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link, Links } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
    <AppBar>
        <Toolbar>
            <h3>myapp</h3>&nbsp;&nbsp;
            <Link to="/">
            <Button variant='contained'color='success'>Login</Button> &nbsp;
             </Link> &nbsp;&nbsp;
             <Link to="/s">
             <Button variant='contained'color='success'>Signup</Button> &nbsp;
              </Link>&nbsp;&nbsp;
              <Link to="/state">
        <Button variant='contained'color='success'>state</Button> &nbsp;
              </Link>&nbsp;&nbsp;
              <Link to="/name">
        <Button variant='contained'color='success'>name</Button> &nbsp;
              </Link>&nbsp;&nbsp;
              <Link to="/Api">
<Button variant='contained'color='success'>Api</Button> &nbsp;
              </Link>&nbsp;&nbsp;
              
              
        </Toolbar>
    </AppBar>
    </div>
  )
}

export default NavBar
