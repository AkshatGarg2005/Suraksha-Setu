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
  Button,
  TextField,
  InputAdornment,
  Badge,
  IconButton,
  Fade,
  Grow,
  LinearProgress,
  Avatar,
  Divider,
  Alert
} from '@mui/material';
import { 
  Map, 
  Assignment, 
  Home, 
  Message,
  Person,
  CheckCircle,
  Cancel,
  Search,
  Verified,
  PriorityHigh,
  DirectionsRun,
  Refresh,
  Dashboard as DashboardIcon,
  Warning,
  TrendingUp,
  LocationOn,
  Security
} from '@mui/icons-material';
import MapView from '../components/MapView';
import CommandMessagesPanel from '../components/CommandMessagesPanel';

const MOCK_KPI_DATA = {
  totalReports: 47,
  verifiedReports: 31,
  peopleReported: 128,
  overloadedShelters: 3
};

const MOCK_REPORTS = [
  {
    id: 1,
    timestamp: new Date(Date.now() - 7200000),
    people: 12,
    needs: 'Medical supplies, food, water',
    location: 'Grid B4',
    priority: 'high',
    verified: false
  },
  {
    id: 2,
    timestamp: new Date(Date.now() - 5400000),
    people: 8,
    needs: 'Shelter, blankets',
    location: 'Grid C2',
    priority: 'medium',
    verified: true
  },
  {
    id: 3,
    timestamp: new Date(Date.now() - 3600000),
    people: 25,
    needs: 'Food, water, medical attention',
    location: 'Grid A1',
    priority: 'high',
    verified: false
  },
  {
    id: 4,
    timestamp: new Date(Date.now() - 1800000),
    people: 5,
    needs: 'Transportation',
    location: 'Grid D3',
    priority: 'low',
    verified: true
  },
  {
    id: 5,
    timestamp: new Date(Date.now() - 900000),
    people: 15,
    needs: 'Medical emergency, first aid',
    location: 'Grid E1',
    priority: 'high',
    verified: false
  }
];

const MOCK_SHELTERS = [
  { id: 1, name: 'Golden Gate Shelter', capacity: 100, occupied: 65, location: 'Grid A3' },
  { id: 2, name: 'Mission Bay Center', capacity: 150, occupied: 145, location: 'Grid B2' },
  { id: 3, name: 'Presidio Safe Zone', capacity: 80, occupied: 25, location: 'Grid C1' },
  { id: 4, name: 'Castro Community Hub', capacity: 120, occupied: 95, location: 'Grid D4' },
  { id: 5, name: 'Marina District Center', capacity: 90, occupied: 92, location: 'Grid A1' }
];

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`command-tabpanel-${index}`}
      aria-labelledby={`command-tab-${index}`}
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

const CommandCenter = () => {
  const [tabValue, setTabValue] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [reports, setReports] = useState(MOCK_REPORTS);
  const [refreshing, setRefreshing] = useState(false);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  const handleMarkVerified = (reportId) => {
    setReports(prev => 
      prev.map(report => 
        report.id === reportId 
          ? { ...report, verified: true }
          : report
      )
    );
  };

  const handleDivertArrivals = (shelterId) => {
    alert(`Demo: Arrivals diverted from ${MOCK_SHELTERS.find(s => s.id === shelterId)?.name}`);
  };

  const getShelterCapacityColor = (occupied, capacity) => {
    const percentage = (occupied / capacity) * 100;
    if (percentage <= 70) return 'success';
    if (percentage <= 99) return 'warning';
    return 'error';
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  const filteredReports = reports.filter(report => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      report.people.toString().includes(query) ||
      report.needs.toLowerCase().includes(query) ||
      report.location.toLowerCase().includes(query)
    );
  });

  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 3 }}>
        {/* Enhanced Command Center Header */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          mb: 4,
          p: 3,
          background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
          borderRadius: 3,
          color: 'white',
          boxShadow: '0 8px 32px rgba(0,0,0,0.15)'
        }}>
          <Box>
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
              <Security sx={{ fontSize: '2.5rem' }} />
              Command Center
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.9 }}>
              Emergency Operations Control
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Alert severity="error" sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}>
              3 Critical Alerts
            </Alert>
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
          </Box>
        </Box>
        
        {/* Enhanced KPI Dashboard */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Grow in timeout={500}>
              <Card sx={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                transition: 'all 0.3s ease',
                '&:hover': { transform: 'scale(1.02)' }
              }}>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
                    <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 50, height: 50 }}>
                      <Assignment />
                    </Avatar>
                  </Box>
                  <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {MOCK_KPI_DATA.totalReports}
                  </Typography>
                  <Typography variant="body1">
                    Total Reports
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={75} 
                    sx={{ 
                      mt: 1, 
                      bgcolor: 'rgba(255,255,255,0.2)',
                      '& .MuiLinearProgress-bar': { bgcolor: 'white' }
                    }} 
                  />
                </CardContent>
              </Card>
            </Grow>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Grow in timeout={600}>
              <Card sx={{ 
                background: 'linear-gradient(135deg, #4caf50 0%, #8bc34a 100%)',
                color: 'white',
                transition: 'all 0.3s ease',
                '&:hover': { transform: 'scale(1.02)' }
              }}>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
                    <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 50, height: 50 }}>
                      <Verified />
                    </Avatar>
                  </Box>
                  <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {MOCK_KPI_DATA.verifiedReports}
                  </Typography>
                  <Typography variant="body1">
                    Verified Reports
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={66} 
                    sx={{ 
                      mt: 1, 
                      bgcolor: 'rgba(255,255,255,0.2)',
                      '& .MuiLinearProgress-bar': { bgcolor: 'white' }
                    }} 
                  />
                </CardContent>
              </Card>
            </Grow>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Grow in timeout={700}>
              <Card sx={{ 
                background: 'linear-gradient(135deg, #2196f3 0%, #21cbf3 100%)',
                color: 'white',
                transition: 'all 0.3s ease',
                '&:hover': { transform: 'scale(1.02)' }
              }}>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
                    <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 50, height: 50 }}>
                      <Person />
                    </Avatar>
                  </Box>
                  <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {MOCK_KPI_DATA.peopleReported}
                  </Typography>
                  <Typography variant="body1">
                    People Affected
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={85} 
                    sx={{ 
                      mt: 1, 
                      bgcolor: 'rgba(255,255,255,0.2)',
                      '& .MuiLinearProgress-bar': { bgcolor: 'white' }
                    }} 
                  />
                </CardContent>
              </Card>
            </Grow>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Grow in timeout={800}>
              <Card sx={{ 
                background: 'linear-gradient(135deg, #f44336 0%, #ff5722 100%)',
                color: 'white',
                transition: 'all 0.3s ease',
                '&:hover': { transform: 'scale(1.02)' }
              }}>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
                    <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 50, height: 50 }}>
                      <Warning />
                    </Avatar>
                  </Box>
                  <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {MOCK_KPI_DATA.overloadedShelters}
                  </Typography>
                  <Typography variant="body1">
                    Critical Shelters
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={95} 
                    sx={{ 
                      mt: 1, 
                      bgcolor: 'rgba(255,255,255,0.2)',
                      '& .MuiLinearProgress-bar': { bgcolor: 'white' }
                    }} 
                  />
                </CardContent>
              </Card>
            </Grow>
          </Grid>
        </Grid>
        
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
                  color: 'warning.main',
                }
              },
              '& .MuiTabs-indicator': {
                height: 3,
                borderRadius: '3px 3px 0 0',
                bgcolor: 'warning.main'
              }
            }}
          >
            <Tab 
              icon={<Badge badgeContent="LIVE" color="success"><Map /></Badge>} 
              label="Operations Map" 
              iconPosition="start"
            />
            <Tab 
              icon={<Badge badgeContent={filteredReports.filter(r => !r.verified).length} color="error"><Assignment /></Badge>} 
              label="Incident Reports" 
              iconPosition="start"
            />
            <Tab 
              icon={<Badge badgeContent={MOCK_SHELTERS.filter(s => s.occupied >= s.capacity * 0.9).length} color="warning"><Home /></Badge>} 
              label="Resource Management" 
              iconPosition="start"
            />
            <Tab 
              icon={<Badge badgeContent="12" color="info"><Message /></Badge>} 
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
                  border: '2px solid',
                  borderColor: 'warning.light'
                }}>
                  <MapView />
                </Box>
                
                <Grid container spacing={2} sx={{ mt: 2 }}>
                  <Grid item xs={12} md={8}>
                    <Card sx={{ 
                      background: 'linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)',
                      borderRadius: 2
                    }}>
                      <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                          <DashboardIcon color="warning" />
                          <Typography variant="h6" color="warning.main">
                            Operations Control
                          </Typography>
                        </Box>
                        <List dense>
                          <ListItem>
                            <ListItemIcon><CheckCircle fontSize="small" color="success" /></ListItemIcon>
                            <ListItemText primary="Monitor all active incidents and response teams" />
                          </ListItem>
                          <ListItem>
                            <ListItemIcon><CheckCircle fontSize="small" color="success" /></ListItemIcon>
                            <ListItemText primary="Track resource deployment and availability" />
                          </ListItem>
                          <ListItem>
                            <ListItemIcon><CheckCircle fontSize="small" color="success" /></ListItemIcon>
                            <ListItemText primary="Coordinate emergency response operations" />
                          </ListItem>
                        </List>
                      </CardContent>
                    </Card>
                  </Grid>
                  
                  <Grid item xs={12} md={4}>
                    <Card sx={{ height: '100%' }}>
                      <CardContent>
                        <Typography variant="h6" gutterBottom color="text.secondary">
                          Live Status
                        </Typography>
                        <List dense>
                          <ListItem sx={{ py: 0.5 }}>
                            <Chip label="Active" color="success" size="small" sx={{ mr: 1, minWidth: 70 }} />
                            <Typography variant="body2">Field Operations</Typography>
                          </ListItem>
                          <ListItem sx={{ py: 0.5 }}>
                            <Chip label="Critical" color="error" size="small" sx={{ mr: 1, minWidth: 70 }} />
                            <Typography variant="body2">Priority Alerts</Typography>
                          </ListItem>
                          <ListItem sx={{ py: 0.5 }}>
                            <Chip label="Monitoring" color="info" size="small" sx={{ mr: 1, minWidth: 70 }} />
                            <Typography variant="body2">Resource Status</Typography>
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
            <Fade in={tabValue === 1} timeout={500}>
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Incident Reports
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Chip 
                      label={`${reports.filter(r => !r.verified).length} Pending`} 
                      color="error" 
                      variant="outlined" 
                    />
                    <Chip 
                      label={`${reports.filter(r => r.verified).length} Verified`} 
                      color="success" 
                      variant="outlined" 
                    />
                  </Box>
                </Box>
                
                <Box sx={{ mb: 3 }}>
                  <TextField
                    fullWidth
                    placeholder="Search incidents by location, needs, or people count..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Search />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      }
                    }}
                  />
                </Box>
                
                <Grid container spacing={3}>
                  {filteredReports.map((report, index) => (
                    <Grid item xs={12} md={6} lg={4} key={report.id}>
                      <Grow in={tabValue === 1} timeout={500 + index * 100}>
                        <Card sx={{ 
                          height: '100%',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
                          },
                          border: report.priority === 'high' ? '2px solid' : '1px solid',
                          borderColor: report.priority === 'high' ? 'error.main' : 'divider',
                          bgcolor: !report.verified ? 'error.light' : 'success.light',
                          color: !report.verified ? 'error.contrastText' : 'success.contrastText'
                        }}>
                          <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Avatar sx={{ 
                                  bgcolor: getPriorityColor(report.priority) + '.main',
                                  width: 35, height: 35
                                }}>
                                  <LocationOn />
                                </Avatar>
                                <Typography variant="h6" sx={{ color: 'text.primary' }}>
                                  {report.location}
                                </Typography>
                              </Box>
                              <Chip
                                icon={report.verified ? <Verified /> : <Cancel />}
                                label={report.verified ? 'VERIFIED' : 'PENDING'}
                                color={report.verified ? 'success' : 'error'}
                                size="small"
                                sx={{ fontWeight: 600 }}
                              />
                            </Box>
                            
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                              <Chip 
                                icon={<Person />}
                                label={`${report.people} people`} 
                                size="small"
                                color="info"
                              />
                              <Chip 
                                icon={<PriorityHigh />}
                                label={report.priority.toUpperCase()} 
                                color={getPriorityColor(report.priority)}
                                size="small"
                                sx={{ fontWeight: 600 }}
                              />
                            </Box>
                            
                            <Divider sx={{ my: 2 }} />
                            
                            <Box sx={{ mb: 2 }}>
                              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                Required Resources:
                              </Typography>
                              <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary' }}>
                                {report.needs}
                              </Typography>
                            </Box>
                            
                            <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
                              Reported: {report.timestamp.toLocaleString()}
                            </Typography>
                            
                            {!report.verified && (
                              <Button
                                variant="contained"
                                color="success"
                                size="small"
                                startIcon={<CheckCircle />}
                                onClick={() => handleMarkVerified(report.id)}
                                fullWidth
                                sx={{ 
                                  mt: 'auto',
                                  fontWeight: 600,
                                  borderRadius: 2
                                }}
                              >
                                Verify & Dispatch
                              </Button>
                            )}
                          </CardContent>
                        </Card>
                      </Grow>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Fade>
          </TabPanel>

          <TabPanel value={tabValue} index={2}>
            <Typography variant="h5" gutterBottom>
              Shelter Management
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
                          {shelter.location}
                        </Typography>
                      </Box>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <Chip
                          label={`${shelter.occupied}/${shelter.capacity} (${Math.round((shelter.occupied/shelter.capacity)*100)}%)`}
                          color={getShelterCapacityColor(shelter.occupied, shelter.capacity)}
                          icon={<Person />}
                          sx={{ flexGrow: 1, justifyContent: 'flex-start' }}
                        />
                        
                        {shelter.occupied >= shelter.capacity && (
                          <Chip
                            label="OVERLOADED"
                            color="error"
                            size="small"
                            variant="outlined"
                          />
                        )}
                      </Box>
                      
                      <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                        Available: {Math.max(0, shelter.capacity - shelter.occupied)} spaces
                      </Typography>
                      
                      {shelter.occupied >= shelter.capacity * 0.9 && (
                        <Button
                          variant="outlined"
                          color="warning"
                          size="small"
                          startIcon={<DirectionsRun />}
                          onClick={() => handleDivertArrivals(shelter.id)}
                          fullWidth
                        >
                          Divert Arrivals
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </TabPanel>

          <TabPanel value={tabValue} index={3}>
            <CommandMessagesPanel />
          </TabPanel>
        </Paper>
      </Box>
    </Container>
  );
};

export default CommandCenter;