interface TitleProps {
  page: string;
  title?: string;
  compact?: boolean;
}

export default function Title({page, title = "", compact = false}: TitleProps) {
  return <div className={`flex flex-row items-center font-medium ${compact ? "gap-1 h-6 pl-3 text-[8px]" : "gap-2 h-11 pl-8 text-[14px]"}`}>
    <img className={compact ? "w-3 h-3" : "w-5 h-5"} src="/home 1.svg" alt="icon"/>
    <p className="text-[#6D7274]">Asosiy</p>
    <img className={compact ? "w-1.5 h-1.5" : "w-2 h-2"} src="/Frame 1.svg" alt="icon"/>
    <p className="text-[#6D7274]">{page}</p>
    {title && <>
      <img className={compact ? "w-1.5 h-1.5" : "w-2 h-2"} src="/Frame 1.svg" alt="icon"/>
      <p className="text-[#F7F9FA]">{title}</p>
    </>}
  </div>;
}
