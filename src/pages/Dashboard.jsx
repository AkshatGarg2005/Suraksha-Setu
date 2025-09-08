import React, { useState } from 'react';
import { 
  Container, 
  Box, 
  Tabs, 
  Tab, 
  Paper, 
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon
} from '@mui/material';
import { 
  Map, 
  Report, 
  Home, 
  Message,
  Person,
  LocalHospital,
  Restaurant,
  Deck
} from '@mui/icons-material';
import MapView from '../components/MapView';
import SituationCardForm from '../components/SituationCardForm';
import MessagesPanel from '../components/MessagesPanel';

const MOCK_SHELTERS = [
  { id: 1, name: 'Golden Gate Shelter', capacity: 100, occupied: 65, distance: '0.8 km' },
  { id: 2, name: 'Mission Bay Center', capacity: 150, occupied: 145, distance: '1.2 km' },
  { id: 3, name: 'Presidio Safe Zone', capacity: 80, occupied: 25, distance: '2.1 km' },
  { id: 4, name: 'Castro Community Hub', capacity: 120, occupied: 95, distance: '2.8 km' }
];

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`dashboard-tabpanel-${index}`}
      aria-labelledby={`dashboard-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ py: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

const Dashboard = () => {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const getShelterCapacityColor = (occupied, capacity) => {
    const percentage = (occupied / capacity) * 100;
    if (percentage <= 70) return 'success';
    if (percentage <= 99) return 'warning';
    return 'error';
  };

  const getShelterCapacityLabel = (occupied, capacity) => {
    const percentage = Math.round((occupied / capacity) * 100);
    return `${occupied}/${capacity} (${percentage}%)`;
  };

  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 2 }}>
        <Typography variant="h4" gutterBottom>
          Responder Dashboard
        </Typography>
        
        <Paper sx={{ width: '100%' }}>
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{ borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab 
              icon={<Map />} 
              label="Map & Safe Route" 
              iconPosition="start"
            />
            <Tab 
              icon={<Report />} 
              label="Situation Cards" 
              iconPosition="start"
            />
            <Tab 
              icon={<Home />} 
              label="Shelters & Load" 
              iconPosition="start"
            />
            <Tab 
              icon={<Message />} 
              label="Messages" 
              iconPosition="start"
            />
          </Tabs>

          <TabPanel value={tabValue} index={0}>
            <Box sx={{ height: '70vh' }}>
              <MapView />
            </Box>
            <Box sx={{ mt: 2 }}>
              <Typography variant="h6" gutterBottom>
                Navigation Instructions
              </Typography>
              <Paper sx={{ p: 2, backgroundColor: 'info.light', color: 'info.contrastText' }}>
                <Typography variant="body2">
                  • Click "Locate Me" to use GPS or click on the map to set your position
                  • Blue dashed line shows recommended safe route to nearest available shelter
                  • Green markers: Shelters | Red markers: Road closures | Orange markers: Situation reports
                </Typography>
              </Paper>
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            <SituationCardForm />
          </TabPanel>

          <TabPanel value={tabValue} index={2}>
            <Typography variant="h5" gutterBottom>
              Shelter Capacity Status
            </Typography>
            
            <Grid container spacing={2}>
              {MOCK_SHELTERS.map(shelter => (
                <Grid item xs={12} md={6} key={shelter.id}>
                  <Card>
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Home color="primary" />
                          <Typography variant="h6">
                            {shelter.name}
                          </Typography>
                        </Box>
                        <Typography variant="body2" color="textSecondary">
                          {shelter.distance}
                        </Typography>
                      </Box>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Chip
                          label={getShelterCapacityLabel(shelter.occupied, shelter.capacity)}
                          color={getShelterCapacityColor(shelter.occupied, shelter.capacity)}
                          icon={<Person />}
                          sx={{ flexGrow: 1, justifyContent: 'flex-start' }}
                        />
                        
                        {shelter.occupied >= shelter.capacity && (
                          <Chip
                            label="FULL"
                            color="error"
                            size="small"
                            variant="outlined"
                          />
                        )}
                      </Box>
                      
                      <Box sx={{ mt: 2 }}>
                        <Typography variant="body2" color="textSecondary">
                          Available: {Math.max(0, shelter.capacity - shelter.occupied)} spaces
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
            
            <Box sx={{ mt: 3 }}>
              <Paper sx={{ p: 2, backgroundColor: 'warning.light', color: 'warning.contrastText' }}>
                <Typography variant="body2" sx={{ fontWeight: 'bold', mb: 1 }}>
                  Legend:
                </Typography>
                <Typography variant="body2">
                  🟢 Green: ≤70% capacity | 🟡 Amber: 71-99% capacity | 🔴 Red: ≥100% capacity (Full)
                </Typography>
              </Paper>
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={3}>
            <MessagesPanel />
          </TabPanel>
        </Paper>
      </Box>
    </Container>
  );
};

export default Dashboard;