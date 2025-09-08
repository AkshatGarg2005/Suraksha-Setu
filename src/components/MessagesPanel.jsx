import React, { useState } from 'react';
import { 
  Card, 
  CardContent, 
  TextField, 
  Button, 
  Typography, 
  Box, 
  List, 
  ListItem, 
  ListItemText, 
  Chip, 
  Paper,
  Divider
} from '@mui/material';
import { Send, Message, AccessTime, CheckCircle, Schedule } from '@mui/icons-material';
import { format } from 'date-fns';
import { useMessages } from '../state/MessageContext';

const MessagesPanel = () => {
  const [messageContent, setMessageContent] = useState('');
  const [sending, setSending] = useState(false);
  const { sendFromResponder, getResponderMessages } = useMessages();
  
  const messages = getResponderMessages();

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!messageContent.trim()) return;
    
    setSending(true);
    sendFromResponder(messageContent);
    setMessageContent('');
    
    setTimeout(() => {
      setSending(false);
    }, 2000);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle sx={{ fontSize: 16, color: 'success.main' }} />;
      case 'pending':
        return <Schedule sx={{ fontSize: 16, color: 'warning.main' }} />;
      default:
        return <AccessTime sx={{ fontSize: 16, color: 'grey.500' }} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'success';
      case 'pending': return 'warning';
      default: return 'default';
    }
  };

  return (
    <Box>
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            <Send sx={{ mr: 1, verticalAlign: 'middle' }} />
            Send Message to Command Center
          </Typography>
          
          <Box component="form" onSubmit={handleSendMessage}>
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Your message"
              value={messageContent}
              onChange={(e) => setMessageContent(e.target.value)}
              placeholder="Report status, request assistance, or provide updates..."
              sx={{ mb: 2 }}
            />
            
            <Button
              type="submit"
              variant="contained"
              startIcon={<Send />}
              disabled={sending || !messageContent.trim()}
              fullWidth
            >
              {sending ? 'Sending...' : 'Send Message'}
            </Button>
          </Box>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            <Message sx={{ mr: 1, verticalAlign: 'middle' }} />
            Messages from Command Center
          </Typography>
          
          {messages.length === 0 ? (
            <Paper sx={{ p: 3, textAlign: 'center', backgroundColor: 'grey.50' }}>
              <Typography color="textSecondary">
                No messages from Command Center yet
              </Typography>
            </Paper>
          ) : (
            <List>
              {messages.map((message, index) => (
                <React.Fragment key={message.id}>
                  <ListItem alignItems="flex-start" sx={{ px: 0 }}>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                          <Typography variant="subtitle1" fontWeight="medium">
                            {message.sender}
                          </Typography>
                          <Chip
                            icon={getStatusIcon(message.status)}
                            label={message.status}
                            color={getStatusColor(message.status)}
                            size="small"
                            variant="outlined"
                          />
                          {message.type === 'hq_broadcast' && (
                            <Chip
                              label="BROADCAST"
                              color="info"
                              size="small"
                              variant="outlined"
                            />
                          )}
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography variant="body2" sx={{ mb: 1 }}>
                            {message.content}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            <AccessTime sx={{ fontSize: 12, mr: 0.5, verticalAlign: 'middle' }} />
                            {format(message.timestamp, 'MMM d, yyyy h:mm a')}
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                  {index < messages.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default MessagesPanel;