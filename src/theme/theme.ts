// import { createTheme } from "@mui/material";

// export const getTheme = (mode: "light" | "dark") =>
//   createTheme({
//     palette: {
//       mode,
//       primary: {
//         main: "#2563eb",
//       },
//       secondary: {
//         main: "#9333ea",
//       },
//     },
//     shape: {
//       borderRadius: 12,
//     },
//   });

import { createTheme } from "@mui/material";

export const getTheme = (mode: "light" | "dark") =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: "#2563eb",
      },
      background: {
        default: mode === "light" ? "#f4f6f8" : "#121212",
      },
    },
    shape: {
      borderRadius: 14,
    },
  });