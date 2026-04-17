function Frame() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full">
      <div className="content-stretch flex h-[38px] items-center justify-center px-[22px] relative rounded-[3px] shrink-0 w-[140px]" data-name="btn">
        <div aria-hidden="true" className="absolute border border-[#365aa4] border-solid inset-0 pointer-events-none rounded-[3px]" />
        <p className="font-['PingFang_HK:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">取消</p>
      </div>
      <div className="bg-[#365aa4] content-stretch flex h-[38px] items-center justify-center px-[22px] relative rounded-[3px] shrink-0 w-[140px]" data-name="btn">
        <p className="font-['PingFang_HK:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">確定</p>
      </div>
    </div>
  );
}

export default function btn() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center py-[12px] relative shadow-[0px_0px_4px_0px_rgba(0,0,0,0.12)] size-full" data-name="底部btn">
      <Frame />
    </div>
  );
}