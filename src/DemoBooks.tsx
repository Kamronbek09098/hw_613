import type {LibraryBook} from "./LibraryPage.tsx";

export const demoBooks: LibraryBook[] = [
  {id: 1, title: "Bobbi Fisher shaxmatni o'ynashni o'rgatadi", author: "Robert Fisher", language: "Ingliz", level: "Boshlang'ich", category: "Shaxmat", image: "/book4.png", price: 205000, newPrice: 155000, rating: 3.5},
  {id: 2, title: "Shaxmat strategiyasi va taktikalari", author: "Jonathan Dea", language: "Ingliz", level: "Havaskor", category: "Strategiya", image: "/book1.png", price: 180000, newPrice: null, rating: 3.5},
  {id: 3, title: "Mening tizimim", author: "Aron Nimzowitsch", language: "Ingliz", level: "Havaskor", category: "Strategiya", image: "/book5.png", price: 0, newPrice: null, rating: 3.5},
  {id: 4, title: "Zurixdagi shaxmat musobaqasi", author: "David Bronstein", language: "Ingliz", level: "Professional", category: "Tarix", image: "/book6.png", price: 120000, newPrice: null, rating: 3.5},
  {id: 5, title: "Mening esda qolarli o'yinlarim", author: "Bobby Fischer", language: "Ingliz", level: "Boshlang'ich", category: "Tarix", image: "/book7.png", price: 189000, newPrice: null, rating: 3.5},
];
