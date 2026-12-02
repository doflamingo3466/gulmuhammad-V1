import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function SiteLayout({ children }) {
  const location = useLocation();

  useEffect(() => {
    const targets = document.querySelectorAll('main .section, main .page-heading, main .collection-hero, main .sale-hero, main .contact-layout, main .craft-section, main .feature-split, main .promise-section, main .review-section, main .closing-cta, main .timeline, main .about-cta');
    if (!('IntersectionObserver' in window)) {
      targets.forEach(target => target.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });

    targets.forEach((target, index) => {
      target.classList.add('scroll-reveal');
      target.style.setProperty('--reveal-delay', `${Math.min(index % 3, 2) * 75}ms`);
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return <><Header /><main>{children}</main><Footer /></>;
}
