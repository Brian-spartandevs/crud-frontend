import { Box, Typography } from "@mui/material";
import InboxIcon from "@mui/icons-material/Inbox";

export default function NoData({ message = "No hay datos disponibles" }) {
  return (
    <Box display="flex" flexDirection="column" alignItems="center" py={6} color="text.secondary">
      <InboxIcon sx={{ fontSize: 64, mb: 1 }} />
      <Typography variant="h6">{message}</Typography>
    </Box>
  );
}
