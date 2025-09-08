import React, { useState } from 'react';
import { 
  Card, 
  CardContent, 
  TextField, 
  Button, 
  Typography, 
  Box, 
  Chip, 
  Alert, 
  Grid, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem,
  List,
  ListItem,
  ListItemText,
  ListItemIcon
} from '@mui/material';
import { Report, Person, LocalHospital, Home, Restaurant } from '@mui/icons-material';
import { format } from 'date-fns';

const MOCK_REPORTS = [
  {
    id: 1,
    timestamp: new Date(Date.now() - 7200000),
    people: 12,
    needs: 'Medical supplies, food, water',
    location: 'Grid B4',
    priority: 'high'
  },
  {
    id: 2,
    timestamp: new Date(Date.now() - 5400000),
    people: 8,
    needs: 'Shelter, blankets',
    location: 'Grid C2',
    priority: 'medium'
  },
  {
    id: 3,
    timestamp: new Date(Date.now() - 3600000),
    people: 25,
    needs: 'Food, water, medical attention',
    location: 'Grid A1',
    priority: 'high'
  },
  {
    id: 4,
    timestamp: new Date(Date.now() - 1800000),
    people: 5,
    needs: 'Transportation',
    location: 'Grid D3',
    priority: 'low'
  }
];

const SituationCardForm = () => {
  const [formData, setFormData] = useState({
    people: '',
    needs: '',
    location: '',
    priority: 'medium'
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field) => (event) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      setShowSuccess(true);
      setFormData({
        people: '',
        needs: '',
        location: '',
        priority: 'medium'
      });
      setLoading(false);
      
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    }, 1500);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  const getPriorityIcon = (needs) => {
    if (needs.toLowerCase().includes('medical')) return <LocalHospital />;
    if (needs.toLowerCase().includes('shelter')) return <Home />;
    if (needs.toLowerCase().includes('food')) return <Restaurant />;
    return <Report />;
  };

  return (
    <Box>
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            <Report sx={{ mr: 1, verticalAlign: 'middle' }} />
            Report Situation
          </Typography>
          
          {showSuccess && (
            <Alert severity="success" sx={{ mb: 2 }}>
              Situation report submitted successfully! Command Center has been notified.
            </Alert>
          )}
          
          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Number of People"
                  type="number"
                  value={formData.people}
                  onChange={handleInputChange('people')}
                  required
                  inputProps={{ min: 1 }}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Location (Grid Reference)"
                  value={formData.location}
                  onChange={handleInputChange('location')}
                  required
                  placeholder="e.g., Grid B4"
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel>Priority Level</InputLabel>
                  <Select
                    value={formData.priority}
                    onChange={handleInputChange('priority')}
                    label="Priority Level"
                  >
                    <MenuItem value="low">Low</MenuItem>
                    <MenuItem value="medium">Medium</MenuItem>
                    <MenuItem value="high">High</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Needs Description"
                  multiline
                  rows={3}
                  value={formData.needs}
                  onChange={handleInputChange('needs')}
                  required
                  placeholder="Describe what assistance is needed (medical, food, shelter, etc.)"
                />
              </Grid>
              
              <Grid item xs={12}>
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  disabled={loading}
                  startIcon={<Report />}
                >
                  {loading ? 'Submitting Report...' : 'Submit Situation Report'}
                </Button>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Recent Reports
          </Typography>
          
          <List>
            {MOCK_REPORTS.map((report, index) => (
              <ListItem key={report.id} divider={index < MOCK_REPORTS.length - 1}>
                <ListItemIcon>
                  {getPriorityIcon(report.needs)}
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <Typography variant="subtitle2">
                        {report.location}
                      </Typography>
                      <Chip 
                        label={`${report.people} people`} 
                        size="small" 
                        icon={<Person />}
                      />
                      <Chip 
                        label={report.priority.toUpperCase()} 
                        color={getPriorityColor(report.priority)}
                        size="small"
                      />
                    </Box>
                  }
                  secondary={
                    <Box>
                      <Typography variant="body2" sx={{ mb: 0.5 }}>
                        {report.needs}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        {format(report.timestamp, 'MMM d, yyyy h:mm a')}
                      </Typography>
                    </Box>
                  }
                />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>
    </Box>
  );
};

export default SituationCardForm;