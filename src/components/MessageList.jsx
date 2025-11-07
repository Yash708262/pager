import React, {useState, useEffect } from 'react';
import axios from 'axios'

const MessageList = () => {
    const [messages, setMessages] = useState([]);

    const fetchMessages = async () => {
        const response = await axios.get('https://pager-7ab0c-default-rtdb.asia-southeast1.firebasedatabase.app/message.json')
        .then(response => {
            console.log(response)
            let MessageList = [];
            for(let messageId in response.data){
                MessageList.push(response.data[messageId])
            }
            MessageList.reverse();
            let messageListDisplay = MessageList.slice(0, 5);
            setMessages(messageListDisplay)
        })
    }

    useEffect(() => {
        fetchMessages()
    }, [])
  return (
    <div className='message-container'>
        {messages.length > 0 && messages.map(message => {
            return (
                <div className='message-card'>
                    <div className="user-name">{message.name}</div>
                    <div className="user-message">{message.message}</div>
                </div>
            )
        })}
    </div>
  )
}

export default MessageList