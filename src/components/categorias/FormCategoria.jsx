import { useState, useEffect } from 'react';
import { crearCategoria, actualizarCategoria } from '../../services/api';

function FormCategoria({ categoriaEditar, onGuardado, onCancelar }) {
  const [nombre, setNombre] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    if (categoriaEditar) {
      setNombre(categoriaEditar.nombre);
    } else {
      setNombre('');
    }
  }, [categoriaEditar]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!nombre.trim()) {
      setError('El nombre es obligatorio');
      return;
    }

    setCargando(true);
    setError('');

    try {
      if (categoriaEditar) {
        await actualizarCategoria(categoriaEditar.id, { nombre });
      } else {
        await crearCategoria({ nombre });
      }
      
      setNombre('');
      onGuardado();
    } catch (error) {
      setError(error.response?.data?.message || 'Error al guardar la categoría');
    } finally {
      setCargando(false);
    }
  };

  const handleCancelar = () => {
    setNombre('');
    setError('');
    onCancelar();
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        {categoriaEditar ? 'Editar Categoría' : 'Nueva Categoría'}
      </h2>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="nombre">
            Nombre de la categoría
          </label>
          <input
            id="nombre"
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Ej: Electrónica, Alimentos, etc."
          />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={cargando}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
          >
            {cargando ? 'Guardando...' : (categoriaEditar ? 'Actualizar' : 'Crear')}
          </button>

          {categoriaEditar && (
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

export default FormCategoria;