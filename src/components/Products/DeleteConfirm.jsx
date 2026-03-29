import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";

export default function DeleteConfirm({ open, onClose, onConfirm, product, loading }) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Eliminar Producto</DialogTitle>
      <DialogContent>
        <DialogContentText>
          ¿Estás seguro de eliminar <strong>{product?.name}</strong>? Esta acción no se puede
          deshacer.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Cancelar
        </Button>
        <Button onClick={onConfirm} color="error" variant="contained" disabled={loading}>
          {loading ? "Eliminando..." : "Eliminar"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
