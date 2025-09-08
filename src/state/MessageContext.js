import React, { createContext, useContext, useState } from 'react';
import { format } from 'date-fns';

const MessageContext = createContext({});

export const useMessages = () => {
  const context = useContext(MessageContext);
  if (!context) {
    throw new Error('useMessages must be used within a MessageProvider');
  }
  return context;
};

export const MessageProvider = ({ children }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'responder_to_hq',
      sender: 'Responder Team Alpha',
      content: 'Requesting medical supplies at Grid B4. 15 injured civilians.',
      timestamp: new Date(Date.now() - 3600000),
      status: 'delivered'
    },
    {
      id: 2,
      type: 'hq_to_responder',
      sender: 'Command Center',
      content: 'Medical team dispatched to your location. ETA 10 minutes.',
      timestamp: new Date(Date.now() - 3000000),
      status: 'delivered',
      replyTo: 1
    },
    {
      id: 3,
      type: 'broadcast',
      sender: 'Command Center',
      content: 'Weather alert: Heavy rain expected in next 2 hours. All teams seek shelter.',
      timestamp: new Date(Date.now() - 1800000),
      status: 'delivered'
    }
  ]);

  const sendFromResponder = (content, sender = 'Responder Team') => {
    const newMessage = {
      id: Date.now(),
      type: 'responder_to_hq',
      sender,
      content,
      timestamp: new Date(),
      status: 'pending'
    };
    
    setMessages(prev => [...prev, newMessage]);
    
    setTimeout(() => {
      setMessages(prev => 
        prev.map(msg => 
          msg.id === newMessage.id 
            ? { ...msg, status: 'delivered' }
            : msg
        )
      );
    }, 2000);
    
    return newMessage.id;
  };

  const sendFromHQ = (content, sender = 'Command Center') => {
    const newMessage = {
      id: Date.now(),
      type: 'hq_broadcast',
      sender,
      content,
      timestamp: new Date(),
      status: 'pending'
    };
    
    setMessages(prev => [...prev, newMessage]);
    
    setTimeout(() => {
      setMessages(prev => 
        prev.map(msg => 
          msg.id === newMessage.id 
            ? { ...msg, status: 'delivered' }
            : msg
        )
      );
    }, 1500);
    
    return newMessage.id;
  };

  const replyFromHQ = (replyToId, content, sender = 'Command Center') => {
    const newMessage = {
      id: Date.now(),
      type: 'hq_to_responder',
      sender,
      content,
      timestamp: new Date(),
      status: 'pending',
      replyTo: replyToId
    };
    
    setMessages(prev => [...prev, newMessage]);
    
    setTimeout(() => {
      setMessages(prev => 
        prev.map(msg => 
          msg.id === newMessage.id 
            ? { ...msg, status: 'delivered' }
            : msg
        )
      );
    }, 1500);
    
    return newMessage.id;
  };

  const getResponderMessages = () => {
    return messages.filter(msg => 
      msg.type === 'hq_to_responder' || 
      msg.type === 'hq_broadcast' || 
      msg.type === 'broadcast'
    ).sort((a, b) => b.timestamp - a.timestamp);
  };

  const getHQMessages = () => {
    return messages.filter(msg => 
      msg.type === 'responder_to_hq'
    ).sort((a, b) => b.timestamp - a.timestamp);
  };

  const getAllMessages = () => {
    return messages.sort((a, b) => b.timestamp - a.timestamp);
  };

  const value = {
    messages,
    sendFromResponder,
    sendFromHQ,
    replyFromHQ,
    getResponderMessages,
    getHQMessages,
    getAllMessages
  };

  return (
    <MessageContext.Provider value={value}>
      {children}
    </MessageContext.Provider>
  );
};