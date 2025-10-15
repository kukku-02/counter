import React from 'react'
import { Container, Navbar } from 'react-bootstrap'

function Header() {
  return (
    <div>
      <Navbar className="bg-primary">
        <Container>
          <Navbar.Brand className='text-light fw-bolder'>
            
            Counter_App
          </Navbar.Brand>
        </Container>
      </Navbar>
    </div>
  )
}

export default Header
