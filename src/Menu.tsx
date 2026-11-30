interface MenuProps {
  activePage?: string;
  compact?: boolean;
}

export default function Menu({activePage = "Asosiy", compact = false}: MenuProps) {
  const pages = ["Asosiy", "Blog", "Kurslar", "Kutubxona", "Bog'lanish"];

  return <div className={`flex flex-row justify-between items-center w-full bg-[#1A1D1F] border border-[#272B30] ${compact ? "h-10 rounded-lg px-2.5" : "h-19 rounded-2xl pl-5.5 pr-4.5"}`}>
    <div className={`flex flex-row items-center w-auto lg:w-84 ${compact ? "gap-2" : "gap-2 sm:gap-5"}`}>
      <img className={compact ? "w-13 h-5" : "w-20 h-8 sm:w-26 sm:h-10"} src="/Group 2.svg" alt="logo"/>
      <div className={`w-px bg-[#3D4549] ${compact ? "h-4" : "h-6"}`}></div>
      <button className={`hidden sm:flex flex-row items-center text-white font-medium ${compact ? "gap-1 text-[9px]" : "gap-2 text-[15px]"}`}>
        O'zbekcha
        <img className={`${compact ? "w-3 h-3" : "w-6 h-6"} rotate-z-90`} src="/chevron-forward-outline 1.svg" alt="icon"/>
      </button>
    </div>

    <div className={`hidden sm:flex flex-row font-medium ${compact ? "gap-3 pt-1 text-[8px]" : "gap-2 lg:gap-10 pt-2.5 text-[10px] lg:text-[14px]"}`}>
      {pages.map(page => <div key={page} className="flex flex-col gap-2">
        <p className={activePage === page ? "text-[#F7F9FA]" : "text-[#F7F9FA]/70 hover:text-[#F7F9FA]"}>{page}</p>
        {activePage === page && <div className="w-full h-0.5 bg-[#1C92E0] rounded-xs"></div>}
      </div>)}
    </div>

    <div className={`flex flex-row items-center justify-end w-auto lg:w-84 ${compact ? "gap-2" : "gap-3 lg:gap-5"}`}>
      <div className={`flex flex-row ${compact ? "gap-2" : "gap-2 sm:gap-4 lg:gap-6"}`}>
        <button><img className={compact ? "w-3.5 h-3.5" : "w-6 h-6"} src="/search-outline 2.svg" alt="icon"/></button>
        <button><img className={compact ? "w-3.5 h-3.5" : "w-6 h-6"} src="/Component 1.svg" alt="icon"/></button>
        <button><img className={compact ? "w-3.5 h-3.5" : "w-6 h-6"} src="/notifications-outline 1.svg" alt="icon"/></button>
      </div>
      <div className={`hidden sm:block w-px bg-[#3D4549] ${compact ? "h-4" : "h-6"}`}></div>
      <div className="hidden sm:flex flex-row items-center gap-1.5">
        <p className={compact ? "text-[#F7F9FA] text-[8px]" : "hidden lg:block text-[#F7F9FA] text-[16px]"}>Jasurbek Pulatov</p>
        <img className={`rounded-2xl border border-[#F7F9FA]/30 ${compact ? "w-4 h-4" : "w-8 h-8"}`} src="/Ellipse 3.png" alt="image"/>
      </div>
    </div>
  </div>;
}
