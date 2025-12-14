import { useState, useEffect } from "react";
import { type Ad, sampleAds } from "../data/sampleAds";

interface UseAdsOptions {
  category?: string;
  featured?: boolean;
  delay?: number;
}

interface UseAdsResult {
  ads: Ad[];
  loading: boolean;
  error: string | null;
}

export const useAds = (options: UseAdsOptions = {}): UseAdsResult => {
  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAds = () => {
      return new Promise<Ad[]>((resolve, reject) => {
        // Simulate network delay
        const delay = options.delay ?? 800;

        setTimeout(() => {
          try {
            let filteredAds = [...sampleAds];

            if (options.category) {
              filteredAds = filteredAds.filter(
                (ad) => ad.category === options.category
              );
            }

            if (options.featured) {
              filteredAds = filteredAds.filter((ad) => ad.featured);
            }

            resolve(filteredAds);
          } catch (err) {
            reject(new Error("Failed to fetch ads"));
          }
        }, delay);
      });
    };

    setLoading(true);
    setError(null);

    fetchAds()
      .then((data) => {
        setAds(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [options.category, options.featured, options.delay]);

  return { ads, loading, error };
};

// Fetch ads for multiple categories
export const useMultiCategoryAds = (categories: string[]): UseAdsResult => {
  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAllCategories = () => {
      const promises = categories.map((category) => {
        return new Promise<Ad[]>((resolve) => {
          setTimeout(() => {
            const categoryAds = sampleAds.filter(
              (ad) => ad.category === category
            );
            resolve(categoryAds);
          }, 500 + Math.random() * 500);
        });
      });

      return Promise.all(promises);
    };

    setLoading(true);
    setError(null);

    fetchAllCategories()
      .then((results) => {
        const allAds = results.flat();
        setAds(allAds);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [categories.join(",")]);

  return { ads, loading, error };
};
