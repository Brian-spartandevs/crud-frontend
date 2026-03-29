import {
  Card,
  CardContent,
  CardActions,
  Typography,
  IconButton,
  Chip,
  Box,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function ProductCard({ product, onEdit, onDelete }) {
  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" gutterBottom noWrap>
          {product.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5, minHeight: 40 }}>
          {product.description || "Sin descripción"}
        </Typography>
        <Box display="flex" gap={1} flexWrap="wrap">
          <Chip label={`$${product.price.toFixed(2)}`} color="primary" size="small" />
          <Chip
            label={`Stock: ${product.stock}`}
            color={product.stock > 0 ? "success" : "error"}
            size="small"
            variant="outlined"
          />
        </Box>
      </CardContent>
      <CardActions sx={{ justifyContent: "flex-end" }}>
        <IconButton size="small" color="primary" onClick={() => onEdit(product)}>
          <EditIcon />
        </IconButton>
        <IconButton size="small" color="error" onClick={() => onDelete(product)}>
          <DeleteIcon />
        </IconButton>
      </CardActions>
    </Card>
  );
}
