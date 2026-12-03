import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Plus, Trash2 } from '../components/Icons';
import homeSlides from '../data/homeSlides';

const defaults = {
  heroEyebrow: 'THE NEW SEASON EDIT · 2026',
  heroTitle: 'Crafted for\nEvery Step.',
  heroDescription: 'Discover handcrafted leather footwear, thoughtfully designed in Pakistan for everyday distinction and the moments that matter.',
  aboutTitle: 'Three Generations of Master Craft.',
  aboutDescription: 'Rooted in heritage and shaped by skilled hands, Gul Muhammad creates considered footwear with lasting comfort, character and purpose.',
  aboutStory: 'Since 1968, our family has believed that a good pair of shoes should feel right from the first step and keep earning its place for years. We bring together carefully selected materials, practical comfort and thoughtful finishing for men, women and children across Pakistan.',
  announcement: 'Complimentary delivery on selected orders across Pakistan', shippingNote: 'Nationwide delivery across Pakistan. Our team will contact you to confirm your order.', returnPolicy: 'Contact our support team for sizing help, exchanges and after-sales assistance.', contactPhone: '', contactEmail: 'shoemakers@gulmuhammad.pk', seoTitle: 'Gul Muhammad | Premium Leather Shoes in Pakistan', seoDescription: 'Shop premium leather shoes in Pakistan. Discover formal shoes, loafers, heels, flats and children’s footwear crafted for comfort and lasting style.', footerMessage: 'Thoughtful footwear, carefully made for every generation.',
};

export default function SiteContentAdmin() {
  const { db, setDb } = useStore();
  const content = { ...defaults, ...(db.siteContent || {}) };
  const [draft, setDraft] = useState(content);
  const [slides, setSlides] = useState(db.heroSlides?.length ? db.heroSlides : homeSlides.map((slide, index) => ({ ...slide, id: `slide-${index + 1}` })));
  const [saved, setSaved] = useState(false);
  const update = (key, value) => setDraft(current => ({ ...current, [key]: value }));
  const updateSlide = (id, key, value) => setSlides(current => current.map(slide => slide.id === id ? { ...slide, [key]: value } : slide));
  const addSlide = () => setSlides(current => [...current, { id: `slide-${Date.now()}`, image: '', label: 'NEW COLLECTION', number: `0${current.length + 1}`, alt: 'Gul Muhammad footwear collection' }]);
  const removeSlide = id => setSlides(current => current.filter(slide => slide.id !== id));
  function save(event) {
    event.preventDefault();
    setDb(current => ({ ...current, siteContent: draft, heroSlides: slides.filter(slide => slide.image.trim()) }));
    setSaved(true); window.setTimeout(() => setSaved(false), 2600);
  }
  return <div className="admin-content">
    <div className="admin-page-title"><div><span className="eyebrow">STOREFRONT STUDIO</span><h1>Website Content</h1><p>Update your homepage story, About page and hero photography without touching code.</p></div></div>
    <form className="admin-form" onSubmit={save}>
      <h2>Homepage hero</h2><div className="admin-form-grid">
        <label>Hero eyebrow<input value={draft.heroEyebrow} onChange={e => update('heroEyebrow', e.target.value)}/></label>
        <label className="span-2">Hero headline<textarea rows="2" value={draft.heroTitle} onChange={e => update('heroTitle', e.target.value)}/><small className="field-help">Use a new line to control the headline layout.</small></label>
        <label className="span-2">Hero description<textarea rows="3" value={draft.heroDescription} onChange={e => update('heroDescription', e.target.value)}/></label>
      </div>
      <h2 className="content-subheading">About the shoemakers</h2><div className="admin-form-grid">
        <label className="span-2">About page headline<input value={draft.aboutTitle} onChange={e => update('aboutTitle', e.target.value)}/></label>
        <label className="span-2">About page introduction<textarea rows="4" value={draft.aboutDescription} onChange={e => update('aboutDescription', e.target.value)}/></label><label className="span-2">Our full brand story<textarea rows="5" value={draft.aboutStory || ''} onChange={e => update('aboutStory', e.target.value)}/></label>
      </div>
      <h2 className="content-subheading">Store details & customer information</h2><div className="admin-form-grid"><label className="span-2">Announcement bar message<input value={draft.announcement || ''} onChange={e => update('announcement', e.target.value)}/></label><label>Customer support phone<input value={draft.contactPhone || ''} onChange={e => update('contactPhone', e.target.value)}/></label><label>Support email<input type="email" value={draft.contactEmail || ''} onChange={e => update('contactEmail', e.target.value)}/></label><label className="span-2">Delivery information<textarea rows="2" value={draft.shippingNote || ''} onChange={e => update('shippingNote', e.target.value)}/></label><label className="span-2">Returns & exchange information<textarea rows="2" value={draft.returnPolicy || ''} onChange={e => update('returnPolicy', e.target.value)}/></label><label className="span-2">SEO page title<input value={draft.seoTitle || ''} onChange={e => update('seoTitle', e.target.value)}/></label><label className="span-2">SEO meta description<textarea rows="2" value={draft.seoDescription || ''} onChange={e => update('seoDescription', e.target.value)}/></label><label className="span-2">Footer brand message<input value={draft.footerMessage || ''} onChange={e => update('footerMessage', e.target.value)}/></label></div><div className="admin-form-actions"><button className="btn btn-dark">Save Website Copy ↗</button>{saved && <span className="save-confirmation">Changes saved to the storefront.</span>}</div>
    </form>
    <section className="admin-panel slide-manager">
      <div className="panel-heading"><div><h2>Hero image carousel</h2><p>Paste direct image URLs. Keep images landscape for the best result.</p></div><button type="button" className="btn btn-light" onClick={addSlide}><Plus size={15}/> Add slide</button></div>
      {slides.map((slide, index) => <article className="slide-editor" key={slide.id || index}>
        <div className="slide-preview">{slide.image ? <img src={slide.image} alt="Slide preview"/> : <span>IMAGE PREVIEW</span>}</div>
        <div className="slide-fields">
          <label>Image URL<input type="url" value={slide.image || ''} onChange={e => updateSlide(slide.id, 'image', e.target.value)} placeholder="https://..."/></label>
          <label>Slide label<input value={slide.label || ''} onChange={e => updateSlide(slide.id, 'label', e.target.value)}/></label>
          <label>Accessibility description<input value={slide.alt || ''} onChange={e => updateSlide(slide.id, 'alt', e.target.value)}/></label>
        </div>
        <button type="button" className="table-action danger" onClick={() => removeSlide(slide.id)} aria-label={`Remove slide ${index + 1}`}><Trash2 size={16}/></button>
      </article>)}
      <p className="form-hint">Save Website Copy to publish both text and slide changes. Empty image URLs are ignored.</p>
      <button type="button" className="btn btn-dark" onClick={() => { setDb(current => ({ ...current, siteContent: draft, heroSlides: slides.filter(slide => slide.image?.trim()) })); setSaved(true); }}>Save all storefront content ↗</button>
    </section>
  </div>;
}
