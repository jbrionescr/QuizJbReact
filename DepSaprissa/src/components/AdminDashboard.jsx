import React, { useState, useEffect } from 'react';
import ServiceUsuarios from '../services/ServiceUsuarios';
import ServiceProductos from '../services/ServiceProductos';
import ServiceEntradas from '../services/ServiceEntradas';
import Swal from 'sweetalert2';
import '../styles/admin.css'; // Reusing some base styles

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('usuarios');
    const [datos, setDatos] = useState([]);
    const [cargar, setCargar] = useState(true);

    // Form states
    const [editId, setEditId] = useState(null);
    const [formDatos, setFormDatos] = useState({});

    useEffect(() => {
        cargarDatos();
    }, [activeTab]);

    const cargarDatos = async () => {
        setCargar(true);
        try {
            let result;
            if (activeTab === 'usuarios') result = await ServiceUsuarios.getUsuarios();
            else if (activeTab === 'productos') result = await ServiceProductos.getProductos();
            else if (activeTab === 'entradas') result = await ServiceEntradas.getEntradas();
            setDatos(result || []);
        } catch (error) {
            Swal.fire('Error', 'No se pudieron cargar los datos', 'error');
        } finally {
            setCargar(false);
        }
    };

    const manejoDelete = async (id) => {
        const confirm = await Swal.fire({
            title: '¿Estás seguro?',
            text: "Esta acción no se puede deshacer",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        });

        if (confirm.isConfirmed) {
            try {
                if (activeTab === 'usuarios') await ServiceUsuarios.deleteUsuarios(id);
                else if (activeTab === 'productos') await ServiceProductos.deleteProductos(id);
                else if (activeTab === 'entradas') await ServiceEntradas.deleteEntradas(id);

                Swal.fire('Eliminado', 'El registro ha sido eliminado', 'success');
                cargarDatos();
            } catch (error) {
                Swal.fire('Error', 'No se pudo eliminar el registro', 'error');
            }
        }
    };

    const guardarDatos = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                // Update
                if (activeTab === 'usuarios') await ServiceUsuarios.putUsuarios(formDatos, editId);
                else if (activeTab === 'productos') await ServiceProductos.putProductos(formDatos, editId);
                else if (activeTab === 'entradas') await ServiceEntradas.putEntradas(formDatos, editId);
                Swal.fire('Éxito', 'Registro actualizado correctamente', 'success');
            } else {
                // Create
                if (activeTab === 'usuarios') await ServiceUsuarios.postUsuarios(formDatos);
                else if (activeTab === 'productos') await ServiceProductos.postProductos(formDatos);
                else if (activeTab === 'entradas') await ServiceEntradas.postEntradas(formDatos);
                Swal.fire('Éxito', 'Registro creado correctamente', 'success');
            }
            setEditId(null);
            setFormDatos({});
            cargarDatos();
        } catch (error) {
            Swal.fire('Error', 'Hubo un problema al guardar', 'error');
        }
    };

    const startEdit = (item) => {
        setEditId(item.id);
        setFormDatos(item);
    };

    const cancelEdit = () => {
        setEditId(null);
        setFormDatos({});
    };

    const renderForm = () => {
        if (activeTab === 'usuarios') {
            return (
                <div className="admin-form-container">
                    <h3>{editId ? 'Editar Usuario' : 'Agregar Usuario'}</h3>
                    <form onSubmit={guardarDatos} className="admin-form">
                        <input
                            placeholder="Nombre de Usuario"
                            value={formDatos.nombreUsu || ''}
                            onChange={(e) => setFormDatos({ ...formDatos, nombreUsu: e.target.value })}
                            required
                        />
                        <input
                            placeholder="Contraseña"
                            type="password"
                            value={formDatos.pass || ''}
                            onChange={(e) => setFormDatos({ ...formDatos, pass: e.target.value })}
                            required
                        />
                        <input
                            placeholder="Nombre Completo"
                            value={formDatos.nombre || ''}
                            onChange={(e) => setFormDatos({ ...formDatos, nombre: e.target.value })}
                            required
                        />
                        <input
                            placeholder="Teléfono"
                            value={formDatos.telefono || ''}
                            onChange={(e) => setFormDatos({ ...formDatos, telefono: e.target.value })}
                            required
                        />
                        <select
                            value={formDatos.role || 'Cliente'}
                            onChange={(e) => setFormDatos({ ...formDatos, role: e.target.value })}
                        >
                            <option value="Cliente">Cliente</option>
                            <option value="admin">Admin</option>
                        </select>
                        <div className="form-buttons">
                            <button type="submit" className="btn-save">{editId ? 'Actualizar' : 'Guardar'}</button>
                            {editId && <button type="button" onClick={cancelEdit} className="btn-cancel">Cancelar</button>}
                        </div>
                    </form>
                </div>
            );
        }
        if (activeTab === 'productos') {
            return (
                <div className="admin-form-container">
                    <h3>{editId ? 'Editar Producto' : 'Agregar Producto'}</h3>
                    <form onSubmit={guardarDatos} className="admin-form">
                        <input
                            placeholder="Nombre del Producto"
                            value={formDatos.nombre || ''}
                            onChange={(e) => setFormDatos({ ...formDatos, nombre: e.target.value })}
                            required
                        />
                        <input
                            placeholder="Precio"
                            type="number"
                            value={formDatos.precio || ''}
                            onChange={(e) => setFormDatos({ ...formDatos, precio: e.target.value })}
                            required
                        />
                        <input
                            placeholder="Stock"
                            type="number"
                            value={formDatos.stock || ''}
                            onChange={(e) => setFormDatos({ ...formDatos, stock: e.target.value })}
                            required
                        />
                        <div className="form-buttons">
                            <button type="submit" className="btn-save">{editId ? 'Actualizar' : 'Guardar'}</button>
                            {editId && <button type="button" onClick={cancelEdit} className="btn-cancel">Cancelar</button>}
                        </div>
                    </form>
                </div>
            );
        }
        if (activeTab === 'entradas') {
            return (
                <div className="admin-form-container">
                    <h3>{editId ? 'Editar Entrada' : 'Agregar Entrada'}</h3>
                    <form onSubmit={guardarDatos} className="admin-form">
                        <input
                            placeholder="Partido / Evento"
                            value={formDatos.evento || ''}
                            onChange={(e) => setFormDatos({ ...formDatos, evento: e.target.value })}
                            required
                        />
                        <input
                            placeholder="Fecha"
                            type="date"
                            value={formDatos.fecha || ''}
                            onChange={(e) => setFormDatos({ ...formDatos, fecha: e.target.value })}
                            required
                        />
                        <input
                            placeholder="Precio"
                            type="number"
                            value={formDatos.precio || ''}
                            onChange={(e) => setFormDatos({ ...formDatos, precio: e.target.value })}
                            required
                        />
                        <div className="form-buttons">
                            <button type="submit" className="btn-save">{editId ? 'Actualizar' : 'Guardar'}</button>
                            {editId && <button type="button" onClick={cancelEdit} className="btn-cancel">Cancelar</button>}
                        </div>
                    </form>
                </div>
            );
        }
    };

    return (
        <div className="admin-dashboard">
            <header className="admin-header">
                <h1>Panel de Administración Morado</h1>
                <div className="admin-tabs">
                    <button
                        className={activeTab === 'usuarios' ? 'active' : ''}
                        onClick={() => setActiveTab('usuarios')}
                    > Usuarios </button>
                    <button
                        className={activeTab === 'productos' ? 'active' : ''}
                        onClick={() => setActiveTab('productos')}
                    > Productos </button>
                    <button
                        className={activeTab === 'entradas' ? 'active' : ''}
                        onClick={() => setActiveTab('entradas')}
                    > Entradas </button>
                </div>
            </header>

            <main className="admin-content">
                {renderForm()}

                <div className="admin-table-container">
                    <h3>Listado de {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h3>
                    {cargar ? (
                        <p>Cargando...</p>
                    ) : (
                        <table className="admin-table">
                            <thead>
                                {activeTab === 'usuarios' && (
                                    <tr>
                                        <th>ID</th>
                                        <th>Nombre</th>
                                        <th>Usuario</th>
                                        <th>Teléfono</th>
                                        <th>Rol</th>
                                        <th>Acciones</th>
                                    </tr>
                                )}
                                {activeTab === 'productos' && (
                                    <tr>
                                        <th>ID</th>
                                        <th>Nombre</th>
                                        <th>Precio</th>
                                        <th>Stock</th>
                                        <th>Acciones</th>
                                    </tr>
                                )}
                                {activeTab === 'entradas' && (
                                    <tr>
                                        <th>ID</th>
                                        <th>Evento</th>
                                        <th>Fecha</th>
                                        <th>Precio</th>
                                        <th>Acciones</th>
                                    </tr>
                                )}
                            </thead>
                            <tbody>
                                {datos.map((item) => (
                                    <tr key={item.id}>
                                        <td>{item.id}</td>
                                        {activeTab === 'usuarios' && (
                                            <>
                                                <td>{item.nombre || 'N/A'}</td>
                                                <td>{item.nombreUsu}</td>
                                                <td>{item.telefono || 'N/A'}</td>
                                                <td>{item.role}</td>
                                            </>
                                        )}
                                        {activeTab === 'productos' && (
                                            <>
                                                <td>{item.nombre}</td>
                                                <td>₡{item.precio}</td>
                                                <td>{item.stock}</td>
                                            </>
                                        )}
                                        {activeTab === 'entradas' && (
                                            <>
                                                <td>{item.evento}</td>
                                                <td>{item.fecha}</td>
                                                <td>₡{item.precio}</td>
                                            </>
                                        )}
                                        <td>
                                            <button onClick={() => startEdit(item)} className="btn-edit">Editar</button>
                                            <button onClick={() => manejoDelete(item.id)} className="btn-delete">Eliminar</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </main>


        </div>
    )
}

export default AdminDashboard
