import { useState } from 'react';
import styles from '../styles/Home.module.css';

interface Ad {
  id: string;
  title: string;
  price: string;
  currency: string;
  location: string;
  date: string;
  image: string;
  featured?: boolean;
}

interface AdCardProps {
  ad: Ad;
  language: 'en' | 'ar';
}

const AdCard = ({ ad, language }: AdCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);
  
  const formatPrice = (price: string, currency: string) => {
    const num = parseInt(price).toLocaleString();
    return `${currency} ${num}`;
  };

  return (
    <article className={styles.adCard}>
      <div className={styles.adImageContainer}>
        <img 
          src={ad.image} 
          alt={ad.title}
          className={styles.adImage}
          loading="lazy"
        />
        {ad.featured && (
          <span className={styles.adFeatured}>FEATURED</span>
        )}
        <button 
          className={styles.adFavorite}
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <svg 
            width="18" 
            height="18" 
            viewBox="0 0 24 24" 
            fill={isFavorite ? 'currentColor' : 'none'} 
            stroke="currentColor" 
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>
      <div className={styles.adContent}>
        <p className={styles.adPrice}>
          {formatPrice(ad.price, ad.currency)}
        </p>
        <h3 className={styles.adTitle}>{ad.title}</h3>
        <div className={styles.adMeta}>
          <span className={styles.adLocation}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            {ad.location}
          </span>
          <span>{ad.date}</span>
        </div>
      </div>
    </article>
  );
};

export default AdCard;
