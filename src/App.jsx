import React from 'react'
import Form from './components/Form'
import MessageList from './components/MessageList';
import './App.css';

const App = () => {
  return (
    <div className='app'>
      <div className="container">
          <Form/>
      </div>
      <MessageList/>
    </div>
  )
}

export default App