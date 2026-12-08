export type PostCategory = 'Coding & Pedagogy' | 'Travel Dispatches';

export interface BlogPost {
  id: string;
  title: string;
  subtitle: string;
  category: PostCategory;
  date: string;
  readTime: string;
  location: string;
  coordinates: string;
  coverImage: string;
  coverAlt: string;
  featured?: boolean;
  isUserCreated?: boolean;
  paragraphs: string[];
  codeSnippet?: {
    title: string;
    language: string;
    code: string;
  };
  cameraNote?: string;
}

export interface ReaderComment {
  id: string;
  postId: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface LessonModule {
  id: string;
  number: string;
  title: string;
  locationContext: string;
  summary: string;
  prompt: string;
  starterCode: string;
  solutionCode: string;
}

export interface TravelDestination {
  id: string;
  city: string;
  country: string;
  region: string;
  coordinates: string;
  mapX: number;
  mapY: number;
  stayDuration: string;
  cohortTaught: string;
  favoriteCafe: string;
  wifiNote: string;
  story: string;
  photo: string;
  photoAlt: string;
  exif: string;
}

export interface StudentNote {
  id: string;
  name: string;
  role: string;
  cohort: string;
  quote: string;
}
