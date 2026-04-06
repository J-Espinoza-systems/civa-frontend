import { useState, useEffect } from "react";
import { findAll } from "../../services/BusService"; 

export const BusApp = () => {
    const [buses, setBuses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [busIdSearch, setBusIdSearch] = useState("");

    useEffect(() => {
        getBuses();
    }, []);

    const getBuses = async () => {
        try {
            setIsLoading(true);
            const data = await findAll();
            
            const listaFinal = data?.content ? data.content : (Array.isArray(data) ? data : []);
            
            setBuses(listaFinal);
            setError(null);
        } catch (err) {
            console.error("Error al cargar buses:", err);
            setError("No se pudo conectar con el servidor de Spring Boot.");
            setBuses([]); 
        } finally {
            setIsLoading(false);
        }
    };

    
    const handleSearch = (e) => {
        setBusIdSearch(e.target.value);
    };

   
    const busesFiltrados = buses.filter(bus => 
        bus.id.toString().includes(busIdSearch)
    );

    return (
        <div className="container-fluid bg-light vh-100 py-5">
            <div className="card shadow-lg border-0">
                <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center p-3">
                    <h2 className="mb-0">Panel de Flota - CIVA </h2>
                    <div className="d-flex align-items-center">
                        {}
                        <input 
                            type="text" 
                            className="form-control form-control-sm me-3" 
                            placeholder="Buscar por ID"
                            value={busIdSearch}
                            onChange={handleSearch}
                            style={{width: '200px'}}
                        />
                        <span className="badge bg-info"> Total Buses {busesFiltrados.length}</span>
                    </div>
                </div>
                
                <div className="card-body">
                    {isLoading && (
                        <div className="text-center my-5">
                            <div className="spinner-grow text-primary" role="status"></div>
                            <p className="mt-2">Sincronizando con la base de datos de CIVA...</p>
                        </div>
                    )}

                    {error && (
                        <div className="alert alert-danger" role="alert">
                            {error} - Revisa el puerto 8082.
                        </div>
                    )}

                    {!isLoading && !error && (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle">
                                <thead className="table-light text-secondary text-uppercase small">
                                    <tr>
                                        <th>ID</th>
                                        <th>Nro. Bus</th>
                                        <th>Placa</th>
                                        <th>Marca</th>
                                        <th>Características</th>
                                        <th className="text-center">Estado</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {busesFiltrados.length > 0 ? (
                                        busesFiltrados.map((bus) => (
                                            <tr key={bus.id}>
                                                <td className="text-muted">#{bus.id}</td>
                                                <td className="fw-bold text-primary">{bus.busNumero}</td>
                                                <td><code className="text-dark bg-light px-2 py-1 rounded">{bus.placa}</code></td>
                                                <td>
                                                    <span className="text-uppercase small fw-bold">
                                                        {bus.marca?.nombre || "N/A"}
                                                    </span>
                                                </td>
                                                <td className="text-truncate" style={{maxWidth: '250px'}} title={bus.caracteristicas}>
                                                    {bus.caracteristicas}
                                                </td>
                                                <td className="text-center">
                                                    <div className={`badge rounded-pill ${bus.estado ? 'bg-success' : 'bg-warning text-dark'}`}>
                                                        {bus.estado ? 'ACTIVO' : 'MANTENIMIENTO'}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6" className="text-center py-4 text-muted">
                                                No se encontraron buses con el criterio buscado.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
                <div className="card-footer bg-white text-end">
                    <button className="btn btn-outline-secondary btn-sm" onClick={getBuses}>
                        🔄 Refrescar Datos
                    </button>
                </div>
            </div>
        </div>
    );
};