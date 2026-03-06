import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar } from '@mui/material';
import { ShoppingCart, BarChart, Home } from '@mui/icons-material';
import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';

const drawerWidth = 240;

function Sidebar() {
  const location = useLocation();
  const menuItems = [
    { text: 'Inicio', icon: <Home />, path: '/' },
    { text: 'Productos', icon: <ShoppingCart />, path: '/productos' },
    { text: 'Reportes', icon: <BarChart />, path: '/graficas' },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
      }}
    >
      <Toolbar /> {/* Esto deja espacio si luego pones una barra superior */}
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            {/* El truco está aquí: component={Link} y to={path} */}
            <ListItemButton 
                   component={Link} 
                       to={item.path}
                         selected={location.pathname === item.path} // Se marca si la ruta coincide
>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}

export default Sidebar;