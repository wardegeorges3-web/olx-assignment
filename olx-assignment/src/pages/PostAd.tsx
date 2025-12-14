import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  categories,
  type Category,
  type SubCategory,
} from "../data/categories";
import styles from "../styles/PostAd.module.css";

interface CategoryField {
  name: string;
  label: string;
  type: "text" | "select" | "number" | "textarea" | "toggle";
  required: boolean;
  options?: { value: string; label: string }[];
  placeholder?: string;
}

const categoryFormFields: Record<string, CategoryField[]> = {
  "apartments-sale": [
    {
      name: "propertyType",
      label: "Property Type",
      type: "select",
      required: true,
      options: [
        { value: "apartment", label: "Apartment" },
        { value: "villa", label: "Villa" },
        { value: "duplex", label: "Duplex" },
        { value: "penthouse", label: "Penthouse" },
      ],
    },
    {
      name: "ownership",
      label: "Ownership",
      type: "toggle",
      required: true,
      options: [
        { value: "owner", label: "By Owner" },
        { value: "company", label: "By Company" },
      ],
    },
    {
      name: "bedrooms",
      label: "Bedrooms",
      type: "select",
      required: true,
      options: [
        { value: "1", label: "1" },
        { value: "2", label: "2" },
        { value: "3", label: "3" },
        { value: "4", label: "4" },
        { value: "5+", label: "5+" },
      ],
    },
    {
      name: "bathrooms",
      label: "Bathrooms",
      type: "select",
      required: true,
      options: [
        { value: "1", label: "1" },
        { value: "2", label: "2" },
        { value: "3", label: "3" },
        { value: "4+", label: "4+" },
      ],
    },
    {
      name: "size",
      label: "Size (m²)",
      type: "number",
      required: true,
      placeholder: "Enter size (m²)",
    },
    {
      name: "furnished",
      label: "Furnished",
      type: "select",
      required: false,
      options: [
        { value: "yes", label: "Yes" },
        { value: "no", label: "No" },
        { value: "semi", label: "Semi-Furnished" },
      ],
    },
  ],
  "cars-for-sale": [
    {
      name: "make",
      label: "Make",
      type: "select",
      required: true,
      options: [
        { value: "bmw", label: "BMW" },
        { value: "mercedes", label: "Mercedes-Benz" },
        { value: "toyota", label: "Toyota" },
        { value: "honda", label: "Honda" },
        { value: "audi", label: "Audi" },
        { value: "nissan", label: "Nissan" },
        { value: "hyundai", label: "Hyundai" },
        { value: "kia", label: "KIA" },
      ],
    },
    {
      name: "model",
      label: "Model",
      type: "text",
      required: true,
      placeholder: "Enter model",
    },
    {
      name: "year",
      label: "Year",
      type: "select",
      required: true,
      options: Array.from({ length: 30 }, (_, i) => {
        const year = 2024 - i;
        return { value: year.toString(), label: year.toString() };
      }),
    },
    {
      name: "kilometers",
      label: "Kilometers",
      type: "number",
      required: true,
      placeholder: "Enter kilometers",
    },
    {
      name: "transmission",
      label: "Transmission",
      type: "toggle",
      required: true,
      options: [
        { value: "automatic", label: "Automatic" },
        { value: "manual", label: "Manual" },
      ],
    },
    {
      name: "fuelType",
      label: "Fuel Type",
      type: "select",
      required: true,
      options: [
        { value: "petrol", label: "Petrol" },
        { value: "diesel", label: "Diesel" },
        { value: "hybrid", label: "Hybrid" },
        { value: "electric", label: "Electric" },
      ],
    },
    {
      name: "bodyType",
      label: "Body Type",
      type: "select",
      required: false,
      options: [
        { value: "sedan", label: "Sedan" },
        { value: "suv", label: "SUV" },
        { value: "hatchback", label: "Hatchback" },
        { value: "coupe", label: "Coupe" },
        { value: "pickup", label: "Pickup" },
      ],
    },
  ],
};

const PostAd = () => {
  const [language, setLanguage] = useState<"en" | "ar">("en");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );
  const [selectedSubcategory, setSelectedSubcategory] =
    useState<SubCategory | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const t = translations[language];

  const handleCategorySelect = (category: Category) => {
    setSelectedCategory(category);
    setSelectedSubcategory(null);
    setFormData({});
  };

  const handleSubcategorySelect = (subcategory: SubCategory) => {
    setSelectedSubcategory(subcategory);
    setFormData({});
  };

  const handleReset = () => {
    setSelectedCategory(null);
    setSelectedSubcategory(null);
    setFormData({});
  };

  const handleFieldChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const currentFields = selectedSubcategory
    ? categoryFormFields[selectedSubcategory.slug] || []
    : [];

  const renderField = (field: CategoryField) => {
    const value = formData[field.name] || "";

    switch (field.type) {
      case "select":
        return (
          <div key={field.name} className={styles.formGroup}>
            <label className={styles.formLabel}>
              {field.label}
              {field.required && <span className={styles.required}>*</span>}
            </label>
            <select
              className={styles.formSelect}
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
            >
              <option value="">Select {field.label.toLowerCase()}</option>
              {field.options?.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        );

      case "toggle":
        return (
          <div key={field.name} className={styles.formGroup}>
            <label className={styles.formLabel}>
              {field.label}
              {field.required && <span className={styles.required}>*</span>}
            </label>
            <div className={styles.toggleGroup}>
              {field.options?.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`${styles.toggleButton} ${
                    value === opt.value ? styles.active : ""
                  }`}
                  onClick={() => handleFieldChange(field.name, opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        );

      case "number":
      case "text":
        return (
          <div key={field.name} className={styles.formGroup}>
            <label className={styles.formLabel}>
              {field.label}
              {field.required && <span className={styles.required}>*</span>}
            </label>
            <input
              type={field.type}
              className={styles.formInput}
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              placeholder={field.placeholder}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className={styles.pageContainer}
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <header
        style={{
          background: "var(--olx-white)",
          padding: "var(--olx-spacing-md) var(--olx-spacing-xl)",
          borderBottom: "1px solid var(--olx-border)",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Link
            to="/"
            style={{
              fontSize: 36,
              fontWeight: 800,
              color: "var(--olx-primary)",
            }}
          >
            ← Olx
          </Link>
          <button
            onClick={() => setLanguage(language === "en" ? "ar" : "en")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            {language === "en" ? "العربية" : "English"}
          </button>
        </div>
      </header>

      <div className={styles.container}>
        <h1 className={styles.pageTitle}>{t.postYourAd}</h1>

        {!selectedSubcategory ? (
          <div className={styles.categorySection}>
            <h2 className={styles.categoryHeader}>{t.chooseCategory}</h2>

            <div className={styles.categoryGrid}>
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`${styles.categoryButton} ${
                    selectedCategory?.id === category.id ? styles.active : ""
                  }`}
                  onClick={() => handleCategorySelect(category)}
                >
                  <div className={styles.categoryButtonContent}>
                    <span className={styles.categoryLabel}>
                      {language === "ar" ? category.nameAr : category.name}
                    </span>
                  </div>
                  <span className={styles.categoryArrow}>›</span>
                </button>
              ))}
            </div>

            {selectedCategory?.subcategories && (
              <div className={styles.subcategoryList}>
                {selectedCategory.subcategories.map((sub) => (
                  <div
                    key={sub.id}
                    className={styles.subcategoryItem}
                    onClick={() => handleSubcategorySelect(sub)}
                  >
                    {language === "ar" ? sub.nameAr : sub.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className={styles.formSection}>
            <div className={styles.selectedCategory}>
              <div className={styles.selectedCategoryInfo}>
                <span className={styles.selectedCategoryLabel}>
                  {t.category}
                </span>
                <span className={styles.selectedCategoryName}>
                  {language === "ar"
                    ? selectedCategory?.nameAr
                    : selectedCategory?.name}{" "}
                  ›{" "}
                  {language === "ar"
                    ? selectedSubcategory.nameAr
                    : selectedSubcategory.name}
                </span>
              </div>
              <button className={styles.changeButton} onClick={handleReset}>
                {t.change}
              </button>
            </div>

            {/* Image Upload */}
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>{t.uploadImages}</label>
              <div className={styles.imageUpload}>
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className={styles.imageUploadBox}>
                    <span className={styles.uploadIcon}>+</span>
                  </div>
                ))}
              </div>
              <p className={styles.uploadNote}>{t.imageNote}</p>
            </div>

            {/* Video URL */}
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>{t.addVideo}</label>
              <div className={styles.videoInput}>
                <div className={styles.videoIcon}>▶</div>
                <input
                  type="text"
                  className={styles.videoInputField}
                  placeholder={t.videoPlaceholder}
                />
              </div>
            </div>

            {currentFields.map(renderField)}

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>
                {t.adTitle}
                <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                className={styles.formInput}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t.titlePlaceholder}
                maxLength={70}
              />
              <p className={styles.charCount}>{title.length}/70</p>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>
                {t.description}
                <span className={styles.required}>*</span>
              </label>
              <textarea
                className={styles.formTextarea}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t.descriptionPlaceholder}
                maxLength={4096}
              />
              <p className={styles.charCount}>{description.length}/4096</p>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>
                {t.price}
                <span className={styles.required}>*</span>
              </label>
              <input
                type="number"
                className={styles.formInput}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder={t.pricePlaceholder}
              />
            </div>

            <button className={styles.submitButton} type="button">
              {t.postAd}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const translations = {
  en: {
    postYourAd: "Post your ad",
    chooseCategory: "Choose a category",
    category: "Category",
    change: "Change",
    uploadImages: "Upload Images",
    imageNote: "For the cover picture we recommend using the landscape mode.",
    addVideo: "Add a video",
    videoPlaceholder: "Enter Youtube video URL",
    adTitle: "Ad Title",
    titlePlaceholder: "Enter a title for your ad",
    description: "Description",
    descriptionPlaceholder: "Describe what makes your ad unique...",
    price: "Price (USD)",
    pricePlaceholder: "Enter price",
    postAd: "Post Ad",
  },
  ar: {
    postYourAd: "نشر إعلانك",
    chooseCategory: "اختر فئة",
    category: "الفئة",
    change: "تغيير",
    uploadImages: "تحميل الصور",
    imageNote: "للصورة الرئيسية ننصح باستخدام الوضع الأفقي.",
    addVideo: "إضافة فيديو",
    videoPlaceholder: "أدخل رابط يوتيوب",
    adTitle: "عنوان الإعلان",
    titlePlaceholder: "أدخل عنوان إعلانك",
    description: "الوصف",
    descriptionPlaceholder: "صف ما يجعل إعلانك مميزاً...",
    price: "السعر (دولار)",
    pricePlaceholder: "أدخل السعر",
    postAd: "نشر الإعلان",
    needHelp: "تحتاج مساعدة للبدء؟",
    helpDescription:
      "راجع هذه الموارد لتعلم كيفية إنشاء إعلان رائع وزيادة فرص البيع.",
    tipsLink: "نصائح لتحسين إعلاناتك وفرص البيع",
    postingLink: "كل ما تحتاج معرفته عن نشر الإعلانات",
    comeBack: "يمكنك دائماً العودة لتعديل إعلانك",
  },
};

export default PostAd;
