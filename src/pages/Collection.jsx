import { useMemo, useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { getSubcategories, inferSubcategory } from '../data/categories';
export default function Collection() {
    const { department = 'all' } = useParams();
    const [searchParams] = useSearchParams();
    const requestedSubcategory = searchParams.get('subcategory') || 'All';
    const { db } = useStore();
    const [cat, setCat] = useState('All');
    const [sort, setSort] = useState('Featured');
    const [query, setQuery] = useState(searchParams.get('q') || '');
    const nav = useNavigate();
    const title = department === 'all' ? 'The Footwear Collection' : `${department[0].toUpperCase() + department.slice(1)}'s Footwear`;
    const scopedProducts = db.products.filter(p => department === 'all' || p.department.toLowerCase() === department);
    const subcategoryOptions = department === 'all' ? ['All', ...new Set(scopedProducts.map(inferSubcategory))] : ['All', ...getSubcategories(department[0].toUpperCase() + department.slice(1))];
    const activeSubcategory = subcategoryOptions.includes(requestedSubcategory) ? requestedSubcategory : 'All';
    const list = useMemo(() => {
        let a = db.products.filter(p => department === 'all' || p.department.toLowerCase() === department);
        if (activeSubcategory !== 'All')
            a = a.filter(p => inferSubcategory(p) === activeSubcategory);
        if (cat !== 'All')
            a = a.filter(p => p.category === cat);
        if (query)
            a = a.filter(p => `${p.name} ${p.category} ${p.color || ''}`.toLowerCase().includes(query.toLowerCase()));
        if (sort === 'Price: Low to High')
            a.sort((x, y) => x.price - y.price);
        if (sort === 'Price: High to Low')
            a.sort((x, y) => y.price - x.price);
        return a;
    }, [db, department, activeSubcategory, cat, sort, query]);
    const cats = ['All', ...new Set(scopedProducts.filter(p => activeSubcategory === 'All' || inferSubcategory(p) === activeSubcategory).map(p => p.category))];
    function chooseSubcategory(value) { nav(value === 'All' ? `/collections/${department}` : `/collections/${department}?subcategory=${encodeURIComponent(value)}`); setCat('All'); }
    return <div className="collection-page">
    <div className="collection-hero"><span className="eyebrow">GUL MUHAMMAD · COLLECTION 2026</span><h1>{activeSubcategory === 'All' ? title : `${activeSubcategory} ${title}`}</h1><p>Lasted in full-grain leather, finished by hand and designed to be worn for years to come.</p><div className="crumb">HOME / COLLECTIONS / {department.toUpperCase()} {activeSubcategory !== 'All' && `/ ${activeSubcategory.toUpperCase()}`}</div></div>
    <div className="wrap collection-tools"><div className="subcategory-chips"><span className="filter-caption">SHOP BY CATEGORY</span>{subcategoryOptions.map(c => <button className={activeSubcategory === c ? 'active' : ''} onClick={() => chooseSubcategory(c)} key={c}>{c}</button>)}</div><div className="chips style-chips">{cats.map(c => <button className={cat === c ? 'active' : ''} onClick={() => setCat(c)} key={c}>{c}</button>)}</div><div className="sort-tools"><input placeholder="Search styles…" value={query} onChange={e => setQuery(e.target.value)}/><select value={sort} onChange={e => setSort(e.target.value)}><option>Featured</option><option>Price: Low to High</option><option>Price: High to Low</option></select></div></div>
    <div className="wrap collection-count">SHOWING {list.length} PAIRS <span>HANDCRAFTED · FULL-GRAIN CALFSKIN</span></div><div className="wrap product-grid collection-grid">{list.map(p => <ProductCard key={p.id} product={p} onOpen={p => nav(`/product/${p.id}`)}/>)}</div>{!list.length && <div className="empty-state">No pairs found in this selection.</div>}
  </div>;
}
