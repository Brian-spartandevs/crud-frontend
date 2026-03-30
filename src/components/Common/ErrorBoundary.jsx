import { Component } from "react";
import { Box, Typography, Button, Paper } from "@mui/material";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" bgcolor="grey.100">
          <Paper elevation={3} sx={{ p: 4, maxWidth: 480, textAlign: "center" }}>
            <ErrorOutlineIcon color="error" sx={{ fontSize: 56, mb: 2 }} />
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Algo salió mal
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={3}>
              {this.state.error?.message || "Error inesperado en la aplicación"}
            </Typography>
            <Button variant="contained" onClick={() => window.location.reload()}>
              Recargar página
            </Button>
          </Paper>
        </Box>
      );
    }
    return this.props.children;
  }
}
