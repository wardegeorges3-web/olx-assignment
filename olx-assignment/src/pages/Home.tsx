import { useState } from "react";
import Header from "../components/Header";
import AdCard from "../components/AdCard";
import { useMultiCategoryAds } from "../hooks/useAds";
import { homeCategories } from "../data/categories";
import styles from "../styles/Home.module.css";

const Home = () => {
  const [language, setLanguage] = useState<"en" | "ar">("en");
  const { ads, loading } = useMultiCategoryAds([
    "cars",
    "properties",
    "mobiles",
  ]);

  const t = translations[language];

  const carAds = ads.filter((ad) => ad.category === "cars");
  const propertyAds = ads.filter((ad) => ad.category === "properties");
  const mobileAds = ads.filter((ad) => ad.category === "mobiles");

  return (
    <div dir={language === "ar" ? "rtl" : "ltr"}>
      <Header language={language} onLanguageChange={setLanguage} />

      <main className={styles.container}>
        <section className={styles.bannersSection}>
          <div className={styles.mainBanner}>
            <div className={styles.bannerContent}>
              <h2 className={styles.bannerTitle}>
                <span>BLACK</span> FRIDAY
              </h2>
              <button className={styles.bannerButton}>SHOP NOW</button>
            </div>
          </div>
          <div className={styles.sideBanner}>
            <h3 className={styles.sideBannerTitle}>
              SHORT TERM RENTALS = FAST INCOME
            </h3>
            <div className={styles.sideBannerBadge}>
              <span>FREE</span>
              <span>LISTING</span>
            </div>
          </div>
        </section>

        <section className={styles.categoriesSection}>
          <h2 className={styles.sectionTitle}>{t.allCategories}</h2>
          <div className={styles.categoriesGrid}>
            {homeCategories.map((category) => (
              <div key={category.id} className={styles.categoryCard}>
                <span className={styles.categoryName}>
                  {language === "ar" ? category.nameAr : category.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.adsSection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>{t.carsForSale}</h2>
            <span className={styles.viewAll}>
              {t.viewAll}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </div>
          {loading ? (
            <div className={styles.loading}>
              <div className={styles.spinner}></div>
            </div>
          ) : (
            <div className={styles.adsGrid}>
              {carAds.map((ad) => (
                <AdCard key={ad.id} ad={ad} language={language} />
              ))}
            </div>
          )}
        </section>

        <section className={styles.adsSection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>{t.properties}</h2>
            <span className={styles.viewAll}>
              {t.viewAll}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </div>
          {loading ? (
            <div className={styles.loading}>
              <div className={styles.spinner}></div>
            </div>
          ) : (
            <div className={styles.adsGrid}>
              {propertyAds.map((ad) => (
                <AdCard key={ad.id} ad={ad} language={language} />
              ))}
            </div>
          )}
        </section>

        <section className={styles.adsSection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>{t.mobilePhones}</h2>
            <span className={styles.viewAll}>
              {t.viewAll}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </div>
          {loading ? (
            <div className={styles.loading}>
              <div className={styles.spinner}></div>
            </div>
          ) : (
            <div className={styles.adsGrid}>
              {mobileAds.map((ad) => (
                <AdCard key={ad.id} ad={ad} language={language} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

const translations = {
  en: {
    allCategories: "All categories",
    carsForSale: "Cars for Sale",
    properties: "Properties",
    mobilePhones: "Mobile Phones",
    viewAll: "View all",
  },
  ar: {
    allCategories: "جميع الفئات",
    carsForSale: "سيارات للبيع",
    properties: "عقارات",
    mobilePhones: "هواتف محمولة",
    viewAll: "عرض الكل",
  },
};

export default Home;
