import {useState} from "react";
import type {LibraryBook} from "./LibraryPage.tsx";

interface Props {
  book: LibraryBook;
}

function formatPrice(price: number) {
  return price === 0 ? "Bepul" : `${price.toLocaleString("uz-UZ")} uzs`;
}

export default function BookItem({book}: Props) {
  const [inCart, setInCart] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <article className="flex min-h-[96px] items-center gap-2 rounded-lg border border-[#22282B] bg-[#1A1D1F] p-2 transition-colors hover:border-[#1C92E0]">
      <div className="relative h-[78px] w-[56px] shrink-0 overflow-hidden rounded-sm border border-white/10 bg-[#13181C]">
        <img className="h-full w-full object-cover" src={book.image} alt={`${book.title} kitob muqovasi`}/>
        <span className="absolute left-1 top-1 rounded bg-[#13181C]/90 px-1 text-[8px] text-white">
          {book.rating === null ? "—" : `★ ${book.rating}`}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-1.5 self-stretch">
        <div>
          <h2 className="truncate text-[10px] font-semibold text-[#F7F9FA]">{book.title}</h2>
          {book.newPrice !== null && <p className="text-[7px] text-[#9DA1A3] line-through">{formatPrice(book.price)}</p>}
          <p className="text-[9px] font-semibold text-[#82CC27]">{formatPrice(book.newPrice ?? book.price)}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[7px] text-[#9DA1A3]">
          <span className="inline-flex items-center gap-1"><img className="h-2.5 w-2.5" src="/beginner.svg" alt=""/>{book.level}</span>
          <span className="hidden h-3 w-px bg-[#3D4549] sm:block"/>
          <span className="inline-flex items-center gap-1"><img className="h-2.5 w-2.5" src="/category.svg" alt=""/>{book.category}</span>
          <span className="hidden h-3 w-px bg-[#3D4549] sm:block"/>
          <span className="inline-flex items-center gap-1"><img className="h-2.5 w-2.5" src="/author.svg" alt=""/>{book.author}</span>
        </div>

        <button
          className={`flex h-5 w-fit items-center justify-center gap-1 rounded px-2 text-[8px] font-medium text-white transition-colors ${inCart ? "bg-[#2C3134]" : "bg-[#1C92E0] hover:bg-[#1683ca]"}`}
          onClick={() => setInCart(!inCart)}
        >
          <img className="h-2.5 w-2.5" src="/cart.svg" alt=""/>
          {inCart ? "Savatchada" : "Savatchaga"}
        </button>
      </div>

      <button
        className="shrink-0 p-0.5"
        aria-label={isFavorite ? "Saqlanganlardan olib tashlash" : "Saqlanganlarga qo'shish"}
        onClick={() => setIsFavorite(!isFavorite)}
      >
        <img className="h-3 w-3" src={isFavorite ? "/heart.svg" : "/heart-outline.svg"} alt=""/>
      </button>
    </article>
  );
}
