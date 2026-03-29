import { useState } from "react";
import { Box, Button, Typography, ToggleButton, ToggleButtonGroup, Grid } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ViewListIcon from "@mui/icons-material/ViewList";
import ViewModuleIcon from "@mui/icons-material/ViewModule";
import { useProducts, useCreateProduct, useUpdateProduct, useDeleteProduct } from "../../hooks/useProducts";
import { useSnackbar } from "notistack";
import ProductTable from "./ProductTable";
import ProductCard from "./ProductCard";
import ProductDialog from "./ProductDialog";
import DeleteConfirm from "./DeleteConfirm";
import LoadingSpinner from "../Common/LoadingSpinner";
import ErrorAlert from "../Common/ErrorAlert";
import NoData from "../Common/NoData";

export default function ProductsList() {
  const { data: products, isLoading, isError, error } = useProducts();
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();
  const deleteMutation = useDeleteProduct();
  const { enqueueSnackbar } = useSnackbar();

  const [viewMode, setViewMode] = useState("table");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleCreate = () => {
    setSelectedProduct(null);
    setDialogOpen(true);
  };

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setDialogOpen(true);
  };

  const handleDeleteClick = (product) => {
    setSelectedProduct(product);
    setDeleteOpen(true);
  };

  const handleDialogSubmit = async (data) => {
    try {
      if (selectedProduct) {
        await updateMutation.mutateAsync(data);
        enqueueSnackbar("Producto actualizado", { variant: "success" });
      } else {
        await createMutation.mutateAsync(data);
        enqueueSnackbar("Producto creado", { variant: "success" });
      }
      setDialogOpen(false);
    } catch (err) {
      enqueueSnackbar(err.response?.data?.error || "Error al guardar", { variant: "error" });
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteMutation.mutateAsync(selectedProduct.id);
      enqueueSnackbar("Producto eliminado", { variant: "success" });
      setDeleteOpen(false);
    } catch (err) {
      enqueueSnackbar(err.response?.data?.error || "Error al eliminar", { variant: "error" });
    }
  };

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorAlert message={error?.message} />;

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold">
          Productos
        </Typography>
        <Box display="flex" gap={1}>
          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={(_e, val) => val && setViewMode(val)}
            size="small"
          >
            <ToggleButton value="table">
              <ViewListIcon />
            </ToggleButton>
            <ToggleButton value="cards">
              <ViewModuleIcon />
            </ToggleButton>
          </ToggleButtonGroup>
          <Button variant="contained" startIcon={<AddIcon />} onClick={handleCreate}>
            Nuevo
          </Button>
        </Box>
      </Box>

      {!products || products.length === 0 ? (
        <NoData message="No hay productos. ¡Crea el primero!" />
      ) : viewMode === "table" ? (
        <ProductTable products={products} onEdit={handleEdit} onDelete={handleDeleteClick} />
      ) : (
        <Grid container spacing={2}>
          {products.map((product) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product.id}>
              <ProductCard product={product} onEdit={handleEdit} onDelete={handleDeleteClick} />
            </Grid>
          ))}
        </Grid>
      )}

      <ProductDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleDialogSubmit}
        product={selectedProduct}
        loading={createMutation.isPending || updateMutation.isPending}
      />

      <DeleteConfirm
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
        product={selectedProduct}
        loading={deleteMutation.isPending}
      />
    </Box>
  );
}
