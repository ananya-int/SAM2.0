import React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./assets/global.css";
import { SidebarProvider } from "./contexts/SidebarContext";
import { NotificationProvider } from "./contexts/NotificationContext";
import routerRenderer from "./routes";
import RouterPage from "./routes/RouterPage";
import theme from "./theme/MuiTheme";
import "./global.css";
import Layout from "./components/Layout";

const App = () => {
  // layoutWrapper will wrap each route's element with the correct layout
  const layoutWrapper = (element: React.ReactNode, layoutType?: string) => (
    <Layout minimal={layoutType === "minimal"}>{element}</Layout>
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <NotificationProvider>
        <SidebarProvider>
          <BrowserRouter>
            <Routes>
              {routerRenderer(RouterPage, layoutWrapper)}
              <Route path="*" element={<Navigate to="/signup" replace />} />
            </Routes>
          </BrowserRouter>
        </SidebarProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
};

export default App;
