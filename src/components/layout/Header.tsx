import {
  Box,
  Typography,
  Chip,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Divider,
} from "@mui/material";
import { Brightness4, Brightness7, Logout, Person } from "@mui/icons-material";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useShortlist } from "../../context/ShortlistContext";

interface Props {
  darkMode: boolean;
  toggleTheme: () => void;
}
const Header: React.FC<Props> = ({ darkMode, toggleTheme }) => {
  const { logout, user } = useAuth();
  const { shortlisted } = useShortlist();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    handleClose();
    logout();
  };

  return (
    <Box
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        backgroundColor: "background.paper",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        px: 3,
        py: 2,
        boxShadow: 1,
        my: 3,
      }}
    >
      <Typography variant="h5" fontWeight="bold">
        HireSmartAI 🚀
      </Typography>

      <Box display="flex" alignItems="center" gap={2}>
        <Chip label={`Shortlisted: ${shortlisted.length}`} color="primary" />

        <IconButton onClick={toggleTheme}>
          {darkMode ? <Brightness7 /> : <Brightness4 />}
        </IconButton>

        <IconButton onClick={handleMenuOpen}>
          <Avatar sx={{ bgcolor: "primary.main" }}>
            {user?.name?.charAt(0).toUpperCase()}
          </Avatar>
        </IconButton>

        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
        >
          <MenuItem disabled>
            <Box>
              <Typography fontWeight="bold">{user?.name}</Typography>
              <Typography variant="body2" color="text.secondary">
                {user?.email}
              </Typography>
            </Box>
          </MenuItem>

          <Divider />

          <MenuItem onClick={handleLogout}>
            <Logout sx={{ mr: 1 }} />
            Logout
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  );
};

export default Header;
