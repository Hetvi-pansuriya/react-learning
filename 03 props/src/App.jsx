import React from 'react'
import Card from './components/card'

const App = () => {
  return (
    <div className="parent">
      <Card user='Hetvi' age={19} img='https://images.unsplash.com/photo-1779863897195-97ad55817258?q=80&w=694&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="C" />' />
      <Card user='Hihi' age={20} img='https://images.unsplash.com/photo-1777863073427-63ea42020da9?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'  />
      <Card user='Hahaha' age={18} img='https://images.unsplash.com/photo-1778004930342-91a0353fc283?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'  />
    </div>
  )
}

export default App