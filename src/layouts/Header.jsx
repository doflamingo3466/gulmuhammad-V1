import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, ShoppingBag, Menu, X, ChevronDown } from '../components/Icons';
import { useStore } from '../context/StoreContext';
import { getSubcategories } from '../data/categories';
const departments = ['Men', 'Women', 'Kids'];
export default function Header() {
    const { cartCount, db } = useStore();
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const navigate = useNavigate();
    function closeMenu() {
        setMenuOpen(false);
    }
    function submitSearch(event) {
        event.preventDefault();
        const query = event.currentTarget.elements.q.value;
        navigate(`/search?q=${encodeURIComponent(query)}`);
        setSearchOpen(false);
    }
    return <>
    <div className="utility">
      <span>EST. 1968 · BESPOKE SHOEMAKERS</span>
      <span>COMPLIMENTARY CEDAR SHOE TREES OVER $250</span>
      <span>FREE GLOBAL SHIPPING</span>
    </div>

    {db.ribbon?.active && <div className="promo-ribbon">
      {db.ribbon.text} <b>{db.ribbon.code}</b> <span>—</span> A considered first step.
    </div>}

    <header className="site-header">
      <button className="mobile-menu icon-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
        {menuOpen ? <X /> : <Menu />}
      </button>

      <Link to="/" className="brand" onClick={closeMenu}>
        <img src="/assets/gul-muhammad-logo.png" alt="Gul Muhammad logo"/>
        <span>GUL MUHAMMAD<small>SHOEMAKERS · EST. 1968</small></span>
      </Link>

      <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
        {departments.map(department => <div className="nav-department" key={department}>
          <Link className="nav-department-trigger" to={`/collections/${department.toLowerCase()}`} onClick={closeMenu}>
            {department} <ChevronDown size={12}/>
          </Link>
          <div className="mega-menu">
            <div className="mega-menu-intro">
              <span className="eyebrow">THE GUL MUHAMMAD EDIT</span>
              <h3>{department}'s footwear</h3>
              <p>Considered styles, made to be worn and kept for years.</p>
              <Link to={`/collections/${department.toLowerCase()}`} onClick={closeMenu}>
                SHOP ALL {department.toUpperCase()} ↗
              </Link>
            </div>
            <div className="mega-menu-links">
              <span className="mega-menu-label">SHOP BY CATEGORY</span>
              {getSubcategories(department).map(category => <Link key={category} to={`/collections/${department.toLowerCase()}?subcategory=${encodeURIComponent(category)}`} onClick={closeMenu}>
                {category}<span>↗</span>
              </Link>)}
            </div>
            <div className="mega-menu-note">
              <span>EST. 1968</span>
              <b>Crafted with intention.<br />Worn with distinction.</b>
              <small>DISCOVER THE ATELIER</small>
            </div>
          </div>
        </div>)}
        <Link to="/sale" className="sale-nav-link" onClick={closeMenu}>Sale</Link>
        <Link to="/about" onClick={closeMenu}>Our Atelier</Link>
        <Link to="/contact" onClick={closeMenu}>Contact</Link>
      </nav>

      <div className="header-actions">
        <button className="icon-btn" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search">
          <Search />
        </button>
        <Link className="icon-btn" to="/account" aria-label="Account"><User /></Link>
        <Link className="bag-link" to="/bag"><ShoppingBag /><span>Bag ({cartCount})</span></Link>
      </div>
    </header>

    {searchOpen && <form className="search-panel" onSubmit={submitSearch}>
      <Search />
      <input name="q" placeholder="Search the collection, style or SKU…" autoFocus/>
      <button type="submit">Search</button>
    </form>}
  </>;
}
