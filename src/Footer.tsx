interface FooterProps {
  compact?: boolean;
}

export default function Footer({compact = false}: FooterProps) {
  if (compact) {
    return <footer className="w-full bg-[#1A1D1F]">
      <div className="flex flex-col items-center gap-2 border-b border-[#F7F9FA]/10 py-2">
        <img className="h-5 w-14" src="/Group 3.svg" alt="logo"/>
        <div className="flex flex-row gap-3 text-[7px] text-[#F7F9FA]">
          <p>Biz haqimizda</p>
          <p>Cookie fayllari siyosati</p>
          <p>Foydalanish qoidalari</p>
          <p>Cookie fayllari siyosati</p>
        </div>
        <div className="flex flex-row items-center gap-1.5">
          <img className="h-3 w-3" src="/instagram.svg" alt="Instagram"/>
          <img className="h-3 w-3" src="/telegram.svg" alt="Telegram"/>
          <img className="h-3 w-3" src="/youtube.svg" alt="YouTube"/>
          <img className="h-3 w-3" src="/twitter.svg" alt="Twitter"/>
          <img className="h-3 w-3" src="/facebook.svg" alt="Facebook"/>
        </div>
      </div>
      <div className="flex h-6 flex-row items-center justify-between px-3 text-[7px] text-[#F7F9FA]">
        <p>© UzChess. All rights reserved.</p>
        <img className="h-3 w-5" src="/Group 1.svg" alt=""/>
        <p>Foydalanish qoidalari</p>
      </div>
    </footer>;
  }

  return <div className="w-full bg-[#1A1D1F]">
    <div className="flex flex-col items-center gap-4 pt-7 pb-6">
      <img className="w-29 h-10" src="/Group 3.svg" alt="logo"/>
      <div className="flex flex-row gap-6 text-[#F7F9FA] text-[14px]">
        <p>Biz haqimizda</p>
        <p>Cookie fayllari siyosati</p>
        <p>Foydalanish qoidalari</p>
        <p>Cookie fayllari siyosati</p>
      </div>
      <div className="flex flex-row items-center gap-3">
        <div className="flex items-center justify-center w-5 h-5">
          <img className="w-4 h-4" src="/instagram.svg" alt="icon"/>
        </div>
        <div className="flex items-center justify-center w-5 h-5">
          <img className="w-4.5 h-4" src="/telegram.svg" alt="icon"/>
        </div>
        <div className="flex items-center justify-center w-5 h-5">
          <img className="w-4.5 h-4" src="/youtube.svg" alt="icon"/>
        </div>
        <div className="flex items-center justify-center w-5 h-5">
          <img className="w-4 h-3.5" src="/twitter.svg" alt="icon"/>
        </div>
        <div className="flex items-center justify-center w-5 h-5">
          <img className="w-4 h-4" src="/facebook.svg" alt="icon"/>
        </div>
      </div>
    </div>
    <div className="flex flex-row justify-between items-center h-12.5 px-8 border-t border-[#F7F9FA]/10 text-[#F7F9FA] text-[16px]">
      <p>© UzChess. All rights reserved.</p>
      <img className="w-8 h-4.5" src="/Group 1.svg" alt="icon"/>
      <p>Foydalanish qoidalari</p>
    </div>
  </div>;
}
