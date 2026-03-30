import { useState } from "react";
import {
  Box, Button, Typography, ToggleButton, ToggleButtonGroup,
  Grid, TextField, InputAdornment, TablePagination,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ViewListIcon from "@mui/icons-material/ViewList";
import ViewModuleIcon from "@mui/icons-material/ViewModule";
import SearchIcon from "@mui/icons-material/Search";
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
  const [viewMode, setViewMode] = useState("table");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);

  const { data: response, isLoading, isError, error } = useProducts({ page: page + 1, limit, search });
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();
  const deleteMutation = useDeleteProduct();
  const { enqueueSnackbar } = useSnackbar();

  const filteredProducts = response?.data ?? [];
  const total = response?.pagination?.total ?? 0;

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
      const msg = err.response?.data?.error || "Error al guardar";
      enqueueSnackbar(msg, { variant: "error" });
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

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(0);
  };

  const handleChangePage = (_e, newPage) => setPage(newPage);

  const handleChangeLimit = (e) => {
    setLimit(parseInt(e.target.value, 10));
    setPage(0);
  };

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorAlert message={error?.response?.data?.error || error?.message} />;

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap" gap={2}>
        <Typography variant="h4" fontWeight="bold">
          Productos
        </Typography>
        <Box display="flex" gap={1} flexWrap="wrap" alignItems="center">
          <TextField
            size="small"
            placeholder="Buscar..."
            value={search}
            onChange={handleSearchChange}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              },
            }}
          />
          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={(_e, val) => val && setViewMode(val)}
            size="small"
          >
            <ToggleButton value="table"><ViewListIcon /></ToggleButton>
            <ToggleButton value="cards"><ViewModuleIcon /></ToggleButton>
          </ToggleButtonGroup>
          <Button variant="contained" startIcon={<AddIcon />} onClick={handleCreate}>
            Nuevo
          </Button>
        </Box>
      </Box>

      {filteredProducts.length === 0 ? (
        <NoData message={search ? "Sin resultados para tu búsqueda" : "No hay productos. ¡Crea el primero!"} />
      ) : viewMode === "table" ? (
        <ProductTable products={filteredProducts} onEdit={handleEdit} onDelete={handleDeleteClick} />
      ) : (
        <Grid container spacing={2}>
          {filteredProducts.map((product) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product.id}>
              <ProductCard product={product} onEdit={handleEdit} onDelete={handleDeleteClick} />
            </Grid>
          ))}
        </Grid>
      )}

      <TablePagination
          component="div"
          count={total}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={limit}
          onRowsPerPageChange={handleChangeLimit}
          rowsPerPageOptions={[5, 10, 25]}
          labelRowsPerPage="Filas por página"
          sx={{ mt: 1 }}
        />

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
