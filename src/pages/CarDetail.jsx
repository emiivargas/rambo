import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { useCart } from '../context/CartContext.jsx';

export default function CarDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single();

      if (error) console.error('Error al cargar producto:', error);
      else {
        setProduct(data);
        setMainImage(data.image_url); 
      }
    };
    fetchProduct();
  }, [id]);

  if (!product) return <div className="alert">Auto no encontrado</div>;

  return (
    <div className="car-detail">
      <h1 className="h2">{product.name}</h1>

      <div className="main-image">
        <img src={mainImage} alt={product.name} />
      </div>

      <div className="gallery">
        {[product.image_url, ...(product.galeria || [])].map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`Vista ${i + 1}`}
            className="thumbnail"
            onClick={() => setMainImage(img)}
            style={{ cursor: 'pointer', border: img === mainImage ? '2px solid var(--primary)' : '1px solid var(--line)' }}
          />
        ))}
      </div>

      <div className="info">
        <h2><strong>Precio:</strong> USD {Number(product.price).toLocaleString('es-AR')}</h2>
        <h3><strong>Motor:</strong> {product.motor}</h3>
        <h3><strong>Detalles:</strong> {product.detalles}</h3>
      </div>

      <div className="payments">
        <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" alt="Visa" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png" alt="MasterCard" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Mercado_Pago.svg/512px-Mercado_Pago.svg.png" alt="Mercado Pago" />
      </div>

      <div className="actions">
        <button className="btn" onClick={() => addToCart(product)}>Añadir al carrito</button>
      </div>
    </div>
  );
}
