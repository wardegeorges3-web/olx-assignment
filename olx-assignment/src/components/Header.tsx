import { Link } from 'react-router-dom';
import styles from '../styles/Header.module.css';

interface HeaderProps {
  language: 'en' | 'ar';
  onLanguageChange: (lang: 'en' | 'ar') => void;
}

const Header = ({ language, onLanguageChange }: HeaderProps) => {
  const t = translations[language];
  
  const navCategories = [
    { name: t.carsForSale, slug: 'cars' },
    { name: t.apartmentsForRent, slug: 'apartments-rent' },
    { name: t.mobilePhones, slug: 'mobiles' },
    { name: t.laptopsTablets, slug: 'laptops' },
    { name: t.vacationRentals, slug: 'vacation' },
    { name: t.motorcycles, slug: 'motorcycles' },
    { name: t.homeDecoration, slug: 'home-decor' },
    { name: t.jobs, slug: 'jobs' },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.headerTop}>
        <div className={styles.headerContainer}>
          <Link to="/" className={styles.logo}>
            Olx
          </Link>
          
          <button className={styles.locationSelector}>
            <svg className={styles.locationIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span>{t.lebanon}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>
          
          <div className={styles.searchContainer}>
            <input 
              type="text" 
              placeholder={t.searchPlaceholder}
              className={styles.searchInput}
            />
            <button className={styles.searchButton}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="M21 21l-4.35-4.35"/>
              </svg>
            </button>
          </div>
          
          <div className={styles.headerActions}>
            <button 
              className={styles.langToggle}
              onClick={() => onLanguageChange(language === 'en' ? 'ar' : 'en')}
            >
              {language === 'en' ? 'العربية' : 'English'}
            </button>
            
            <button className={styles.iconButton} aria-label="Chat">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </button>
            
            <button className={styles.iconButton} aria-label="Notifications">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
            </button>
            
            <button className={styles.iconButton} aria-label="Favorites">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
            
            <button className={styles.iconButton} aria-label="Account">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </button>
            
            <Link to="/post-ad" className={styles.sellButton}>
              <span className={styles.sellButtonIcon}>+</span>
              <span>{t.sell}</span>
            </Link>
          </div>
        </div>
      </div>
      
      <nav className={styles.categoryNav}>
        <div className={styles.categoryList}>
          <span className={styles.allCategories}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
            {t.allCategories}
          </span>
          {navCategories.map((cat) => (
            <span key={cat.slug} className={styles.categoryItem}>
              {cat.name}
            </span>
          ))}
        </div>
      </nav>
    </header>
  );
};

const translations = {
  en: {
    lebanon: 'Lebanon',
    searchPlaceholder: 'Find Cars, Mobile Phones and more...',
    sell: 'Sell',
    allCategories: 'ALL CATEGORIES',
    carsForSale: 'Cars for Sale',
    apartmentsForRent: 'Apartments & Villas For Rent',
    mobilePhones: 'Mobile Phones',
    laptopsTablets: 'Laptops, Tablets & Computers',
    vacationRentals: 'Vacation Rentals & Weekend Getaways',
    motorcycles: 'Motorcycles & ATVs',
    homeDecoration: 'Home Decoration & Accessories',
    jobs: 'Jobs',
  },
  ar: {
    lebanon: 'لبنان',
    searchPlaceholder: 'ابحث عن سيارات، هواتف محمولة والمزيد...',
    sell: 'بيع',
    allCategories: 'جميع الفئات',
    carsForSale: 'سيارات للبيع',
    apartmentsForRent: 'شقق وفلل للإيجار',
    mobilePhones: 'هواتف محمولة',
    laptopsTablets: 'لابتوب وأجهزة',
    vacationRentals: 'إيجارات للعطل',
    motorcycles: 'دراجات نارية',
    homeDecoration: 'ديكور المنزل',
    jobs: 'وظائف',
  },
};

export default Header;
