import { Heart, ArrowUpRight } from './Icons';
export default function ProductCard({ product, onOpen }) {
    const sale = product.onSale && Number(product.salePrice) > 0 && Number(product.salePrice) < Number(product.price);
    const currentPrice = sale ? Number(product.salePrice) : Number(product.price);
    return <article className="product-card"><button className="product-photo" onClick={() => onOpen(product)}><img src={product.image} alt={product.name}/>{(sale || product.tag) && <span className="product-tag">{sale ? (product.saleLabel || 'SALE') : product.tag}</span>}<span className="quick-view">Quick view <ArrowUpRight size={14}/></span></button><div className="product-meta"><div><small>{product.id} · {product.category}</small><h3>{product.name}</h3><p>{product.color}</p></div><strong className={sale ? 'sale-price' : ''}>{sale && <del>${Number(product.price).toFixed(2)}</del>} ${currentPrice.toFixed(2)}</strong></div></article>;
}
