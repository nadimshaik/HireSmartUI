import { Box, Paper, Typography, Avatar, Divider } from "@mui/material";
import { useAuth } from "../context/AuthContext";

const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Profile
      </Typography>

      <Paper sx={{ p: 4, maxWidth: 500 }}>
        <Box display="flex" alignItems="center" gap={3}>
          <Avatar sx={{ width: 80, height: 80, fontSize: 30 }}>
            {user?.name?.charAt(0).toUpperCase()}
          </Avatar>

          <Box>
            <Typography variant="h6">{user?.name}</Typography>
            <Typography color="text.secondary">{user?.email}</Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Typography variant="body1">
          Welcome to HireSmartAI dashboard.
        </Typography>
      </Paper>
    </Box>
  );
};

export default ProfilePage;
