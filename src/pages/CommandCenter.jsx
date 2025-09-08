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
  Button,
  TextField,
  InputAdornment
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
  DirectionsRun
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

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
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
      <Box sx={{ py: 2 }}>
        <Typography variant="h4" gutterBottom color="warning.main">
          Command Center
        </Typography>
        
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ backgroundColor: 'primary.light', color: 'primary.contrastText' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                  {MOCK_KPI_DATA.totalReports}
                </Typography>
                <Typography variant="body1">
                  Total Reports
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ backgroundColor: 'success.light', color: 'success.contrastText' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                  {MOCK_KPI_DATA.verifiedReports}
                </Typography>
                <Typography variant="body1">
                  Verified Reports
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ backgroundColor: 'info.light', color: 'info.contrastText' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                  {MOCK_KPI_DATA.peopleReported}
                </Typography>
                <Typography variant="body1">
                  People Reported
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ backgroundColor: 'error.light', color: 'error.contrastText' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                  {MOCK_KPI_DATA.overloadedShelters}
                </Typography>
                <Typography variant="body1">
                  Overloaded Shelters
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
        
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
              label="Live Ops Map" 
              iconPosition="start"
            />
            <Tab 
              icon={<Assignment />} 
              label="Incoming Reports" 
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
                Operations Overview
              </Typography>
              <Paper sx={{ p: 2, backgroundColor: 'warning.light', color: 'warning.contrastText' }}>
                <Typography variant="body2">
                  • Real-time view of all field operations and responder locations
                  • Monitor shelter capacity, road closures, and active situation reports
                  • Coordinate resource deployment and emergency response
                </Typography>
              </Paper>
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            <Box sx={{ mb: 3 }}>
              <TextField
                fullWidth
                placeholder="Search by people count or needs description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>
            
            <Grid container spacing={2}>
              {filteredReports.map(report => (
                <Grid item xs={12} md={6} lg={4} key={report.id}>
                  <Card>
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                        <Typography variant="h6">
                          {report.location}
                        </Typography>
                        <Chip
                          icon={report.verified ? <Verified /> : <Cancel />}
                          label={report.verified ? 'Verified' : 'Unverified'}
                          color={report.verified ? 'success' : 'error'}
                          variant="outlined"
                          size="small"
                        />
                      </Box>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                        <Chip 
                          icon={<Person />}
                          label={`${report.people} people`} 
                          size="small"
                        />
                        <Chip 
                          icon={<PriorityHigh />}
                          label={report.priority.toUpperCase()} 
                          color={getPriorityColor(report.priority)}
                          size="small"
                        />
                      </Box>
                      
                      <Typography variant="body2" sx={{ mb: 2 }}>
                        <strong>Needs:</strong> {report.needs}
                      </Typography>
                      
                      <Typography variant="caption" color="textSecondary" sx={{ mb: 2, display: 'block' }}>
                        {report.timestamp.toLocaleString()}
                      </Typography>
                      
                      {!report.verified && (
                        <Button
                          variant="contained"
                          color="success"
                          size="small"
                          startIcon={<CheckCircle />}
                          onClick={() => handleMarkVerified(report.id)}
                          fullWidth
                        >
                          Mark Verified
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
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