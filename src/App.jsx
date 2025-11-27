import { useState } from 'react';
import ListaCategorias from './components/categorias/ListaCategorias';
import FormCategoria from './components/categorias/FormCategoria';
import ListaProductos from './components/productos/ListaProductos';
import FormProducto from './components/productos/FormProducto';

function App() {
  const [pestanaActiva, setPestanaActiva] = useState('categorias');
  const [categoriaEditar, setCategoriaEditar] = useState(null);
  const [productoEditar, setProductoEditar] = useState(null);
  const [actualizarCategorias, setActualizarCategorias] = useState(0);
  const [actualizarProductos, setActualizarProductos] = useState(0);

  const handleGuardadoCategoria = () => {
    setCategoriaEditar(null);
    setActualizarCategorias(prev => prev + 1);
  };

  const handleGuardadoProducto = () => {
    setProductoEditar(null);
    setActualizarProductos(prev => prev + 1);
  };

  const handleEditarCategoria = (categoria) => {
    setCategoriaEditar(categoria);
  };

  const handleEditarProducto = (producto) => {
    setProductoEditar(producto);
  };

  const handleCancelarCategoria = () => {
    setCategoriaEditar(null);
  };

  const handleCancelarProducto = () => {
    setProductoEditar(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold">Sistema de Gestión de Productos</h1>
          <p className="text-blue-100 mt-1">Administra tus categorías y productos</p>
        </div>
      </header>

      {/* Pestañas */}
      <div className="container mx-auto px-4 mt-6">
        <div className="flex border-b border-gray-300 mb-6">
          <button
            onClick={() => setPestanaActiva('categorias')}
            className={`py-2 px-6 font-semibold ${
              pestanaActiva === 'categorias'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            📁 Categorías
          </button>
          <button
            onClick={() => setPestanaActiva('productos')}
            className={`py-2 px-6 font-semibold ${
              pestanaActiva === 'productos'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            📦 Productos
          </button>
        </div>

        {/* Contenido de Categorías */}
        {pestanaActiva === 'categorias' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <FormCategoria
                categoriaEditar={categoriaEditar}
                onGuardado={handleGuardadoCategoria}
                onCancelar={handleCancelarCategoria}
              />
            </div>
            <div className="lg:col-span-2">
              <ListaCategorias
                onEditar={handleEditarCategoria}
                actualizarLista={actualizarCategorias}
              />
            </div>
          </div>
        )}

        {/* Contenido de Productos */}
        {pestanaActiva === 'productos' && (
          <div className="space-y-6">
            <FormProducto
              productoEditar={productoEditar}
              onGuardado={handleGuardadoProducto}
              onCancelar={handleCancelarProducto}
            />
            <ListaProductos
              onEditar={handleEditarProducto}
              actualizarLista={actualizarProductos}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;