import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { Link } from 'react-router-dom';

export default function Home({theme}) {
   console.log('Tema recibido:', theme);
  const [featured, setFeatured] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setErr(null);

      const { data: featuredCar, error: featuredError } = await supabase
        .from('products')
        .select('*')
        .eq('name', 'Ferrari Z1 X3')
        .single();

      if (featuredError) console.error('Error al cargar auto destacado:', featuredError);
      else setFeatured(featuredCar);

      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('id', { ascending: true });

      if (error) setErr(error.message);
      setProducts(data || []);
      setLoading(false);
    };

    fetchData();
  }, []);

  const [sortBy, setSortBy] = useState('default');
  const [showFilters, setShowFilters] = useState(false);

const [vehicleType, setVehicleType] = useState('all');

const sortedProducts = [...products]
  .filter(p => {
    if (vehicleType === 'auto') return p.type === 'auto';
    if (vehicleType === 'moto') return p.type === 'moto';
    return true; 
  })
  .sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'priceAsc') return a.price - b.price;
    if (sortBy === 'priceDesc') return b.price - a.price;
    return 0; 
  });




  return (
    
    <div className="home-page">
      {featured && (
        <section className="hero">
          <Link to={`/car/${featured.id}`} className="hero-link">
            <div className="hero-content">
              <div className="hero-text">
                <h1>BIENVENIDO/A</h1>
                <h2>{featured.name}</h2>
              </div>
              <img src={featured.image_url} alt={featured.name} className="hero-img" />
            </div>
          </Link>
        </section>
      )}

      <section className="catalog">
        <div className="catalog-header">
          <h2 className="h2">Catálogo</h2>
            <button className="filter-btn" onClick={() => setShowFilters(!showFilters)} title="Ordenar catálogo">
              <span className="filter-icon">≡</span>
              {showFilters && (
                 <div className="filter-menu">
                    <strong className={`filter-btn ${theme}`}>Ordenar por:</strong>
                    <button className={`filter-btn ${theme}`} onClick={() => setSortBy('default')}>Orden original</button>
                    <button className={`filter-btn ${theme}`} onClick={() => setSortBy('name')}>Nombre (A-Z)</button>
                    <button className={`filter-btn ${theme}`} onClick={() => setSortBy('priceAsc')}>Precio (menor a mayor)</button>
                    <button className={`filter-btn ${theme}`} onClick={() => setSortBy('priceDesc')}>Precio (mayor a menor)</button>

                    <strong className={`filter-btn ${theme}`}>Filtrar por tipo:</strong>
                    <button className={`filter-btn ${theme}`} onClick={() => setVehicleType('all')}>Todos</button>
                    <button className={`filter-btn ${theme}`} onClick={() => setVehicleType('auto')}>Autos</button>
                    <button className={`filter-btn ${theme}`} onClick={() => setVehicleType('moto')}>Motos</button>
                 </div>
              )}
            </button>
        </div>
        


        {loading ? (
          <div className="skeleton-grid">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skel-card">
                <div className="skel-img" />
                <div className="skel-line" style={{ width: '70%' }} />
                <div className="skel-line" style={{ width: '40%' }} />
                <div className="skel-line" style={{ width: '90%', marginBottom: 16 }} />
              </div>
            ))}
          </div>
        ) : err ? (
          <div className="alert">
            <h3>Error consultando productos</h3>
            <code>{err}</code>
          </div>
        ) : products.length === 0 ? (
          <p className="muted">Sin productos por ahora. Cargá algunos en Supabase → Table editor.</p>
        ) : (
          <div className="grid">
            {sortedProducts.map((p) => (
            <Link to={`/car/${p.id}`} key={p.id} className="card">
              {p.image_url && <img src={p.image_url} alt={p.name} />}
              <div className="card-body">
                <h3 className="h3">{p.name}</h3>
                <div><strong>${Number(p.price).toLocaleString('es-AR')}</strong></div>
              </div>
            </Link>
            ))}

          </div>

        )}
      </section>
    </div>
  );
}
