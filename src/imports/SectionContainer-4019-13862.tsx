function TableHeader() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Table header">
      <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#222] text-[16px] whitespace-nowrap">AI平台</p>
    </div>
  );
}

function TableHeader1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Table header">
      <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#222] text-[16px] whitespace-nowrap">狀態</p>
    </div>
  );
}

function TableHeader2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Table header">
      <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#222] text-[16px] whitespace-nowrap">最後操作人/時間</p>
    </div>
  );
}

function TableHeader3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Table header">
      <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#222] text-[16px] whitespace-nowrap">操作</p>
    </div>
  );
}

function TableHeaderContainer() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Table Header Container">
      <div className="content-stretch flex items-center pb-[10px] pt-[22px] px-[36px] relative shrink-0 w-[854px]" data-name="Table Header Cell">
        <TableHeader />
      </div>
      <div className="content-stretch flex items-center pb-[10px] pt-[22px] px-[24px] relative shrink-0 w-[180px]" data-name="Table Header Cell">
        <TableHeader1 />
      </div>
      <div className="content-stretch flex items-center pb-[10px] pt-[22px] px-[24px] relative shrink-0 w-[340px]" data-name="Table Header Cell">
        <TableHeader2 />
      </div>
      <div className="content-stretch flex items-center pb-[10px] pt-[22px] px-[24px] relative shrink-0 w-[264px]" data-name="Table Header Cell">
        <TableHeader3 />
      </div>
    </div>
  );
}

function ChevronRight() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="chevron-right">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="chevron-right">
          <path d="M9 18L15 12L9 6" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function TextAndSupportingText() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#111] text-[15px] whitespace-nowrap">Gemini</p>
    </div>
  );
}

function TableCell() {
  return (
    <div className="content-stretch flex gap-[12px] h-[68px] items-center pr-[24px] py-[24px] relative shrink-0 w-[854px]" data-name="Table cell">
      <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
      <ChevronRight />
      <TextAndSupportingText />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start leading-[normal] not-italic relative shrink-0 text-[15px] w-[152px]">
      <p className="font-['PingFang_SC:Regular',sans-serif] min-w-full relative shrink-0 text-[#111] w-[min-content]">admin</p>
      <p className="font-['PingFang_SC:Light',sans-serif] relative shrink-0 text-[#777] whitespace-nowrap">YYYY/MM/DD HH:MM:SS</p>
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">編輯</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">刪除</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">添加模型</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">區域資源</p>
      </div>
    </div>
  );
}

function TableCellLinks() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Table Cell Links">
      <Link />
      <Link1 />
      <Link2 />
      <Link3 />
    </div>
  );
}

function Table() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="Table">
      <div aria-hidden="true" className="absolute border-[#e9eaeb] border-solid border-t-2 inset-0 pointer-events-none" />
      <TableCell />
      <div className="content-stretch flex h-[68px] items-center px-[24px] py-[16px] relative shrink-0 w-[180px]" data-name="Table cell">
        <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
        <div className="content-stretch flex gap-[4px] items-center py-[2px] relative rounded-[2px] shrink-0" data-name="Badge">
          <p className="font-['PingFang_SC:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4caf4b] text-[14px] text-center whitespace-nowrap">启用</p>
        </div>
      </div>
      <div className="content-stretch flex gap-[12px] h-[68px] items-center px-[24px] py-[16px] relative shrink-0 w-[340px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
        <Frame />
      </div>
      <div className="flex-[1_0_0] h-[68px] min-h-px min-w-px relative" data-name="Table cell">
        <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[4px] items-center px-[24px] py-[16px] relative size-full">
            <TableCellLinks />
          </div>
        </div>
      </div>
    </div>
  );
}

function ChevronRight1() {
  return (
    <div className="relative size-[24px]" data-name="chevron-right">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="chevron-right">
          <path d="M9 18L15 12L9 6" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function TextAndSupportingText1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#365aa4] text-[15px] whitespace-nowrap">Azure OpenAI</p>
    </div>
  );
}

function TableCell1() {
  return (
    <div className="content-stretch flex gap-[12px] h-[68px] items-center pr-[24px] py-[24px] relative shrink-0 w-[854px]" data-name="Table cell">
      <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex items-center justify-center relative shrink-0 size-[24px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <ChevronRight1 />
        </div>
      </div>
      <TextAndSupportingText1 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start leading-[normal] not-italic relative shrink-0 text-[15px] w-[152px]">
      <p className="font-['PingFang_SC:Regular',sans-serif] min-w-full relative shrink-0 text-[#111] w-[min-content]">admin</p>
      <p className="font-['PingFang_SC:Light',sans-serif] relative shrink-0 text-[#777] whitespace-nowrap">YYYY/MM/DD HH:MM:SS</p>
    </div>
  );
}

function Link4() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">編輯</p>
      </div>
    </div>
  );
}

function Link5() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">刪除</p>
      </div>
    </div>
  );
}

function Link6() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">添加模型</p>
      </div>
    </div>
  );
}

function Link7() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">區域資源</p>
      </div>
    </div>
  );
}

function TableCellLinks1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Table Cell Links">
      <Link4 />
      <Link5 />
      <Link6 />
      <Link7 />
    </div>
  );
}

function Table1() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="Table">
      <TableCell1 />
      <div className="content-stretch flex h-[68px] items-center px-[24px] py-[16px] relative shrink-0 w-[180px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
        <div className="content-stretch flex gap-[4px] items-center py-[2px] relative rounded-[2px] shrink-0" data-name="Badge">
          <p className="font-['PingFang_SC:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4caf4b] text-[14px] text-center whitespace-nowrap">启用</p>
        </div>
      </div>
      <div className="content-stretch flex gap-[12px] h-[68px] items-center px-[24px] py-[16px] relative shrink-0 w-[340px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
        <Frame1 />
      </div>
      <div className="content-stretch flex gap-[4px] h-[68px] items-center px-[24px] py-[16px] relative shrink-0 w-[1510px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
        <TableCellLinks1 />
      </div>
    </div>
  );
}

function TableHeader4() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Table header">
      <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#222] text-[15px] whitespace-nowrap">模型</p>
    </div>
  );
}

function TableHeader5() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Table header">
      <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#222] text-[15px] whitespace-nowrap">描述</p>
    </div>
  );
}

function TableHeader6() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Table header">
      <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#222] text-[15px] whitespace-nowrap">令牌限制</p>
    </div>
  );
}

function TableHeader7() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Table header">
      <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#222] text-[15px] whitespace-nowrap">狀態</p>
    </div>
  );
}

function TableHeader8() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Table header">
      <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#222] text-[15px] whitespace-nowrap">最後操作人/時間</p>
    </div>
  );
}

function TableHeader9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Table header">
      <p className="flex-[1_0_0] font-['PingFang_SC:Semibold',sans-serif] leading-[18px] min-h-px min-w-px not-italic relative text-[#222] text-[15px]">操作</p>
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="title">
      <div className="content-stretch flex items-center pb-[8px] pt-[16px] px-[28px] relative shrink-0 w-[240px]" data-name="Table Header Cell">
        <TableHeader4 />
      </div>
      <div className="content-stretch flex items-center pb-[8px] pt-[16px] px-[24px] relative shrink-0 w-[606px]" data-name="Table Header Cell">
        <TableHeader5 />
      </div>
      <div className="content-stretch flex items-center pb-[8px] pt-[16px] px-[24px] relative shrink-0 w-[180px]" data-name="Table Header Cell">
        <TableHeader6 />
      </div>
      <div className="content-stretch flex items-center pb-[8px] pt-[16px] px-[24px] relative shrink-0 w-[154px]" data-name="Table Header Cell">
        <TableHeader7 />
      </div>
      <div className="content-stretch flex items-center pb-[8px] pt-[16px] px-[24px] relative shrink-0 w-[270px]" data-name="Table Header Cell">
        <TableHeader8 />
      </div>
      <div className="content-stretch flex items-center pb-[8px] pt-[16px] px-[24px] relative shrink-0 w-[180px]" data-name="Table Header Cell">
        <TableHeader9 />
      </div>
    </div>
  );
}

function TextAndSupportingText2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#111] text-[15px] whitespace-nowrap">GPT-4o-mini</p>
    </div>
  );
}

function TableCell2() {
  return (
    <div className="relative self-stretch shrink-0 w-[240px]" data-name="Table cell">
      <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[28px] py-[24px] relative size-full">
          <TextAndSupportingText2 />
        </div>
      </div>
    </div>
  );
}

function TextAndSupportingText3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">適合處理輕量級任務，提供快速響應並在資源優先的環境中進行高校計算</p>
    </div>
  );
}

function TableCell3() {
  return (
    <div className="relative self-stretch shrink-0 w-[606px]" data-name="Table cell">
      <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[24px] relative size-full">
          <TextAndSupportingText3 />
        </div>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="content-stretch flex gap-px items-start relative shrink-0 w-[152px]" data-name="1">
      <p className="relative shrink-0 text-[#111]">輸入：</p>
      <p className="relative shrink-0 text-[#777]">128,000</p>
    </div>
  );
}

function Component1() {
  return (
    <div className="content-stretch flex gap-px items-start relative shrink-0 w-[152px]" data-name="1">
      <p className="relative shrink-0 text-[#111]">輸出：</p>
      <p className="relative shrink-0 text-[#777]">16,384</p>
    </div>
  );
}

function TableCell4() {
  return (
    <div className="relative self-stretch shrink-0 w-[180px]" data-name="Table cell">
      <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col font-['PingFang_SC:Regular',sans-serif] gap-[2px] items-start justify-center leading-[normal] not-italic p-[24px] relative size-full text-[15px] whitespace-nowrap">
          <Component />
          <Component1 />
        </div>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col font-['PingFang_SC:Regular',sans-serif] gap-[2px] items-start leading-[normal] not-italic relative shrink-0 text-[15px] w-[152px]">
      <p className="min-w-full relative shrink-0 text-[#111] w-[min-content]">admin</p>
      <p className="relative shrink-0 text-[#777] whitespace-nowrap">YYYY/MM/DD HH:MM:SS</p>
    </div>
  );
}

function Link8() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">編輯</p>
      </div>
    </div>
  );
}

function Link9() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">刪除</p>
      </div>
    </div>
  );
}

function Link10() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">停用</p>
      </div>
    </div>
  );
}

function TableCellLinks2() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Table Cell Links">
      <Link8 />
      <Link9 />
      <Link10 />
    </div>
  );
}

function TableCell5() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table cell">
      <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] py-[16px] relative size-full">
          <TableCellLinks2 />
        </div>
      </div>
    </div>
  );
}

function TextAndSupportingText4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#111] text-[15px] whitespace-nowrap">GPT-4o</p>
    </div>
  );
}

function TableCell6() {
  return (
    <div className="relative self-stretch shrink-0 w-[240px]" data-name="Table cell">
      <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[28px] py-[24px] relative size-full">
          <TextAndSupportingText4 />
        </div>
      </div>
    </div>
  );
}

function TextAndSupportingText5() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">適合處理輕量級任務，提供快速響應並在資源優先的環境中進行高校計算</p>
    </div>
  );
}

function TableCell7() {
  return (
    <div className="relative self-stretch shrink-0 w-[606px]" data-name="Table cell">
      <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[24px] relative size-full">
          <TextAndSupportingText5 />
        </div>
      </div>
    </div>
  );
}

function Component2() {
  return (
    <div className="content-stretch flex gap-px items-start relative shrink-0 w-[152px]" data-name="1">
      <p className="relative shrink-0 text-[#111]">輸入：</p>
      <p className="relative shrink-0 text-[#777]">128,000</p>
    </div>
  );
}

function Component3() {
  return (
    <div className="content-stretch flex gap-px items-start relative shrink-0 w-[152px]" data-name="1">
      <p className="relative shrink-0 text-[#111]">輸出：</p>
      <p className="relative shrink-0 text-[#777]">16,384</p>
    </div>
  );
}

function TableCell8() {
  return (
    <div className="relative self-stretch shrink-0 w-[180px]" data-name="Table cell">
      <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col font-['PingFang_SC:Regular',sans-serif] gap-[2px] items-start justify-center leading-[normal] not-italic p-[24px] relative size-full text-[15px] whitespace-nowrap">
          <Component2 />
          <Component3 />
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col font-['PingFang_SC:Regular',sans-serif] gap-[2px] items-start leading-[normal] not-italic relative shrink-0 text-[15px] w-[152px]">
      <p className="min-w-full relative shrink-0 text-[#111] w-[min-content]">admin</p>
      <p className="relative shrink-0 text-[#777] whitespace-nowrap">YYYY/MM/DD HH:MM:SS</p>
    </div>
  );
}

function Link11() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">編輯</p>
      </div>
    </div>
  );
}

function Link12() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">刪除</p>
      </div>
    </div>
  );
}

function Link13() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">停用</p>
      </div>
    </div>
  );
}

function TableCellLinks3() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Table Cell Links">
      <Link11 />
      <Link12 />
      <Link13 />
    </div>
  );
}

function TableCell9() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table cell">
      <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] py-[16px] relative size-full">
          <TableCellLinks3 />
        </div>
      </div>
    </div>
  );
}

function TextAndSupportingText6() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#111] text-[15px] whitespace-nowrap">GPT-4-Turbo</p>
    </div>
  );
}

function TableCell10() {
  return (
    <div className="relative self-stretch shrink-0 w-[240px]" data-name="Table cell">
      <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[28px] py-[24px] relative size-full">
          <TextAndSupportingText6 />
        </div>
      </div>
    </div>
  );
}

function TextAndSupportingText7() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">適合處理輕量級任務，提供快速響應並在資源優先的環境中進行高校計算</p>
    </div>
  );
}

function TableCell11() {
  return (
    <div className="relative self-stretch shrink-0 w-[606px]" data-name="Table cell">
      <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[24px] relative size-full">
          <TextAndSupportingText7 />
        </div>
      </div>
    </div>
  );
}

function Component4() {
  return (
    <div className="content-stretch flex gap-px items-start relative shrink-0 w-[152px]" data-name="1">
      <p className="relative shrink-0 text-[#111]">輸入：</p>
      <p className="relative shrink-0 text-[#777]">128,000</p>
    </div>
  );
}

function Component5() {
  return (
    <div className="content-stretch flex gap-px items-start relative shrink-0 w-[152px]" data-name="1">
      <p className="relative shrink-0 text-[#111]">輸出：</p>
      <p className="relative shrink-0 text-[#777]">16,384</p>
    </div>
  );
}

function TableCell12() {
  return (
    <div className="relative self-stretch shrink-0 w-[180px]" data-name="Table cell">
      <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col font-['PingFang_SC:Regular',sans-serif] gap-[2px] items-start justify-center leading-[normal] not-italic p-[24px] relative size-full text-[15px] whitespace-nowrap">
          <Component4 />
          <Component5 />
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col font-['PingFang_SC:Regular',sans-serif] gap-[2px] items-start leading-[normal] not-italic relative shrink-0 text-[15px] w-[152px]">
      <p className="min-w-full relative shrink-0 text-[#111] w-[min-content]">admin</p>
      <p className="relative shrink-0 text-[#777] whitespace-nowrap">YYYY/MM/DD HH:MM:SS</p>
    </div>
  );
}

function Link14() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">編輯</p>
      </div>
    </div>
  );
}

function Link15() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">刪除</p>
      </div>
    </div>
  );
}

function Link16() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">停用</p>
      </div>
    </div>
  );
}

function TableCellLinks4() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Table Cell Links">
      <Link14 />
      <Link15 />
      <Link16 />
    </div>
  );
}

function TableCell13() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table cell">
      <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] py-[16px] relative size-full">
          <TableCellLinks4 />
        </div>
      </div>
    </div>
  );
}

function TextAndSupportingText8() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#111] text-[15px] whitespace-nowrap">GPT-4-Vision-Preview</p>
    </div>
  );
}

function TableCell14() {
  return (
    <div className="relative self-stretch shrink-0 w-[240px]" data-name="Table cell">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[28px] py-[24px] relative size-full">
          <TextAndSupportingText8 />
        </div>
      </div>
    </div>
  );
}

function TextAndSupportingText9() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">適合處理輕量級任務，提供快速響應並在資源優先的環境中進行高校計算</p>
    </div>
  );
}

function TableCell15() {
  return (
    <div className="relative self-stretch shrink-0 w-[606px]" data-name="Table cell">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[24px] relative size-full">
          <TextAndSupportingText9 />
        </div>
      </div>
    </div>
  );
}

function Component6() {
  return (
    <div className="content-stretch flex gap-px items-start relative shrink-0 w-[152px]" data-name="1">
      <p className="relative shrink-0 text-[#111]">輸入：</p>
      <p className="relative shrink-0 text-[#777]">128,000</p>
    </div>
  );
}

function Component7() {
  return (
    <div className="content-stretch flex gap-px items-start relative shrink-0 w-[152px]" data-name="1">
      <p className="relative shrink-0 text-[#111]">輸出：</p>
      <p className="relative shrink-0 text-[#777]">16,384</p>
    </div>
  );
}

function TableCell16() {
  return (
    <div className="relative self-stretch shrink-0 w-[180px]" data-name="Table cell">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col font-['PingFang_SC:Regular',sans-serif] gap-[2px] items-start justify-center leading-[normal] not-italic p-[24px] relative size-full text-[15px] whitespace-nowrap">
          <Component6 />
          <Component7 />
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col font-['PingFang_SC:Regular',sans-serif] gap-[2px] items-start leading-[normal] not-italic relative shrink-0 text-[15px] w-[152px]">
      <p className="min-w-full relative shrink-0 text-[#111] w-[min-content]">admin</p>
      <p className="relative shrink-0 text-[#777] whitespace-nowrap">YYYY/MM/DD HH:MM:SS</p>
    </div>
  );
}

function Link17() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">編輯</p>
      </div>
    </div>
  );
}

function Link18() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">刪除</p>
      </div>
    </div>
  );
}

function Link19() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">停用</p>
      </div>
    </div>
  );
}

function TableCellLinks5() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Table Cell Links">
      <Link17 />
      <Link18 />
      <Link19 />
    </div>
  );
}

function TableCell17() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table cell">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] py-[16px] relative size-full">
          <TableCellLinks5 />
        </div>
      </div>
    </div>
  );
}

function Cell() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="cell">
      <div aria-hidden="true" className="absolute border-[#eee] border-solid border-t-2 inset-[-2px_0_0_0] pointer-events-none" />
      <div className="bg-white content-stretch flex h-[92px] items-start relative shrink-0 w-full" data-name="Table">
        <TableCell2 />
        <TableCell3 />
        <TableCell4 />
        <div className="relative self-stretch shrink-0 w-[154px]" data-name="Table Cell">
          <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex items-center px-[24px] py-[16px] relative size-full">
              <div className="content-stretch flex gap-[4px] items-center py-[2px] relative rounded-[2px] shrink-0" data-name="Badge">
                <p className="font-['PingFang_SC:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4caf4b] text-[14px] text-center whitespace-nowrap">启用</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative self-stretch shrink-0 w-[270px]" data-name="Table Cell">
          <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[12px] items-center px-[24px] py-[16px] relative size-full">
              <Frame2 />
            </div>
          </div>
        </div>
        <TableCell5 />
      </div>
      <div className="bg-white content-stretch flex h-[92px] items-start relative shrink-0 w-full" data-name="Table Row">
        <TableCell6 />
        <TableCell7 />
        <TableCell8 />
        <div className="relative self-stretch shrink-0 w-[154px]" data-name="Table Cell">
          <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex items-center px-[24px] py-[16px] relative size-full">
              <div className="content-stretch flex gap-[4px] items-center py-[2px] relative rounded-[2px] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)] shrink-0" data-name="Badge">
                <p className="font-['PingFang_SC:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#ff5c5c] text-[14px] text-center whitespace-nowrap">停用</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative self-stretch shrink-0 w-[270px]" data-name="Table Cell">
          <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[12px] items-center px-[24px] py-[16px] relative size-full">
              <Frame3 />
            </div>
          </div>
        </div>
        <TableCell9 />
      </div>
      <div className="bg-white content-stretch flex h-[92px] items-start relative shrink-0 w-full" data-name="Table Row">
        <TableCell10 />
        <TableCell11 />
        <TableCell12 />
        <div className="relative self-stretch shrink-0 w-[154px]" data-name="Table Cell">
          <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex items-center px-[24px] py-[16px] relative size-full">
              <div className="content-stretch flex gap-[4px] items-center py-[2px] relative rounded-[2px] shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)] shrink-0" data-name="Badge">
                <p className="font-['PingFang_SC:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#ff5c5c] text-[14px] text-center whitespace-nowrap">停用</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative self-stretch shrink-0 w-[270px]" data-name="Table Cell">
          <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[12px] items-center px-[24px] py-[16px] relative size-full">
              <Frame4 />
            </div>
          </div>
        </div>
        <TableCell13 />
      </div>
      <div className="bg-white content-stretch flex h-[92px] items-start relative shrink-0 w-full" data-name="Table Row">
        <TableCell14 />
        <TableCell15 />
        <TableCell16 />
        <div className="relative self-stretch shrink-0 w-[154px]" data-name="Table Cell">
          <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex items-center px-[24px] py-[16px] relative size-full">
              <div className="content-stretch flex gap-[4px] items-center py-[2px] relative rounded-[2px] shrink-0" data-name="Badge">
                <p className="font-['PingFang_SC:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4caf4b] text-[14px] text-center whitespace-nowrap">启用</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative self-stretch shrink-0 w-[270px]" data-name="Table Cell">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[12px] items-center px-[24px] py-[16px] relative size-full">
              <Frame5 />
            </div>
          </div>
        </div>
        <TableCell17 />
      </div>
    </div>
  );
}

function Table3() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative rounded-[5px] shrink-0 w-full" data-name="table">
      <Title />
      <Cell />
    </div>
  );
}

function Table2() {
  return (
    <div className="bg-[#f4f4f4] relative shrink-0 w-full" data-name="table">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[8px] relative w-full">
          <Table3 />
        </div>
      </div>
    </div>
  );
}

function ChevronRight2() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="chevron-right">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="chevron-right">
          <path d="M9 18L15 12L9 6" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function TextAndSupportingText10() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['PingFang_SC:Semibold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#111] text-[15px] whitespace-nowrap">清華智譜</p>
    </div>
  );
}

function TableCell18() {
  return (
    <div className="content-stretch flex gap-[12px] h-[68px] items-center py-[24px] relative shrink-0 w-[854px]" data-name="Table cell">
      <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
      <ChevronRight2 />
      <TextAndSupportingText10 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col font-['PingFang_SC:Regular',sans-serif] gap-px items-start leading-[normal] not-italic relative shrink-0 text-[15px] w-[152px]">
      <p className="min-w-full relative shrink-0 text-[#111] w-[min-content]">admin</p>
      <p className="relative shrink-0 text-[#777] whitespace-nowrap">YYYY/MM/DD HH:MM:SS</p>
    </div>
  );
}

function Link20() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">編輯</p>
      </div>
    </div>
  );
}

function Link21() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">刪除</p>
      </div>
    </div>
  );
}

function Link22() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">添加模型</p>
      </div>
    </div>
  );
}

function Link23() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[3px] shrink-0" data-name="Link 链接">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">
        <p className="leading-[22px]">區域資源</p>
      </div>
    </div>
  );
}

function TableCellLinks6() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Table Cell Links">
      <Link20 />
      <Link21 />
      <Link22 />
      <Link23 />
    </div>
  );
}

function Table4() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="Table">
      <div aria-hidden="true" className="absolute border-[#e9eaeb] border-solid border-t inset-0 pointer-events-none" />
      <TableCell18 />
      <div className="content-stretch flex h-[68px] items-center px-[24px] py-[16px] relative shrink-0 w-[180px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
        <div className="content-stretch flex gap-[4px] items-center py-[2px] relative rounded-[2px] shrink-0" data-name="Badge">
          <p className="font-['PingFang_SC:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4caf4b] text-[14px] text-center whitespace-nowrap">启用</p>
        </div>
      </div>
      <div className="content-stretch flex gap-[12px] h-[68px] items-center px-[24px] py-[16px] relative shrink-0 w-[340px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
        <Frame6 />
      </div>
      <div className="content-stretch flex gap-[4px] h-[68px] items-center px-[24px] py-[16px] relative shrink-0 w-[1510px]" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#e9eaeb] border-b border-solid inset-0 pointer-events-none" />
        <TableCellLinks6 />
      </div>
    </div>
  );
}

export default function SectionContainer() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="Section Container">
      <TableHeaderContainer />
      <Table />
      <Table1 />
      <Table2 />
      <Table4 />
    </div>
  );
}