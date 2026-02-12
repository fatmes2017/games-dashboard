// User Types
export interface User {
  id: number;
  firstName: string;
  lastName: string;
  maidenName?: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  username: string;
  password: string;
  birthDate: string;
  image: string;
  address: {
    address: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  company?: {
    name: string;
    title: string;
    department: string;
  };
}

// Product Types
export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage?: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

// Game Types
export interface Game {
  id: number;
  slug: string;
  name: string;
  released: string;
  background_image: string;
  background_image_additional?: string; // اضافه شد
  rating: number;
  ratings_count: number;
  metacritic: number;
  playtime: number;
  platforms: {
    platform: {
      id: number;
      name: string;
      slug: string;
    };
    released_at?: string;
    requirements?: {
      minimum?: string;
      recommended?: string;
    };
  }[];
  genres: {
    id: number;
    name: string;
    slug: string;
  }[];
  stores?: {
    store: {
      id: number;
      name: string;
      slug: string;
      domain: string;
    };
  }[];
  tags?: {
    id: number;
    name: string;
    slug: string;
  }[];
  esrb_rating?: {
    id: number;
    name: string;
    slug: string;
  };
  short_screenshots: {
    id: number;
    image: string;
  }[];
}

export interface GameDetails extends Game {
  description: string;
  description_raw: string;
  website: string;
  developers: {
    id: number;
    name: string;
    slug: string;
    games_count?: number;
    image_background?: string;
  }[];
  publishers: {
    id: number;
    name: string;
    slug: string;
    games_count?: number;
    image_background?: string;
  }[];
  parent_platforms?: {
    platform: {
      id: number;
      name: string;
      slug: string;
    };
  }[];
  metacritic_url?: string;
  achievements_count?: number;
  reddit_url?: string;
  reddit_name?: string;
  reddit_description?: string;
  reddit_logo?: string;
  reddit_count?: number;
  twitch_count?: number;
  youtube_count?: number;
  suggestions_count?: number;
  alternative_names?: string[];
  metacritic_platforms?: {
    platform: string;
    metascore: number;
    url: string;
  }[];
  ratings?: {
    id: number;
    title: string;
    count: number;
    percent: number;
  }[];
  added?: number;
  added_by_status?: {
    yet?: number;
    owned?: number;
    beaten?: number;
    toplay?: number;
    dropped?: number;
    playing?: number;
  };
}

export interface Platform {
  id: number;
  name: string;
  slug: string;
  games_count: number;
  image_background: string;
}

export interface Genre {
  id: number;
  name: string;
  slug: string;
  games_count: number;
  image_background: string;
}

export interface Screenshot {
  id: number;
  image: string;
  width: number;
  height: number;
}

// Auth Types
export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  token: string;
}

// Select Component Types
export interface SelectOption {
  value: string;
  label: string;
  group?: string;
}

export interface GroupOption {
  label: string;
  options: SelectOption[];
}

// Filter Types
export interface GameFilters {
  search: string;
  platforms: string[];
  genres: string[];
  metacritic: [number, number];
  ordering: string;
  page_size?: number;
}