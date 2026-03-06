import { Box, CssBaseline } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar } from '@mui/material';
import { useLocation } from 'react-router-dom';
import Sidebar from './sidebar';

function DashboardLayout() {
   // const location = useLocation();

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <CssBaseline />
      
     
      <Sidebar />
      
  
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        
        
        <Outlet /> 
        
      </Box>
    </Box>
  );
}

export default DashboardLayout;



