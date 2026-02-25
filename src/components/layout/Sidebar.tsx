import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Tooltip,
  Divider,
} from "@mui/material";
import { Dashboard, History, Person, Menu } from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";

interface Props {
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
}

const Sidebar: React.FC<Props> = ({ collapsed, setCollapsed }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { label: "Dashboard", icon: <Dashboard />, path: "/" },
    { label: "History", icon: <History />, path: "/history" },
    { label: "Profile", icon: <Person />, path: "/profile" },
  ];

  return (
    <Box
      sx={{
        width: collapsed ? 80 : 240,
        height: "100vh",
        borderRight: "1px solid",
        borderColor: "divider",
        transition: "0.3s",
        p: 2,
        backgroundColor: "background.paper",
      }}
    >
      <Box display="flex" justifyContent="flex-end">
        <IconButton onClick={() => setCollapsed(!collapsed)}>
          <Menu />
        </IconButton>
      </Box>

      <Divider sx={{ mb: 2 }} />

      <List>
        {menuItems.map((item) => (
          <Tooltip
            key={item.path}
            title={collapsed ? item.label : ""}
            placement="right"
          >
            <ListItemButton
              selected={location.pathname === item.path}
              onClick={() => navigate(item.path)}
              sx={{
                borderRadius: 2,
                mb: 1,
              }}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              {!collapsed && <ListItemText primary={item.label} />}
            </ListItemButton>
          </Tooltip>
        ))}
      </List>
    </Box>
  );
};

export default Sidebar;
