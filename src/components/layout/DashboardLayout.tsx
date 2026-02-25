import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface Props {
  darkMode: boolean;
  toggleTheme: () => void;
}
const DashboardLayout: React.FC<Props> = ({ darkMode, toggleTheme }) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <Box sx={{ flexGrow: 1 }}>
        <Header darkMode={darkMode} toggleTheme={toggleTheme} />
        <Box sx={{ p: 3 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardLayout;
