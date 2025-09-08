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
  ListItemIcon,
  Badge,
  IconButton,
  Fade,
  Grow,
  LinearProgress,
  Avatar,
  Divider
} from '@mui/material';
import { 
  Map, 
  Report, 
  Home, 
  Message,
  Person,
  LocalHospital,
  Restaurant,
  Deck,
  LocationOn,
  Refresh,
  TrendingUp,
  Warning,
  CheckCircle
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
  const [refreshing, setRefreshing] = useState(false);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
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
      <Box sx={{ py: 3 }}>
        {/* Enhanced Header */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          mb: 4,
          p: 3,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: 3,
          color: 'white',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
        }}>
          <Box>
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
              Responder Dashboard
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.9 }}>
              Emergency Response Coordination
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton 
              onClick={handleRefresh}
              sx={{ 
                bgcolor: 'rgba(255,255,255,0.2)',
                color: 'white',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' }
              }}
              disabled={refreshing}
            >
              <Refresh sx={{ animation: refreshing ? 'spin 1s linear infinite' : 'none' }} />
            </IconButton>
            <Badge badgeContent={4} color="error">
              <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)' }}>
                <Person />
              </Avatar>
            </Badge>
          </Box>
        </Box>
        
        <Paper sx={{ 
          width: '100%', 
          borderRadius: 3,
          overflow: 'hidden',
          boxShadow: '0 8px 32px rgba(0,0,0,0.08)'
        }}>
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{ 
              borderBottom: 1, 
              borderColor: 'divider',
              '& .MuiTab-root': {
                minHeight: 72,
                textTransform: 'none',
                fontSize: '1rem',
                fontWeight: 600,
                '&.Mui-selected': {
                  color: 'primary.main',
                }
              },
              '& .MuiTabs-indicator': {
                height: 3,
                borderRadius: '3px 3px 0 0'
              }
            }}
          >
            <Tab 
              icon={<Badge badgeContent={refreshing ? <LocationOn /> : null} color="primary"><Map /></Badge>} 
              label="Map & Navigation" 
              iconPosition="start"
            />
            <Tab 
              icon={<Badge badgeContent="3" color="warning"><Report /></Badge>} 
              label="Situation Reports" 
              iconPosition="start"
            />
            <Tab 
              icon={<Badge badgeContent="4" color="info"><Home /></Badge>} 
              label="Shelters & Load" 
              iconPosition="start"
            />
            <Tab 
              icon={<Badge badgeContent="7" color="error"><Message /></Badge>} 
              label="Communications" 
              iconPosition="start"
            />
          </Tabs>

          <TabPanel value={tabValue} index={0}>
            <Fade in={tabValue === 0} timeout={500}>
              <Box>
                <Box sx={{ 
                  height: '70vh', 
                  borderRadius: 2,
                  overflow: 'hidden',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                  border: '1px solid',
                  borderColor: 'divider'
                }}>
                  <MapView />
                </Box>
                
                <Grid container spacing={2} sx={{ mt: 2 }}>
                  <Grid item xs={12} md={8}>
                    <Card sx={{ 
                      background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)',
                      borderRadius: 2
                    }}>
                      <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                          <LocationOn color="primary" />
                          <Typography variant="h6" color="primary">
                            Navigation Guide
                          </Typography>
                        </Box>
                        <List dense>
                          <ListItem>
                            <ListItemIcon><CheckCircle fontSize="small" color="success" /></ListItemIcon>
                            <ListItemText primary="Click 'Locate Me' to enable GPS positioning" />
                          </ListItem>
                          <ListItem>
                            <ListItemIcon><CheckCircle fontSize="small" color="success" /></ListItemIcon>
                            <ListItemText primary="Blue path shows optimal safe route to shelters" />
                          </ListItem>
                          <ListItem>
                            <ListItemIcon><CheckCircle fontSize="small" color="success" /></ListItemIcon>
                            <ListItemText primary="Color-coded markers for quick identification" />
                          </ListItem>
                        </List>
                      </CardContent>
                    </Card>
                  </Grid>
                  
                  <Grid item xs={12} md={4}>
                    <Card sx={{ height: '100%' }}>
                      <CardContent>
                        <Typography variant="h6" gutterBottom color="text.secondary">
                          Legend
                        </Typography>
                        <List dense>
                          <ListItem sx={{ py: 0.5 }}>
                            <Chip label="Shelters" color="success" size="small" sx={{ mr: 1, minWidth: 80 }} />
                            <Typography variant="body2">Available facilities</Typography>
                          </ListItem>
                          <ListItem sx={{ py: 0.5 }}>
                            <Chip label="Closures" color="error" size="small" sx={{ mr: 1, minWidth: 80 }} />
                            <Typography variant="body2">Road blocks</Typography>
                          </ListItem>
                          <ListItem sx={{ py: 0.5 }}>
                            <Chip label="Reports" color="warning" size="small" sx={{ mr: 1, minWidth: 80 }} />
                            <Typography variant="body2">Incident locations</Typography>
                          </ListItem>
                        </List>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </Box>
            </Fade>
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            <SituationCardForm />
          </TabPanel>

          <TabPanel value={tabValue} index={2}>
            <Fade in={tabValue === 2} timeout={500}>
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h5" sx={{ fontWeight: 600, color: 'text.primary' }}>
                    Shelter Availability
                  </Typography>
                  <Chip 
                    icon={<TrendingUp />} 
                    label="Real-time Status" 
                    color="info" 
                    variant="outlined"
                  />
                </Box>
                
                <Grid container spacing={3}>
                  {MOCK_SHELTERS.map((shelter, index) => {
                    const occupancyRate = (shelter.occupied / shelter.capacity) * 100;
                    return (
                      <Grid item xs={12} md={6} lg={4} key={shelter.id}>
                        <Grow in={tabValue === 2} timeout={500 + index * 100}>
                          <Card sx={{ 
                            height: '100%',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              transform: 'translateY(-4px)',
                              boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
                            },
                            border: occupancyRate >= 100 ? '2px solid' : '1px solid',
                            borderColor: occupancyRate >= 100 ? 'error.main' : 'divider'
                          }}>
                            <CardContent>
                              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                  <Avatar sx={{ 
                                    bgcolor: getShelterCapacityColor(shelter.occupied, shelter.capacity) + '.light',
                                    width: 40, height: 40
                                  }}>
                                    <Home color={getShelterCapacityColor(shelter.occupied, shelter.capacity)} />
                                  </Avatar>
                                  <Box>
                                    <Typography variant="h6" sx={{ lineHeight: 1.2 }}>
                                      {shelter.name}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                      {shelter.distance}
                                    </Typography>
                                  </Box>
                                </Box>
                                {occupancyRate >= 100 && (
                                  <Warning color="error" />
                                )}
                              </Box>
                              
                              <Box sx={{ mb: 2 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                                  <Typography variant="body2" color="text.secondary">
                                    Occupancy
                                  </Typography>
                                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                    {getShelterCapacityLabel(shelter.occupied, shelter.capacity)}
                                  </Typography>
                                </Box>
                                <LinearProgress 
                                  variant="determinate" 
                                  value={Math.min(occupancyRate, 100)}
                                  color={getShelterCapacityColor(shelter.occupied, shelter.capacity)}
                                  sx={{ 
                                    height: 8, 
                                    borderRadius: 4,
                                    bgcolor: 'grey.200'
                                  }}
                                />
                              </Box>
                              
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Box>
                                  <Typography variant="body2" color="text.secondary">
                                    Available Spaces
                                  </Typography>
                                  <Typography variant="h6" color={occupancyRate >= 100 ? 'error.main' : 'success.main'}>
                                    {Math.max(0, shelter.capacity - shelter.occupied)}
                                  </Typography>
                                </Box>
                                
                                <Chip
                                  label={occupancyRate >= 100 ? 'FULL' : occupancyRate >= 90 ? 'CRITICAL' : 'AVAILABLE'}
                                  color={occupancyRate >= 100 ? 'error' : occupancyRate >= 90 ? 'warning' : 'success'}
                                  size="small"
                                  sx={{ fontWeight: 600 }}
                                />
                              </Box>
                            </CardContent>
                          </Card>
                        </Grow>
                      </Grid>
                    );
                  })}
                </Grid>
                
                <Card sx={{ mt: 3, background: 'linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                      <Warning color="warning" />
                      <Typography variant="h6" color="warning.main">
                        Capacity Guidelines
                      </Typography>
                    </Box>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={4}>
                        <Chip label="Available (≤70%)" color="success" sx={{ mr: 1 }} />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <Chip label="Critical (71-99%)" color="warning" sx={{ mr: 1 }} />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <Chip label="Full (≥100%)" color="error" sx={{ mr: 1 }} />
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Box>
            </Fade>
          </TabPanel>

          <TabPanel value={tabValue} index={3}>
            <Fade in={tabValue === 3} timeout={500}>
              <Box>
                <MessagesPanel />
              </Box>
            </Fade>
          </TabPanel>
        </Paper>
      </Box>
    </Container>
  );
};

export default Dashboard;