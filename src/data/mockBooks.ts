export interface Book {
  id: string;
  title: string;
  author: string;
  status: "Reading" | "Completed" | "To Read";
  language: "AR" | "FR" | "AMZ" | "EN";
  progress: number; // 0.0 to 1.0
  totalPages: number;
  currentPage: number;
  coverColor: string;
  coverImage?: string;
  genre: string;
  rating: number;
  sessions: { date: string; pages: number; time: string }[];
}

export const MOCK_BOOKS: Book[] = [
  {
    id: "1",
    title: "مقدمة ابن خلدون",
    author: "Ibn Khaldun",
    status: "Reading",
    language: "AR",
    progress: 0.65,
    totalPages: 520,
    currentPage: 338,
    coverColor: "#1C5D99",
    coverImage: "https://covers.openlibrary.org/b/id/8226191-L.jpg",
    genre: "Philosophy & History",
    rating: 5,
    sessions: [
      { date: "Aujourd'hui", pages: 18, time: "25 min" },
      { date: "Hier", pages: 30, time: "45 min" },
      { date: "15 Juin", pages: 12, time: "15 min" },
    ],
  },
  {
    id: "2",
    title: "Le Petit Prince",
    author: "Antoine de Saint-Exupéry",
    status: "Completed",
    language: "FR",
    progress: 1.0,
    totalPages: 96,
    currentPage: 96,
    coverColor: "#C65D3B",
    coverImage: "https://covers.openlibrary.org/b/id/8467261-L.jpg",
    genre: "Classic Literature",
    rating: 4,
    sessions: [
      { date: "12 Juin", pages: 20, time: "22 min" },
      { date: "10 Juin", pages: 45, time: "50 min" },
      { date: "09 Juin", pages: 31, time: "35 min" },
    ],
  },
  {
    id: "3",
    title: "Tirra n Yidir",
    author: "Amazigh Writer",
    status: "To Read",
    language: "AMZ",
    progress: 0.0,
    totalPages: 180,
    currentPage: 0,
    coverColor: "#4CAF90",
    coverImage: "https://covers.openlibrary.org/b/id/8262046-L.jpg",
    
    genre: "Poetry & Culture",
    rating: 0,
    sessions: [],
  },
  {
    id: "4",
    title: "L'Étranger",
    author: "Albert Camus",
    status: "Reading",
    language: "FR",
    progress: 0.42,
    totalPages: 150,
    currentPage: 63,
    coverColor: "#2B2D42",
    coverImage: "https://covers.openlibrary.org/b/id/8234176-L.jpg",
    genre: "Existentialism",
    rating: 4,
    sessions: [
      { date: "Hier", pages: 15, time: "20 min" },
      { date: "14 Juin", pages: 25, time: "30 min" },
    ],
    },
    {
      id: "5",
      title: "The Alchemist",
      author: "Paulo Coelho",
      status: "Completed",
      language: "EN",
      progress: 1.0,
      totalPages: 208,
      currentPage: 208,
      coverColor: "#C0C0C0",
      coverImage: "https://covers.openlibrary.org/b/id/8775426-L.jpg",
      genre: "Adventure",
      rating: 5,
      sessions: []
    },
    {
      id: "6",
      title: "مقامات الشيفرة",
      author: "أحمد بن علي",
      status: "Reading",
      language: "AR",
      progress: 0.33,
      totalPages: 250,
      currentPage: 83,
      coverColor: "#1C5D99",
      coverImage: "https://covers.openlibrary.org/b/id/7776053-L.jpg",
      genre: "Technology",
      rating: 4,
      sessions: []
    },
    {
      id: "7",
      title: "Les Misérables",
      author: "Victor Hugo",
      status: "Completed",
      language: "FR",
      progress: 1.0,
      totalPages: 1463,
      currentPage: 1463,
      coverColor: "#C65D3B",
      coverImage: "https://covers.openlibrary.org/b/id/8231998-L.jpg",
      genre: "Historical",
      rating: 5,
      sessions: []
    },
    {
      id: "8",
      title: "Pride and Prejudice",
      author: "Jane Austen",
      status: "Reading",
      language: "EN",
      progress: 0.7,
      totalPages: 432,
      currentPage: 302,
      coverColor: "#4CAF90",
      coverImage: "https://covers.openlibrary.org/b/id/8226196-L.jpg",
      genre: "Romance",
      rating: 4,
      sessions: []
    },
    
];
