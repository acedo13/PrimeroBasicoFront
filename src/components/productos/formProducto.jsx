import { useState, useEffect } from 'react';
import { crearProducto, actualizarProducto, obtenerCategorias } from '../../services/api';

function FormProducto({ productoEditar, onGuardado, onCancelar }) {
  const [formData, setFormData] = useState({
    nombre: '',
    precio: '',
    cantidad: '',
    categoria_id: ''
  });
  const [categorias, setCategorias] = useState([]);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    cargarCategorias();
  }, []);

  useEffect(() => {
    if (productoEditar) {
      setFormData({
        nombre: productoEditar.nombre,
        precio: productoEditar.precio,
        cantidad: productoEditar.cantidad,
        categoria_id: productoEditar.categoria?.id || ''
      });
    } else {
      setFormData({
        nombre: '',
        precio: '',
        cantidad: '',
        categoria_id: ''
      });
    }
  }, [productoEditar]);

  const cargarCategorias = async () => {
    try {
      const data = await obtenerCategorias();
      setCategorias(data);
    } catch (error) {
      console.error('Error al cargar categorías:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.nombre.trim() || !formData.precio || !formData.cantidad || !formData.categoria_id) {
      setError('Todos los campos son obligatorios');
      return;
    }

    setCargando(true);
    setError('');

    try {
      const productoData = {
        nombre: formData.nombre,
        precio: parseFloat(formData.precio),
        cantidad: parseInt(formData.cantidad),
        categoria: { id: parseInt(formData.categoria_id) }
      };

      if (productoEditar) {
        await actualizarProducto(productoEditar.id, productoData);
      } else {
        await crearProducto(productoData);
      }
      
      setFormData({ nombre: '', precio: '', cantidad: '', categoria_id: '' });
      onGuardado();
    } catch (error) {
      setError(error.response?.data?.message || 'Error al guardar el producto');
    } finally {
      setCargando(false);
    }
  };

  const handleCancelar = () => {
    setFormData({ nombre: '', precio: '', cantidad: '', categoria_id: '' });
    setError('');
    onCancelar();
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        {productoEditar ? 'Editar Producto' : 'Nuevo Producto'}
      </h2>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="nombre">
              Nombre del producto
            </label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              value={formData.nombre}
              onChange={handleChange}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Ej: Laptop HP"
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="categoria_id">
              Categoría
            </label>
            <select
              id="categoria_id"
              name="categoria_id"
              value={formData.categoria_id}
              onChange={handleChange}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            >
              <option value="">Seleccione una categoría</option>
              {categorias.map((categoria) => (
                <option key={categoria.id} value={categoria.id}>
                  {categoria.nombre}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="precio">
              Precio (S/)
            </label>
            <input
              id="precio"
              name="precio"
              type="number"
              step="0.01"
              value={formData.precio}
              onChange={handleChange}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="0.00"
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="cantidad">
              Cantidad
            </label>
            <input
              id="cantidad"
              name="cantidad"
              type="number"
              value={formData.cantidad}
              onChange={handleChange}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="0"
            />
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={cargando}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
          >
            {cargando ? 'Guardando...' : (productoEditar ? 'Actualizar' : 'Crear')}
          </button>

          {productoEditar && (
            <button
              type="button"
              onClick={handleCancelar}
              className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default FormProducto;