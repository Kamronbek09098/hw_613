import {useEffect, useMemo, useState} from "react";
import {create} from "axios";
import BookItem from "./BookItem.tsx";
import {demoBooks} from "./DemoBooks.tsx";
import Footer from "./Footer.tsx";
import Menu from "./Menu.tsx";
import Title from "./Title.tsx";

const API_BASE_URL = "http://10.10.1.221:8888";
const axiosClient = create({baseURL: API_BASE_URL, timeout: 5000});

export interface LibraryBook {
  id: number;
  title: string;
  author: string;
  language: string;
  level: string;
  category: string;
  image: string;
  price: number;
  newPrice: number | null;
  rating: number | null;
}

interface BookResponse {
  id: number;
  title: string;
  author: {fullName: string};
  language: {title: string};
  difficulty: {title: string};
  category: {title: string};
  image: string;
  price: number | string;
  newPrice: number | string | null;
  rating: number | null;
}

interface PagedResult<T> {
  totalPages: number;
  currentPage: number;
  nextPage: number | null;
  data: T[];
}

function toLibraryBook(book: BookResponse): LibraryBook {
  return {
    id: book.id,
    title: book.title,
    author: book.author.fullName,
    language: book.language.title,
    level: book.difficulty.title,
    category: book.category.title,
    image: new URL(book.image, API_BASE_URL).toString(),
    price: Number(book.price),
    newPrice: book.newPrice === null ? null : Number(book.newPrice),
    rating: book.rating,
  };
}

export default function LibraryPage() {
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("Barchasi");
  const [level, setLevel] = useState("Barchasi");
  const [category, setCategory] = useState("Barchasi");
  const [minimumRating, setMinimumRating] = useState(0);
  const [books, setBooks] = useState<LibraryBook[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function getBooks() {
      setLoading(true);
      try {
        const params = new URLSearchParams({page: String(page), size: "5"});
        if (search.trim()) params.set("search", search.trim());
        const response = await axiosClient.get<PagedResult<BookResponse>>("/public/books", {params, signal: controller.signal});
        const items = response.data.data.map(toLibraryBook);
        if (page === 1 && items.length === 0 && !search.trim()) {
          console.warn("Books API returned no items; showing the local book list.");
          setBooks(demoBooks);
          setHasMore(false);
          return;
        }
        setBooks(previousBooks => page === 1 ? items : [...previousBooks, ...items]);
        setHasMore(response.data.nextPage !== null && response.data.currentPage < response.data.totalPages);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          console.error("Could not load books from the backend:", requestError);
          if (page === 1) {
            setBooks(demoBooks);
            setHasMore(false);
          }
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void getBooks();
    return () => controller.abort();
  }, [page, search]);

  const filteredBooks = useMemo(() => books.filter(book => {
    const matchesSearch = `${book.title} ${book.author}`.toLocaleLowerCase().includes(search.toLocaleLowerCase());
    const matchesLanguage = language === "Barchasi" || book.language === language;
    const matchesLevel = level === "Barchasi" || book.level === level;
    const matchesCategory = category === "Barchasi" || book.category === category;
    return matchesSearch && matchesLanguage && matchesLevel && matchesCategory && (book.rating ?? 0) >= minimumRating;
  }), [books, category, language, level, minimumRating, search]);
  const languages = [...new Set(books.map(book => book.language))];
  const levels = [...new Set(books.map(book => book.level))];
  const categories = [...new Set(books.map(book => book.category))];

  const selectClass = "h-6 w-full rounded-md border border-[#2C3134] bg-[#1A1D1F] px-2 text-[9px] text-[#F7F9FA] outline-none focus:border-[#1C92E0]";

  return <div className="flex min-h-screen flex-col bg-[#111315]">
    <main className="flex-1 px-3 pt-3 sm:px-6 sm:pt-3 lg:px-8">
      <Menu activePage="Kutubxona" compact/>
      <Title page="Kutubxona" compact/>

      <div className="grid grid-cols-1 gap-3 pb-2 pt-2 sm:grid-cols-[minmax(145px,0.95fr)_minmax(0,1.9fr)_minmax(145px,0.95fr)] xl:grid-cols-[minmax(200px,0.95fr)_minmax(0,1.9fr)_minmax(200px,0.95fr)]">
        <div className="flex flex-col gap-2">
          <div className="flex h-11 items-center gap-2 rounded-lg border border-[#1F272A] bg-[#1A1D1F] px-3">
            <img className="h-5 w-5 brightness-0 [filter:invert(43%)_sepia(94%)_saturate(1700%)_hue-rotate(174deg)_brightness(96%)_contrast(101%)]" src="/pages.svg" alt=""/>
            <h1 className="text-[16px] font-semibold text-[#F7F9FA]">Kutubxona</h1>
          </div>
          <aside className="rounded-lg border border-[#1F272A] bg-[#1A1D1F] p-2">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-[12px] font-medium text-[#F7F9FA]">Filter</h2>
            <button
              className="text-[9px] text-[#1C92E0] hover:text-[#58b8f5]"
              onClick={() => {
                setLanguage("Barchasi");
                setLevel("Barchasi");
                setCategory("Barchasi");
                setMinimumRating(0);
                setSearch("");
                setPage(1);
              }}
            >
              Tozalash
            </button>
          </div>

          <label className="mb-2 block text-[8px] text-[#9DA1A3]">
            TILNI TANLANG
            <select className={`${selectClass} mt-1`} value={language} onChange={event => setLanguage(event.target.value)}>
              <option>Barchasi</option>
              {languages.map(value => <option key={value}>{value}</option>)}
            </select>
          </label>

          <label className="mb-2 block text-[8px] text-[#9DA1A3]">
            DARAJANI TANLANG
            <select className={`${selectClass} mt-1`} value={level} onChange={event => setLevel(event.target.value)}>
              <option>Barchasi</option>
              {levels.map(value => <option key={value}>{value}</option>)}
            </select>
          </label>

          <label className="mb-2 block text-[8px] text-[#9DA1A3]">
            KATEGORIYA
            <select className={`${selectClass} mt-1`} value={category} onChange={event => setCategory(event.target.value)}>
              <option>Barchasi</option>
              {categories.map(value => <option key={value}>{value}</option>)}
            </select>
          </label>

          <fieldset>
            <legend className="mb-1 text-[8px] text-[#9DA1A3]">REYTING</legend>
            <div className="flex items-center justify-between rounded-md border border-[#2C3134] bg-[#13181C] px-2 py-0.5">
              {[1, 2, 3, 4, 5].map(rating => <button
                key={rating}
                className={`text-[14px] leading-none ${minimumRating >= rating ? "text-[#FFD34E]" : "text-[#343A3D]"}`}
                aria-label={`${rating} yulduz va undan yuqori`}
                onClick={() => setMinimumRating(minimumRating === rating ? 0 : rating)}
              >
                ★
              </button>)}
            </div>
          </fieldset>
          </aside>
        </div>

        <section className="min-w-0">
          <label className="mb-2 flex h-6 items-center gap-1.5 rounded-lg border border-[#1F272A] bg-[#1A1D1F] px-2">
            <img className="h-3 w-3 opacity-60" src="/search-outline 2.svg" alt=""/>
            <input
              className="w-full bg-transparent text-[9px] text-[#F7F9FA] outline-none placeholder:text-[#7E8588]"
              placeholder="Izlash"
              type="search"
              value={search}
              onChange={event => {
                setSearch(event.target.value);
                setPage(1);
                setBooks([]);
              }}
            />
          </label>
          <div className="flex flex-col gap-2">
            {filteredBooks.map(book => <BookItem key={book.id} book={book}/>)}
            {loading && <p className="rounded-lg bg-[#1A1D1F] p-4 text-center text-sm text-[#9DA1A3]">Kitoblar yuklanmoqda...</p>}
            {!loading && filteredBooks.length === 0 && <p className="rounded-lg bg-[#1A1D1F] p-6 text-center text-sm text-[#9DA1A3]">Kitob topilmadi.</p>}
          </div>
          {hasMore && <div className="mt-3 flex justify-center">
            <button
              className="h-5 rounded-md border border-[#3D4549] bg-[#25292B] px-4 text-[8px] text-[#F7F9FA] hover:border-[#1C92E0]"
              disabled={loading}
              onClick={() => setPage(currentPage => currentPage + 1)}
            >
              {loading ? "Yuklanmoqda..." : "Ko'proq"}
            </button>
          </div>}
        </section>

        <aside className="hidden flex-col gap-2 sm:flex">
          <img className="w-full rounded-lg" src="/Banners.png" alt="Yoshlar portali: imtiyozlar haqida bilib oling"/>
          <div className="flex h-[214px] flex-col items-center justify-between rounded-lg border border-[#1F272A] bg-[radial-gradient(ellipse_at_top,#193b39,#142223_55%,#11191b)] p-3 text-center">
            <div className="flex items-center gap-1.5">
              <img className="h-5 w-5" src="/yoshlar.svg" alt=""/>
              <span className="text-[8px] font-semibold text-[#F7F9FA]">YOSHLAR ISHLARI<br/>AGENTLIGI</span>
            </div>
            <p className="text-[10px] font-semibold text-[#F7F9FA]">Yoshlarga oid yangiliklarni biz bilan kuzating</p>
            <a className="text-[8px] text-[#1C92E0] hover:text-[#58b8f5]" href="https://yoshlar.gov.uz">yoshlar.gov.uz</a>
          </div>
        </aside>
      </div>
    </main>
    <Footer compact/>
  </div>;
}
