import { useState, useEffect } from 'react';
import { Box, Typography, CircularProgress, IconButton, Tooltip,
  Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { DataGrid } from '@mui/x-data-grid';
import api from '../api/axios'; // Asegúrate de que esta ruta apunte a tu archivo de axios
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

function Products() {
  const [products, setProducts] = useState([]);
  const [Loading, setLoading] = useState(true);

  // NUEVOS ESTADOS PARA CREAR PRODUCTO:
  const [abrirModal, setAbrirModal] = useState(false);
  const [nuevoProducto, setNuevoProducto] = useState({
    name: '',
    description: '',
    quantity: 0,
    price: 0
  });

  // Función para abrir la ventana
  const manejarApertura = () => setAbrirModal(true);

  // Función para cerrar la ventana y limpiar el formulario
  const manejarCierre = () => {
    setAbrirModal(false);
    setNuevoProducto({ name: '', description: '', quantity: 0, price: 0 }); // Resetea los campos
  };

  // Función para capturar lo que el usuario escribe en los inputs
  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setNuevoProducto({ ...nuevoProducto, [name]: value });
  };

  // Función para GUARDAR en la base de datos
  const crearProducto = async () => {
    try {
      // Aseguramos que cantidad y precio se envíen como números, no como texto
      const datosAEnviar = {
        ...nuevoProducto,
        quantity: Number(nuevoProducto.quantity),
        price: Number(nuevoProducto.price)
      };

      // Llamamos a tu controlador createNewProduct en Node.js
      const respuesta = await api.post('/products', datosAEnviar);

      // Si tiene éxito, agregamos el nuevo producto a la tabla instantáneamente
      setProducts([...products, respuesta.data]);
      
      // Cerramos la ventana
      manejarCierre();
    } catch (error) {
      console.error("Error al crear el producto:", error);
      alert("Faltan datos o hubo un error en el servidor.");
    }
  };

  // 1. Definimos las columnas de la tabla
  const columns = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'name', headerName: 'Nombre del Producto', width: 250 },
    { field: 'price', headerName: 'Precio ($)', width: 130, type: 'number' },
    { field: 'quantity', headerName: 'Cantidad', width: 200 },
    { field: 'description', headerName: 'Descripcion', width: 200 },
    {
      field: 'acciones',
      headerName: 'Acciones',
      width: 150,
      sortable: false, // No tiene sentido ordenar alfabéticamente unos botones
      renderCell: (params) => {
        return (
          <Box>
            {/* Botón de Editar */}
            <Tooltip title="Editar">
              <IconButton 
                color="primary" 
                onClick={() => editarProducto(params.row)} // Le pasamos todo el objeto del producto
              >
                <EditIcon />
              </IconButton>
            </Tooltip>

            {/* Botón de Eliminar */}
            <Tooltip title="Eliminar">
              <IconButton 
                color="error" 
                onClick={() => eliminarProducto(params.row.id)} // Le pasamos solo el ID
              >
                <DeleteIcon />
              </IconButton>
            </Tooltip>
          </Box>
        );
      },
    },
  ];

  // 2. Consumimos la API al cargar el componente
  useEffect(() => {
    const LoadProducts = async () => {
      try {
        // Cambia '/products' por el endpoint real de tu backend en Node.js si es distinto
        const respuesta = await api.get('/products'); 
        setProducts(respuesta.data);
        setLoading(false);
      } catch (error) {
        console.error("Error al cargar los productos:", error);
        setLoading(false);
      }
    };

    LoadProducts();
  }, []);

  // 3. Pantalla de carga mientras Axios hace su trabajo
  if (Loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  // Funciones para manejar los clics
  const editarProducto = (producto) => {
    console.log("Vas a editar el producto:", producto);
    // Más adelante aquí abriremos un formulario (Modal) con los datos
  };

  const eliminarProducto = async (id) => {
    const confirmacion = window.confirm("¿Estás seguro de eliminar este producto de la base de datos?");
    
    if (confirmacion) {
      try {
        await api.delete(`/products/${id}`); 
        
        // LA MAGIA ESTÁ AQUÍ:
        // 1. Usamos prevProductos para asegurar que tenemos la lista más actual
        // 2. Convertimos ambos a String() por si SQL manda número y React lee texto
        setProducts((prevProducts) => 
          prevProducts.filter((product) => String(product.id) !== String(id))
        );
        
      } catch (error) {
        console.error("Error al eliminar:", error);
        alert("Hubo un problema al intentar eliminar el producto.");
      }
    }
  };

  // 4. Renderizamos el DataGrid
 return (
    <Box sx={{ p: 2 }}>
      {/* CABECERA CON EL BOTÓN */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h4">
          Inventario de Productos
        </Typography>
        <Button 
          variant="contained" 
          color="primary" 
          startIcon={<AddIcon />} 
          onClick={manejarApertura}
        >
          Nuevo Producto
        </Button>
      </Box>
      
      {/* TU TABLA DATAGRID (queda igual) */}
      <Box sx={{ height: 400, width: '100%', backgroundColor: 'white', borderRadius: 1, p: 1, boxShadow: 1 }}>
        <DataGrid
          rows={products}
          columns={columns}
          pageSizeOptions={[5, 10, 20]}
          initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
          disableRowSelectionOnClick
        />
      </Box>

      {/* LA VENTANA MODAL (DIALOG) */}
      <Dialog open={abrirModal} onClose={manejarCierre}>
        <DialogTitle>Crear Nuevo Producto</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label="Nombre del Producto"
            name="name"
            value={nuevoProducto.name}
            onChange={manejarCambio}
            fullWidth
            variant="outlined"
          />
          <TextField
            margin="dense"
            label="Descripción"
            name="description"
            value={nuevoProducto.description}
            onChange={manejarCambio}
            fullWidth
            multiline
            rows={3}
            variant="outlined"
          />
          <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
            <TextField
              label="Cantidad"
              name="quantity"
              type="number"
              value={nuevoProducto.quantity}
              onChange={manejarCambio}
              fullWidth
            />
            <TextField
              label="Precio"
              name="price"
              type="number"
              value={nuevoProducto.price}
              onChange={manejarCambio}
              fullWidth
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={manejarCierre} color="error">Cancelar</Button>
          <Button onClick={crearProducto} variant="contained" color="success">
            Guardar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Products;