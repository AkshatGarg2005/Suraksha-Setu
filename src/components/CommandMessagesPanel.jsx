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
  Divider,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import { 
  Send, 
  Message, 
  AccessTime, 
  CheckCircle, 
  Schedule, 
  Campaign,
  Reply 
} from '@mui/icons-material';
import { format } from 'date-fns';
import { useMessages } from '../state/MessageContext';

const CommandMessagesPanel = () => {
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [replyMessage, setReplyMessage] = useState('');
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyDialogOpen, setReplyDialogOpen] = useState(false);
  const [sendingBroadcast, setSendingBroadcast] = useState(false);
  const [sendingReply, setSendingReply] = useState(false);
  
  const { sendFromHQ, replyFromHQ, getHQMessages } = useMessages();
  
  const incomingMessages = getHQMessages();

  const handleBroadcast = async (e) => {
    e.preventDefault();
    if (!broadcastMessage.trim()) return;
    
    setSendingBroadcast(true);
    sendFromHQ(broadcastMessage);
    setBroadcastMessage('');
    
    setTimeout(() => {
      setSendingBroadcast(false);
    }, 1500);
  };

  const handleReply = async (e) => {
    e.preventDefault();
    if (!replyMessage.trim() || !selectedMessage) return;
    
    setSendingReply(true);
    replyFromHQ(selectedMessage.id, replyMessage);
    setReplyMessage('');
    setReplyDialogOpen(false);
    setSelectedMessage(null);
    
    setTimeout(() => {
      setSendingReply(false);
    }, 1500);
  };

  const openReplyDialog = (message) => {
    setSelectedMessage(message);
    setReplyDialogOpen(true);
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
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={{ height: 'fit-content' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                <Campaign sx={{ mr: 1, verticalAlign: 'middle' }} />
                Broadcast Message
              </Typography>
              
              <Box component="form" onSubmit={handleBroadcast}>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Broadcast to all responders"
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  placeholder="Send updates, instructions, or alerts to all field teams..."
                  sx={{ mb: 2 }}
                />
                
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<Campaign />}
                  disabled={sendingBroadcast || !broadcastMessage.trim()}
                  fullWidth
                  color="warning"
                >
                  {sendingBroadcast ? 'Broadcasting...' : 'Broadcast Message'}
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                <Message sx={{ mr: 1, verticalAlign: 'middle' }} />
                Incoming Messages
              </Typography>
              
              {incomingMessages.length === 0 ? (
                <Paper sx={{ p: 3, textAlign: 'center', backgroundColor: 'grey.50' }}>
                  <Typography color="textSecondary">
                    No incoming messages from responders
                  </Typography>
                </Paper>
              ) : (
                <List sx={{ maxHeight: 400, overflow: 'auto' }}>
                  {incomingMessages.map((message, index) => (
                    <React.Fragment key={message.id}>
                      <ListItem alignItems="flex-start" sx={{ px: 0 }}>
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, flexWrap: 'wrap' }}>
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
                              <Button
                                size="small"
                                startIcon={<Reply />}
                                onClick={() => openReplyDialog(message)}
                                variant="outlined"
                              >
                                Reply
                              </Button>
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
                      {index < incomingMessages.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Dialog 
        open={replyDialogOpen} 
        onClose={() => setReplyDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          Reply to {selectedMessage?.sender}
        </DialogTitle>
        <DialogContent>
          {selectedMessage && (
            <Box sx={{ mb: 2, p: 2, backgroundColor: 'grey.50', borderRadius: 1 }}>
              <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                Original message:
              </Typography>
              <Typography variant="body2">
                {selectedMessage.content}
              </Typography>
            </Box>
          )}
          
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Your reply"
            value={replyMessage}
            onChange={(e) => setReplyMessage(e.target.value)}
            placeholder="Type your response..."
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReplyDialogOpen(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleReply}
            variant="contained"
            disabled={sendingReply || !replyMessage.trim()}
            startIcon={<Send />}
          >
            {sendingReply ? 'Sending...' : 'Send Reply'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CommandMessagesPanel;