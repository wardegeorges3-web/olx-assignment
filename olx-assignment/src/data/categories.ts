export interface Category {
  id: string;
  name: string;
  nameAr: string;
  slug: string;
  subcategories?: SubCategory[];
}

export interface SubCategory {
  id: string;
  name: string;
  nameAr: string;
  slug: string;
}

export const categories: Category[] = [
  {
    id: "1",
    name: "Vehicles",
    nameAr: "مركبات",
    slug: "vehicles",
    subcategories: [
      {
        id: "1-1",
        name: "Cars for Sale",
        nameAr: "سيارات للبيع",
        slug: "cars-for-sale",
      },
      {
        id: "1-2",
        name: "Cars for Rent",
        nameAr: "سيارات للإيجار",
        slug: "cars-for-rent",
      },
      {
        id: "1-3",
        name: "Motorcycles & ATVs",
        nameAr: "دراجات نارية",
        slug: "motorcycles",
      },
      {
        id: "1-4",
        name: "Trucks & Heavy Vehicles",
        nameAr: "شاحنات",
        slug: "trucks",
      },
      { id: "1-5", name: "Boats & Watercraft", nameAr: "قوارب", slug: "boats" },
    ],
  },
  {
    id: "2",
    name: "Properties",
    nameAr: "عقارات",
    slug: "properties",
    subcategories: [
      {
        id: "2-1",
        name: "Apartments & Villas For Sale",
        nameAr: "شقق وفلل للبيع",
        slug: "apartments-sale",
      },
      {
        id: "2-2",
        name: "Apartments & Villas For Rent",
        nameAr: "شقق وفلل للإيجار",
        slug: "apartments-rent",
      },
      {
        id: "2-3",
        name: "Commercials For Sale",
        nameAr: "تجاري للبيع",
        slug: "commercial-sale",
      },
      {
        id: "2-4",
        name: "Commercials For Rent",
        nameAr: "تجاري للإيجار",
        slug: "commercial-rent",
      },
      {
        id: "2-5",
        name: "Lands for Sale",
        nameAr: "أراضي للبيع",
        slug: "lands-sale",
      },
      {
        id: "2-6",
        name: "Lands for Rent",
        nameAr: "أراضي للإيجار",
        slug: "lands-rent",
      },
      {
        id: "2-7",
        name: "Chalets & Cabins For Sale",
        nameAr: "شاليهات للبيع",
        slug: "chalets-sale",
      },
      {
        id: "2-8",
        name: "Chalets & Cabins For Rent",
        nameAr: "شاليهات للإيجار",
        slug: "chalets-rent",
      },
      {
        id: "2-9",
        name: "Buildings & Multiple Units",
        nameAr: "مباني",
        slug: "buildings",
      },
      {
        id: "2-10",
        name: "Rooms for Rent",
        nameAr: "غرف للإيجار",
        slug: "rooms-rent",
      },
      {
        id: "2-11",
        name: "Vacation Rentals & Weekend Getaways",
        nameAr: "إيجارات للعطل",
        slug: "vacation-rentals",
      },
    ],
  },
  {
    id: "3",
    name: "Mobiles & Accessories",
    nameAr: "هواتف واكسسوارات",
    slug: "mobiles",
    subcategories: [
      {
        id: "3-1",
        name: "Mobile Phones",
        nameAr: "هواتف محمولة",
        slug: "mobile-phones",
      },
      { id: "3-2", name: "Tablets", nameAr: "أجهزة لوحية", slug: "tablets" },
      {
        id: "3-3",
        name: "Mobile Accessories",
        nameAr: "اكسسوارات",
        slug: "mobile-accessories",
      },
    ],
  },
  {
    id: "4",
    name: "Electronics & Appliances",
    nameAr: "إلكترونيات وأجهزة",
    slug: "electronics",
    subcategories: [
      {
        id: "4-1",
        name: "Laptops & Computers",
        nameAr: "لابتوب وكمبيوتر",
        slug: "laptops",
      },
      {
        id: "4-2",
        name: "TVs & Audio",
        nameAr: "تلفزيونات وصوت",
        slug: "tvs-audio",
      },
      {
        id: "4-3",
        name: "Cameras & Photography",
        nameAr: "كاميرات",
        slug: "cameras",
      },
      { id: "4-4", name: "Gaming", nameAr: "ألعاب", slug: "gaming" },
    ],
  },
  {
    id: "5",
    name: "Furniture & Decor",
    nameAr: "أثاث وديكور",
    slug: "furniture",
  },
  {
    id: "6",
    name: "Businesses & Industrial",
    nameAr: "أعمال وصناعة",
    slug: "businesses",
  },
  {
    id: "7",
    name: "Pets",
    nameAr: "حيوانات أليفة",
    slug: "pets",
  },
  {
    id: "8",
    name: "Kids & Babies",
    nameAr: "أطفال ورضع",
    slug: "kids",
  },
  {
    id: "9",
    name: "Sports & Equipment",
    nameAr: "رياضة ومعدات",
    slug: "sports",
  },
  {
    id: "10",
    name: "Hobbies",
    nameAr: "هوايات",
    slug: "hobbies",
  },
  {
    id: "11",
    name: "Jobs",
    nameAr: "وظائف",
    slug: "jobs",
  },
  {
    id: "12",
    name: "Fashion & Beauty",
    nameAr: "أزياء وجمال",
    slug: "fashion",
  },
  {
    id: "13",
    name: "Services",
    nameAr: "خدمات",
    slug: "services",
  },
];

export const homeCategories = categories.slice(0, 14);
