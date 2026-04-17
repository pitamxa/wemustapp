import svgPaths from "./svg-wed06posbh";

function Frame() {
  return (
    <div className="bg-[#365aa4] content-stretch flex h-[50px] items-center justify-center pointer-events-auto sticky top-0 w-[768px]">
      <div className="flex flex-col font-['PingFang_HK:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-right text-white whitespace-nowrap">
        <p className="leading-[normal]">添加教職員用戶</p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[20px] items-start left-0 overflow-clip px-[40px] py-[24px] top-0 w-[768px]">
      <div className="bg-white content-stretch flex flex-col items-center justify-end relative rounded-[3px] shrink-0 w-full" data-name="板块">
        <div aria-hidden="true" className="absolute border border-[#ededed] border-solid inset-0 pointer-events-none rounded-[3px]" />
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
          <div className="relative shrink-0 w-full" data-name="标题">
            <div aria-hidden="true" className="absolute border-[#ededed] border-b border-solid inset-0 pointer-events-none" />
            <div className="flex flex-col justify-center size-full">
              <div className="content-stretch flex flex-col items-start justify-center px-[24px] relative w-full">
                <div className="content-stretch flex gap-[8px] items-center pb-[12px] pt-[16px] relative shrink-0">
                  <div aria-hidden="true" className="absolute border-[#365aa4] border-b-2 border-solid inset-0 pointer-events-none" />
                  <p className="font-['PingFang_HK:Medium',sans-serif] leading-none not-italic relative shrink-0 text-[#365aa4] text-[18px] text-right whitespace-nowrap">基本信息</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative rounded-bl-[5px] rounded-br-[5px] shrink-0 w-full">
            <div className="content-stretch flex flex-col items-start pb-[24px] pt-[22px] px-[24px] relative w-full">
              <div className="content-stretch flex gap-[40px] items-end relative shrink-0 w-full">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px min-w-px relative">
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex font-['PingFang_SC:Regular',sans-serif] items-center justify-end leading-[normal] not-italic relative shrink-0 text-[15px] whitespace-nowrap">
                      <p className="relative shrink-0 text-[#444]">姓名</p>
                      <p className="absolute left-[-8px] text-[#f53f3f] top-0">*</p>
                    </div>
                    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                          <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex items-center justify-end relative shrink-0">
                      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">性别</p>
                    </div>
                    <div className="content-stretch flex gap-[16px] h-[39px] items-center relative shrink-0 w-full" data-name="选择器">
                      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Radio 单选项">
                        <div className="relative shrink-0 size-[16px]" data-name="item/unit/radio">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <circle cx="8" cy="8" fill="var(--fill-0, white)" id="Ellipse 6" r="7.5" stroke="var(--stroke-0, #365AA4)" />
                          </svg>
                          <div className="absolute inset-1/4">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                              <circle cx="4" cy="4" fill="var(--fill-0, #365AA4)" id="Ellipse 7" r="4" />
                            </svg>
                          </div>
                        </div>
                        <p className="font-['PingFang_SC:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[#222] text-[15px] whitespace-nowrap">男</p>
                      </div>
                      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Radio 单选项">
                        <div className="relative shrink-0 size-[16px]" data-name="item/unit/radio">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <circle cx="8" cy="8" fill="var(--fill-0, white)" id="Ellipse 6" r="7.5" stroke="var(--stroke-0, #DCDCDC)" />
                          </svg>
                          <div className="absolute inset-1/4">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                              <ellipse cx="4" cy="4" fill="var(--fill-0, white)" id="Ellipse 7" rx="4" ry="4" />
                            </svg>
                          </div>
                        </div>
                        <p className="font-['PingFang_SC:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[#222] text-[15px] whitespace-nowrap">女</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex items-center justify-end relative shrink-0">
                      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">用戶狀態</p>
                    </div>
                    <div className="content-stretch flex gap-[16px] h-[39px] items-center relative shrink-0 w-full" data-name="选择器">
                      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Radio 单选项">
                        <div className="relative shrink-0 size-[16px]" data-name="item/unit/radio">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <circle cx="8" cy="8" fill="var(--fill-0, white)" id="Ellipse 6" r="7.5" stroke="var(--stroke-0, #365AA4)" />
                          </svg>
                          <div className="absolute inset-1/4">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                              <circle cx="4" cy="4" fill="var(--fill-0, #365AA4)" id="Ellipse 7" r="4" />
                            </svg>
                          </div>
                        </div>
                        <p className="font-['PingFang_SC:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[#222] text-[15px] whitespace-nowrap">在职</p>
                      </div>
                      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Radio 单选项">
                        <div className="relative shrink-0 size-[16px]" data-name="item/unit/radio">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <circle cx="8" cy="8" fill="var(--fill-0, white)" id="Ellipse 6" r="7.5" stroke="var(--stroke-0, #DCDCDC)" />
                          </svg>
                          <div className="absolute inset-1/4">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                              <ellipse cx="4" cy="4" fill="var(--fill-0, white)" id="Ellipse 7" rx="4" ry="4" />
                            </svg>
                          </div>
                        </div>
                        <p className="font-['PingFang_SC:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[#222] text-[15px] whitespace-nowrap">离职</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex items-center justify-end relative shrink-0">
                      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">校園卡號</p>
                    </div>
                    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                          <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex items-center justify-end relative shrink-0">
                      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">SCS TEACHER ID</p>
                    </div>
                    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                          <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-center min-h-px min-w-px relative">
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex font-['PingFang_SC:Regular',sans-serif] items-center justify-end leading-[normal] not-italic relative shrink-0 text-[15px] whitespace-nowrap">
                      <p className="relative shrink-0 text-[#444]">英文名</p>
                      <p className="absolute left-[-8px] text-[#f53f3f] top-0">*</p>
                    </div>
                    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                          <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex font-['PingFang_SC:Regular',sans-serif] items-center justify-end leading-[normal] not-italic relative shrink-0 text-[15px] whitespace-nowrap">
                      <p className="relative shrink-0 text-[#444]">工號</p>
                      <p className="absolute left-[-8px] text-[#f53f3f] top-0">*</p>
                    </div>
                    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                          <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex items-center justify-end relative shrink-0">
                      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">全職/兼職</p>
                    </div>
                    <div className="content-stretch flex gap-[16px] h-[39px] items-center relative shrink-0 w-full" data-name="选择器">
                      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Radio 单选项">
                        <div className="relative shrink-0 size-[16px]" data-name="item/unit/radio">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <circle cx="8" cy="8" fill="var(--fill-0, white)" id="Ellipse 6" r="7.5" stroke="var(--stroke-0, #365AA4)" />
                          </svg>
                          <div className="absolute inset-1/4">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                              <circle cx="4" cy="4" fill="var(--fill-0, #365AA4)" id="Ellipse 7" r="4" />
                            </svg>
                          </div>
                        </div>
                        <p className="font-['PingFang_SC:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[#222] text-[15px] whitespace-nowrap">全職</p>
                      </div>
                      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Radio 单选项">
                        <div className="relative shrink-0 size-[16px]" data-name="item/unit/radio">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <circle cx="8" cy="8" fill="var(--fill-0, white)" id="Ellipse 6" r="7.5" stroke="var(--stroke-0, #DCDCDC)" />
                          </svg>
                          <div className="absolute inset-1/4">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                              <ellipse cx="4" cy="4" fill="var(--fill-0, white)" id="Ellipse 7" rx="4" ry="4" />
                            </svg>
                          </div>
                        </div>
                        <p className="font-['PingFang_SC:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[#222] text-[15px] whitespace-nowrap">兼職</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex items-center justify-end relative shrink-0">
                      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">COES TEACHER ID</p>
                    </div>
                    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                          <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex items-center justify-end relative shrink-0">
                      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] w-[136px]">其他編號</p>
                    </div>
                    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                          <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col items-center justify-end relative rounded-[3px] shrink-0 w-full" data-name="板块">
        <div aria-hidden="true" className="absolute border border-[#ededed] border-solid inset-0 pointer-events-none rounded-[3px]" />
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
          <div className="relative shrink-0 w-full" data-name="标题">
            <div aria-hidden="true" className="absolute border-[#ededed] border-b border-solid inset-0 pointer-events-none" />
            <div className="flex flex-col justify-center size-full">
              <div className="content-stretch flex flex-col items-start justify-center px-[24px] relative w-full">
                <div className="content-stretch flex gap-[8px] items-center pb-[12px] pt-[16px] relative shrink-0">
                  <div aria-hidden="true" className="absolute border-[#365aa4] border-b-2 border-solid inset-0 pointer-events-none" />
                  <p className="font-['PingFang_HK:Medium',sans-serif] leading-none not-italic relative shrink-0 text-[#365aa4] text-[18px] text-right whitespace-nowrap">賬戶信息</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative rounded-bl-[5px] rounded-br-[5px] shrink-0 w-full">
            <div className="content-stretch flex flex-col items-start pb-[24px] pt-[22px] px-[24px] relative w-full">
              <div className="content-stretch flex gap-[40px] items-start relative shrink-0 w-full">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-center min-h-px min-w-px relative">
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex font-['PingFang_SC:Regular',sans-serif] items-center justify-end leading-[normal] not-italic relative shrink-0 text-[15px] whitespace-nowrap">
                      <p className="relative shrink-0 text-[#444]">賬號</p>
                      <p className="absolute left-[-8px] text-[#f53f3f] top-0">*</p>
                    </div>
                    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                          <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0">
                      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">賬號狀態</p>
                      <button className="block cursor-pointer relative shrink-0 size-[14px]" data-name="icon">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                          <g clipPath="url(#clip0_2105_712)" id="Frame">
                            <path d={svgPaths.p3fdecf80} id="Vector" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                            <path clipRule="evenodd" d={svgPaths.p18a4d800} fill="var(--fill-0, #777777)" fillRule="evenodd" id="Vector_2" />
                            <path d={svgPaths.p2b719880} id="Vector_3" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                            <path d="M6.125 9.91724H8.16667" id="Vector_4" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                          </g>
                          <defs>
                            <clipPath id="clip0_2105_712">
                              <rect fill="white" height="14" width="14" />
                            </clipPath>
                          </defs>
                        </svg>
                      </button>
                    </div>
                    <div className="content-stretch flex gap-[16px] h-[39px] items-center relative shrink-0 w-full" data-name="选择器">
                      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Radio 单选项">
                        <div className="relative shrink-0 size-[16px]" data-name="item/unit/radio">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <circle cx="8" cy="8" fill="var(--fill-0, white)" id="Ellipse 6" r="7.5" stroke="var(--stroke-0, #365AA4)" />
                          </svg>
                          <div className="absolute inset-1/4">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                              <circle cx="4" cy="4" fill="var(--fill-0, #365AA4)" id="Ellipse 7" r="4" />
                            </svg>
                          </div>
                        </div>
                        <p className="font-['PingFang_SC:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[#222] text-[15px] whitespace-nowrap">啟用</p>
                      </div>
                      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Radio 单选项">
                        <div className="relative shrink-0 size-[16px]" data-name="item/unit/radio">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <circle cx="8" cy="8" fill="var(--fill-0, white)" id="Ellipse 6" r="7.5" stroke="var(--stroke-0, #DCDCDC)" />
                          </svg>
                          <div className="absolute inset-1/4">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                              <ellipse cx="4" cy="4" fill="var(--fill-0, white)" id="Ellipse 7" rx="4" ry="4" />
                            </svg>
                          </div>
                        </div>
                        <p className="font-['PingFang_SC:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[#222] text-[15px] whitespace-nowrap">禁用</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0">
                      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">是否本地認證</p>
                      <button className="block cursor-pointer relative shrink-0 size-[14px]" data-name="icon">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                          <g clipPath="url(#clip0_2105_712)" id="Frame">
                            <path d={svgPaths.p3fdecf80} id="Vector" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                            <path clipRule="evenodd" d={svgPaths.p18a4d800} fill="var(--fill-0, #777777)" fillRule="evenodd" id="Vector_2" />
                            <path d={svgPaths.p2b719880} id="Vector_3" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                            <path d="M6.125 9.91724H8.16667" id="Vector_4" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                          </g>
                          <defs>
                            <clipPath id="clip0_2105_712">
                              <rect fill="white" height="14" width="14" />
                            </clipPath>
                          </defs>
                        </svg>
                      </button>
                    </div>
                    <div className="content-stretch flex gap-[16px] h-[39px] items-center relative shrink-0 w-full" data-name="选择器">
                      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Radio 单选项">
                        <div className="relative shrink-0 size-[16px]" data-name="item/unit/radio">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <circle cx="8" cy="8" fill="var(--fill-0, white)" id="Ellipse 6" r="7.5" stroke="var(--stroke-0, #365AA4)" />
                          </svg>
                          <div className="absolute inset-1/4">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                              <circle cx="4" cy="4" fill="var(--fill-0, #365AA4)" id="Ellipse 7" r="4" />
                            </svg>
                          </div>
                        </div>
                        <p className="font-['PingFang_SC:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[#222] text-[15px] whitespace-nowrap">是</p>
                      </div>
                      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Radio 单选项">
                        <div className="relative shrink-0 size-[16px]" data-name="item/unit/radio">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <circle cx="8" cy="8" fill="var(--fill-0, white)" id="Ellipse 6" r="7.5" stroke="var(--stroke-0, #DCDCDC)" />
                          </svg>
                          <div className="absolute inset-1/4">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                              <ellipse cx="4" cy="4" fill="var(--fill-0, white)" id="Ellipse 7" rx="4" ry="4" />
                            </svg>
                          </div>
                        </div>
                        <p className="font-['PingFang_SC:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[#222] text-[15px] whitespace-nowrap">否</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0">
                      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">是否强制修改密碼</p>
                      <button className="block cursor-pointer relative shrink-0 size-[14px]" data-name="icon">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                          <g clipPath="url(#clip0_2105_712)" id="Frame">
                            <path d={svgPaths.p3fdecf80} id="Vector" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                            <path clipRule="evenodd" d={svgPaths.p18a4d800} fill="var(--fill-0, #777777)" fillRule="evenodd" id="Vector_2" />
                            <path d={svgPaths.p2b719880} id="Vector_3" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                            <path d="M6.125 9.91724H8.16667" id="Vector_4" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                          </g>
                          <defs>
                            <clipPath id="clip0_2105_712">
                              <rect fill="white" height="14" width="14" />
                            </clipPath>
                          </defs>
                        </svg>
                      </button>
                    </div>
                    <div className="content-stretch flex gap-[16px] h-[39px] items-center relative shrink-0 w-full" data-name="选择器">
                      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Radio 单选项">
                        <div className="relative shrink-0 size-[16px]" data-name="item/unit/radio">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <circle cx="8" cy="8" fill="var(--fill-0, white)" id="Ellipse 6" r="7.5" stroke="var(--stroke-0, #365AA4)" />
                          </svg>
                          <div className="absolute inset-1/4">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                              <circle cx="4" cy="4" fill="var(--fill-0, #365AA4)" id="Ellipse 7" r="4" />
                            </svg>
                          </div>
                        </div>
                        <p className="font-['PingFang_SC:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[#222] text-[15px] whitespace-nowrap">是</p>
                      </div>
                      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Radio 单选项">
                        <div className="relative shrink-0 size-[16px]" data-name="item/unit/radio">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <circle cx="8" cy="8" fill="var(--fill-0, white)" id="Ellipse 6" r="7.5" stroke="var(--stroke-0, #DCDCDC)" />
                          </svg>
                          <div className="absolute inset-1/4">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                              <ellipse cx="4" cy="4" fill="var(--fill-0, white)" id="Ellipse 7" rx="4" ry="4" />
                            </svg>
                          </div>
                        </div>
                        <p className="font-['PingFang_SC:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[#222] text-[15px] whitespace-nowrap">否</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0">
                      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">崗位</p>
                      <button className="block cursor-pointer relative shrink-0 size-[14px]" data-name="icon">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                          <g clipPath="url(#clip0_2105_712)" id="Frame">
                            <path d={svgPaths.p3fdecf80} id="Vector" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                            <path clipRule="evenodd" d={svgPaths.p18a4d800} fill="var(--fill-0, #777777)" fillRule="evenodd" id="Vector_2" />
                            <path d={svgPaths.p2b719880} id="Vector_3" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                            <path d="M6.125 9.91724H8.16667" id="Vector_4" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                          </g>
                          <defs>
                            <clipPath id="clip0_2105_712">
                              <rect fill="white" height="14" width="14" />
                            </clipPath>
                          </defs>
                        </svg>
                      </button>
                      <p className="absolute font-['PingFang_SC:Regular',sans-serif] leading-[normal] left-[-8px] not-italic text-[#f53f3f] text-[15px] top-0 whitespace-nowrap">*</p>
                    </div>
                    <div className="bg-white h-[39px] relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex items-center justify-between px-[12px] relative size-full">
                          <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#111] text-[15px] whitespace-nowrap">網絡管理員</p>
                          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="icon">
                            <div className="absolute inset-[28.13%_9.38%]" data-name="矩形">
                              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.375 6.125">
                                <path clipRule="evenodd" d={svgPaths.p1df7f5f0} fill="var(--fill-0, #898989)" fillRule="evenodd" id="ç©å½¢" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex font-['PingFang_SC:Regular',sans-serif] items-center justify-end leading-[normal] not-italic relative shrink-0 text-[15px] whitespace-nowrap">
                      <p className="relative shrink-0 text-[#444]">排序</p>
                      <p className="absolute left-[-8px] text-[#f53f3f] top-0">*</p>
                    </div>
                    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                          <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-center min-h-px min-w-px relative">
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0">
                      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">賬號別名</p>
                      <button className="block cursor-pointer relative shrink-0 size-[14px]" data-name="icon">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                          <g clipPath="url(#clip0_2105_712)" id="Frame">
                            <path d={svgPaths.p3fdecf80} id="Vector" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                            <path clipRule="evenodd" d={svgPaths.p18a4d800} fill="var(--fill-0, #777777)" fillRule="evenodd" id="Vector_2" />
                            <path d={svgPaths.p2b719880} id="Vector_3" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                            <path d="M6.125 9.91724H8.16667" id="Vector_4" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                          </g>
                          <defs>
                            <clipPath id="clip0_2105_712">
                              <rect fill="white" height="14" width="14" />
                            </clipPath>
                          </defs>
                        </svg>
                      </button>
                      <p className="absolute font-['PingFang_SC:Regular',sans-serif] leading-[normal] left-[-8px] not-italic text-[#f53f3f] text-[15px] top-0 whitespace-nowrap">*</p>
                    </div>
                    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                          <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0">
                      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">是否鎖定</p>
                      <button className="block cursor-pointer relative shrink-0 size-[14px]" data-name="icon">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                          <g clipPath="url(#clip0_2105_712)" id="Frame">
                            <path d={svgPaths.p3fdecf80} id="Vector" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                            <path clipRule="evenodd" d={svgPaths.p18a4d800} fill="var(--fill-0, #777777)" fillRule="evenodd" id="Vector_2" />
                            <path d={svgPaths.p2b719880} id="Vector_3" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                            <path d="M6.125 9.91724H8.16667" id="Vector_4" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                          </g>
                          <defs>
                            <clipPath id="clip0_2105_712">
                              <rect fill="white" height="14" width="14" />
                            </clipPath>
                          </defs>
                        </svg>
                      </button>
                    </div>
                    <div className="content-stretch flex gap-[16px] h-[39px] items-center relative shrink-0 w-full" data-name="选择器">
                      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Radio 单选项">
                        <div className="relative shrink-0 size-[16px]" data-name="item/unit/radio">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <circle cx="8" cy="8" fill="var(--fill-0, white)" id="Ellipse 6" r="7.5" stroke="var(--stroke-0, #365AA4)" />
                          </svg>
                          <div className="absolute inset-1/4">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                              <circle cx="4" cy="4" fill="var(--fill-0, #365AA4)" id="Ellipse 7" r="4" />
                            </svg>
                          </div>
                        </div>
                        <p className="font-['PingFang_SC:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[#222] text-[15px] whitespace-nowrap">是</p>
                      </div>
                      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Radio 单选项">
                        <div className="relative shrink-0 size-[16px]" data-name="item/unit/radio">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <circle cx="8" cy="8" fill="var(--fill-0, white)" id="Ellipse 6" r="7.5" stroke="var(--stroke-0, #DCDCDC)" />
                          </svg>
                          <div className="absolute inset-1/4">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
                              <ellipse cx="4" cy="4" fill="var(--fill-0, white)" id="Ellipse 7" rx="4" ry="4" />
                            </svg>
                          </div>
                        </div>
                        <p className="font-['PingFang_SC:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[#222] text-[15px] whitespace-nowrap">否</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0">
                      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">本地登錄密碼</p>
                      <button className="block cursor-pointer relative shrink-0 size-[14px]" data-name="icon">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                          <g clipPath="url(#clip0_2105_712)" id="Frame">
                            <path d={svgPaths.p3fdecf80} id="Vector" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                            <path clipRule="evenodd" d={svgPaths.p18a4d800} fill="var(--fill-0, #777777)" fillRule="evenodd" id="Vector_2" />
                            <path d={svgPaths.p2b719880} id="Vector_3" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                            <path d="M6.125 9.91724H8.16667" id="Vector_4" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                          </g>
                          <defs>
                            <clipPath id="clip0_2105_712">
                              <rect fill="white" height="14" width="14" />
                            </clipPath>
                          </defs>
                        </svg>
                      </button>
                      <p className="absolute font-['PingFang_SC:Regular',sans-serif] leading-[normal] left-[-8px] not-italic text-[#f53f3f] text-[15px] top-0 whitespace-nowrap">*</p>
                    </div>
                    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                          <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0">
                      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">賬號類型</p>
                      <button className="block cursor-pointer relative shrink-0 size-[14px]" data-name="icon">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                          <g clipPath="url(#clip0_2105_712)" id="Frame">
                            <path d={svgPaths.p3fdecf80} id="Vector" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                            <path clipRule="evenodd" d={svgPaths.p18a4d800} fill="var(--fill-0, #777777)" fillRule="evenodd" id="Vector_2" />
                            <path d={svgPaths.p2b719880} id="Vector_3" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                            <path d="M6.125 9.91724H8.16667" id="Vector_4" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                          </g>
                          <defs>
                            <clipPath id="clip0_2105_712">
                              <rect fill="white" height="14" width="14" />
                            </clipPath>
                          </defs>
                        </svg>
                      </button>
                      <p className="absolute font-['PingFang_SC:Regular',sans-serif] leading-[normal] left-[-8px] not-italic text-[#f53f3f] text-[15px] top-0 whitespace-nowrap">*</p>
                    </div>
                    <div className="bg-white h-[39px] relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex items-center justify-between px-[12px] relative size-full">
                          <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請選擇</p>
                          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="icon">
                            <div className="absolute inset-[28.13%_9.38%]" data-name="矩形">
                              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.375 6.125">
                                <path clipRule="evenodd" d={svgPaths.p1df7f5f0} fill="var(--fill-0, #898989)" fillRule="evenodd" id="ç©å½¢" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0">
                      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">應用範圍组</p>
                      <button className="block cursor-pointer relative shrink-0 size-[14px]" data-name="icon">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
                          <g clipPath="url(#clip0_2105_712)" id="Frame">
                            <path d={svgPaths.p3fdecf80} id="Vector" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                            <path clipRule="evenodd" d={svgPaths.p18a4d800} fill="var(--fill-0, #777777)" fillRule="evenodd" id="Vector_2" />
                            <path d={svgPaths.p2b719880} id="Vector_3" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                            <path d="M6.125 9.91724H8.16667" id="Vector_4" stroke="var(--stroke-0, #777777)" strokeWidth="0.875" />
                          </g>
                          <defs>
                            <clipPath id="clip0_2105_712">
                              <rect fill="white" height="14" width="14" />
                            </clipPath>
                          </defs>
                        </svg>
                      </button>
                      <p className="absolute font-['PingFang_SC:Regular',sans-serif] leading-[normal] left-[-8px] not-italic text-[#f53f3f] text-[15px] top-0 whitespace-nowrap">*</p>
                    </div>
                    <div className="bg-white h-[39px] relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex items-center justify-between px-[12px] relative size-full">
                          <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請選擇</p>
                          <div className="overflow-clip relative shrink-0 size-[14px]" data-name="icon">
                            <div className="absolute inset-[28.13%_9.38%]" data-name="矩形">
                              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.375 6.125">
                                <path clipRule="evenodd" d={svgPaths.p1df7f5f0} fill="var(--fill-0, #898989)" fillRule="evenodd" id="ç©å½¢" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col items-center justify-end relative rounded-[3px] shrink-0 w-full" data-name="板块">
        <div aria-hidden="true" className="absolute border border-[#ededed] border-solid inset-0 pointer-events-none rounded-[3px]" />
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
          <div className="relative shrink-0 w-full" data-name="标题">
            <div aria-hidden="true" className="absolute border-[#ededed] border-b border-solid inset-0 pointer-events-none" />
            <div className="flex flex-col justify-center size-full">
              <div className="content-stretch flex flex-col items-start justify-center px-[24px] relative w-full">
                <div className="content-stretch flex gap-[8px] items-center pb-[12px] pt-[16px] relative shrink-0">
                  <div aria-hidden="true" className="absolute border-[#365aa4] border-b-2 border-solid inset-0 pointer-events-none" />
                  <p className="font-['PingFang_HK:Medium',sans-serif] leading-none not-italic relative shrink-0 text-[#365aa4] text-[18px] text-right whitespace-nowrap">联系方式</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative rounded-bl-[5px] rounded-br-[5px] shrink-0 w-full">
            <div className="content-stretch flex flex-col items-start pb-[24px] pt-[22px] px-[24px] relative w-full">
              <div className="content-stretch flex gap-[40px] items-start relative shrink-0 w-full">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-center min-h-px min-w-px relative">
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex font-['PingFang_SC:Regular',sans-serif] items-center justify-end leading-[normal] not-italic relative shrink-0 text-[15px] whitespace-nowrap">
                      <p className="relative shrink-0 text-[#444]">電子郵箱</p>
                      <p className="absolute left-[-8px] text-[#f53f3f] top-0">*</p>
                    </div>
                    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                          <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex items-center justify-end relative shrink-0">
                      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">移動電話</p>
                    </div>
                    <div className="content-stretch flex gap-[6px] items-start relative shrink-0 w-full">
                      <div className="bg-white content-stretch flex gap-[10px] h-[39px] items-center px-[8px] relative rounded-[3px] shrink-0" data-name="输入框">
                        <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                        <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#111] text-[15px] whitespace-nowrap">+853</p>
                        <div className="overflow-clip relative shrink-0 size-[14px]" data-name="icon">
                          <div className="absolute inset-[28.13%_9.38%]" data-name="矩形">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.375 6.125">
                              <path clipRule="evenodd" d={svgPaths.p1df7f5f0} fill="var(--fill-0, #898989)" fillRule="evenodd" id="ç©å½¢" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[3px]" data-name="输入框">
                        <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                        <div className="flex flex-row items-center size-full">
                          <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                            <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-center min-h-px min-w-px relative">
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex items-center justify-end relative shrink-0">
                      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">私人郵箱</p>
                    </div>
                    <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                          <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                    <div className="content-stretch flex items-center justify-end relative shrink-0">
                      <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">其他移動電話</p>
                    </div>
                    <div className="content-stretch flex gap-[6px] items-start relative shrink-0 w-full">
                      <div className="bg-white content-stretch flex gap-[10px] h-[39px] items-center px-[8px] relative rounded-[3px] shrink-0" data-name="输入框">
                        <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                        <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#111] text-[15px] whitespace-nowrap">+853</p>
                        <div className="overflow-clip relative shrink-0 size-[14px]" data-name="icon">
                          <div className="absolute inset-[28.13%_9.38%]" data-name="矩形">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.375 6.125">
                              <path clipRule="evenodd" d={svgPaths.p1df7f5f0} fill="var(--fill-0, #898989)" fillRule="evenodd" id="ç©å½¢" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[3px]" data-name="输入框">
                        <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                        <div className="flex flex-row items-center size-full">
                          <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                            <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col items-center justify-end relative rounded-[3px] shrink-0 w-full" data-name="板块">
        <div aria-hidden="true" className="absolute border border-[#ededed] border-solid inset-0 pointer-events-none rounded-[3px]" />
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
          <div className="relative shrink-0 w-full" data-name="标题">
            <div aria-hidden="true" className="absolute border-[#ededed] border-b border-solid inset-0 pointer-events-none" />
            <div className="flex flex-col justify-center size-full">
              <div className="content-stretch flex flex-col items-start justify-center px-[24px] relative w-full">
                <div className="content-stretch flex gap-[8px] items-center pb-[12px] pt-[16px] relative shrink-0">
                  <div aria-hidden="true" className="absolute border-[#365aa4] border-b-2 border-solid inset-0 pointer-events-none" />
                  <p className="font-['PingFang_HK:Medium',sans-serif] leading-none not-italic relative shrink-0 text-[#365aa4] text-[18px] text-right whitespace-nowrap">部門</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative rounded-bl-[5px] rounded-br-[5px] shrink-0 w-full">
            <div className="content-stretch flex flex-col gap-[40px] items-start p-[24px] relative w-full">
              <div className="content-stretch flex flex-col items-start relative shadow-[0px_2px_4px_0px_rgba(0,0,0,0.02)] shrink-0 w-full">
                <div className="bg-white content-stretch flex flex-col items-start relative rounded-[3px] shrink-0 w-full" data-name="部门">
                  <div aria-hidden="true" className="absolute border-[#365aa4] border-l-2 border-solid inset-[0_0_0_-2px] pointer-events-none rounded-[3px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.02)]" />
                  <div className="relative rounded-tl-[3px] rounded-tr-[3px] shrink-0 w-full" data-name="标题">
                    <div aria-hidden="true" className="absolute border-[#ededed] border-l border-r border-solid border-t inset-0 pointer-events-none rounded-tl-[3px] rounded-tr-[3px]" />
                    <div className="flex flex-row items-center size-full">
                      <div className="content-stretch flex items-center justify-between px-[16px] py-[14px] relative w-full">
                        <div className="content-stretch flex gap-[12px] items-center relative shrink-0">
                          <div className="bg-[#365aa4] content-stretch flex h-[22px] items-center justify-center px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="紧急备份-12">
                            <p className="font-['PingFang_HK:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-center text-white tracking-[0.036px] whitespace-nowrap">主部門</p>
                          </div>
                          <p className="font-['PingFang_HK:Medium',sans-serif] leading-none not-italic relative shrink-0 text-[#111] text-[16px] text-right whitespace-nowrap">資訊科技學院(FI)</p>
                        </div>
                        <button className="content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip px-[3px] py-[6px] relative shrink-0 size-[22px]" data-name="Frame">
                          <div className="flex items-center justify-center relative shrink-0">
                            <div className="-scale-y-100 flex-none">
                              <div className="h-[10px] relative w-[14px]">
                                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 10">
                                  <path d="M7 0L14 10H0L7 0Z" fill="var(--fill-0, #9B9B9B)" id="Polygon 1" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="relative rounded-bl-[3px] rounded-br-[3px] shrink-0 w-full">
                    <div aria-hidden="true" className="absolute border border-[#ededed] border-solid inset-0 pointer-events-none rounded-bl-[3px] rounded-br-[3px]" />
                    <div className="content-stretch flex flex-col items-start pb-[24px] pt-[22px] px-[24px] relative w-full">
                      <div className="content-stretch flex gap-[40px] items-start relative shrink-0 w-full">
                        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-center min-h-px min-w-px relative">
                          <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                            <div className="content-stretch flex font-['PingFang_SC:Regular',sans-serif] items-center justify-end leading-[normal] not-italic relative shrink-0 text-[15px] whitespace-nowrap">
                              <p className="relative shrink-0 text-[#444]">部門</p>
                              <p className="absolute left-[-8px] text-[#f53f3f] top-0">*</p>
                            </div>
                            <div className="bg-white h-[39px] relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                              <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                              <div className="flex flex-row items-center size-full">
                                <div className="content-stretch flex items-center justify-between px-[12px] relative size-full">
                                  <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請選擇</p>
                                  <div className="overflow-clip relative shrink-0 size-[14px]" data-name="icon">
                                    <div className="absolute inset-[28.13%_9.38%]" data-name="矩形">
                                      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.375 6.125">
                                        <path clipRule="evenodd" d={svgPaths.p1df7f5f0} fill="var(--fill-0, #898989)" fillRule="evenodd" id="ç©å½¢" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                            <div className="content-stretch flex items-center justify-end relative shrink-0">
                              <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">内缐</p>
                            </div>
                            <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                              <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                              <div className="flex flex-row items-center size-full">
                                <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                                  <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                            <div className="content-stretch flex items-center justify-end relative shrink-0">
                              <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">房號</p>
                            </div>
                            <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                              <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                              <div className="flex flex-row items-center size-full">
                                <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                                  <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                            <div className="content-stretch flex font-['PingFang_SC:Regular',sans-serif] items-center justify-end leading-[normal] not-italic relative shrink-0 text-[15px] whitespace-nowrap">
                              <p className="relative shrink-0 text-[#444]">排序</p>
                              <p className="absolute left-[-8px] text-[#f53f3f] top-0">*</p>
                            </div>
                            <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                              <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                              <div className="flex flex-row items-center size-full">
                                <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                                  <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-center min-h-px min-w-px relative">
                          <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                            <div className="content-stretch flex items-center justify-end relative shrink-0">
                              <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">職務</p>
                            </div>
                            <div className="bg-white h-[39px] relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                              <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                              <div className="flex flex-row items-center size-full">
                                <div className="content-stretch flex items-center justify-between px-[12px] relative size-full">
                                  <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請選擇</p>
                                  <div className="overflow-clip relative shrink-0 size-[14px]" data-name="icon">
                                    <div className="absolute inset-[28.13%_9.38%]" data-name="矩形">
                                      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.375 6.125">
                                        <path clipRule="evenodd" d={svgPaths.p1df7f5f0} fill="var(--fill-0, #898989)" fillRule="evenodd" id="ç©å½¢" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                            <div className="content-stretch flex font-['PingFang_SC:Regular',sans-serif] items-center justify-end leading-[normal] not-italic relative shrink-0 text-[15px] whitespace-nowrap">
                              <p className="relative shrink-0 text-[#444]">電話</p>
                              <p className="absolute left-[-8px] text-[#f53f3f] top-0">*</p>
                            </div>
                            <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                              <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                              <div className="flex flex-row items-center size-full">
                                <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                                  <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 w-full">
                            <div className="content-stretch flex items-center justify-end relative shrink-0">
                              <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#444] text-[15px] whitespace-nowrap">傳真號碼</p>
                            </div>
                            <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="输入框">
                              <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[3px]" />
                              <div className="flex flex-row items-center size-full">
                                <div className="content-stretch flex items-center px-[12px] py-[9px] relative w-full">
                                  <p className="font-['PingFang_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[15px] whitespace-nowrap">請輸入</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
                <p className="font-['PingFang_HK:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#777] text-[16px] text-right whitespace-nowrap">其他部門</p>
                <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="部门">
                  <div aria-hidden="true" className="absolute border border-[#ededed] border-solid inset-0 pointer-events-none rounded-[3px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.02)]" />
                  <div className="flex flex-row items-center size-full">
                    <div className="content-stretch flex items-center justify-between px-[16px] py-[14px] relative w-full">
                      <p className="font-['PingFang_HK:Medium',sans-serif] leading-none not-italic relative shrink-0 text-[#111] text-[16px] text-right whitespace-nowrap">創新工程學院（FIE)</p>
                      <div className="content-stretch flex items-center justify-center overflow-clip px-[5px] py-[3px] relative shrink-0 size-[22px]" data-name="Frame">
                        <div className="flex h-[14px] items-center justify-center relative shrink-0 w-[10px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
                          <div className="-scale-y-100 flex-none rotate-90">
                            <div className="h-[10px] relative w-[14px]">
                              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 10">
                                <path d="M7 0L14 10H0L7 0Z" fill="var(--fill-0, #9B9B9B)" id="Polygon 1" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="Component 66">
                  <div aria-hidden="true" className="absolute border border-[#ededed] border-solid inset-0 pointer-events-none rounded-[3px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.02)]" />
                  <div className="flex flex-row items-center size-full">
                    <div className="content-stretch flex items-center justify-between px-[16px] py-[14px] relative w-full">
                      <p className="font-['PingFang_HK:Medium',sans-serif] leading-none not-italic relative shrink-0 text-[#111] text-[16px] text-right whitespace-nowrap">行政委員會 (UAC 2018-2019)</p>
                      <div className="content-stretch flex items-center justify-center overflow-clip px-[5px] py-[3px] relative shrink-0 size-[22px]" data-name="Frame">
                        <div className="flex h-[14px] items-center justify-center relative shrink-0 w-[10px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
                          <div className="-scale-y-100 flex-none rotate-90">
                            <div className="h-[10px] relative w-[14px]">
                              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 10">
                                <path d="M7 0L14 10H0L7 0Z" fill="var(--fill-0, #9B9B9B)" id="Polygon 1" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-white relative rounded-[3px] shrink-0 w-full" data-name="Component 67">
                  <div aria-hidden="true" className="absolute border border-[#ededed] border-solid inset-0 pointer-events-none rounded-[3px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.02)]" />
                  <div className="flex flex-row items-center size-full">
                    <div className="content-stretch flex items-center justify-between px-[16px] py-[14px] relative w-full">
                      <p className="font-['PingFang_HK:Medium',sans-serif] leading-none not-italic relative shrink-0 text-[#111] text-[16px] text-right whitespace-nowrap">大學校董會 (UC)</p>
                      <div className="content-stretch flex items-center justify-center overflow-clip px-[5px] py-[3px] relative shrink-0 size-[22px]" data-name="Frame">
                        <div className="flex h-[14px] items-center justify-center relative shrink-0 w-[10px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
                          <div className="-scale-y-100 flex-none rotate-90">
                            <div className="h-[10px] relative w-[14px]">
                              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 10">
                                <path d="M7 0L14 10H0L7 0Z" fill="var(--fill-0, #9B9B9B)" id="Polygon 1" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-[#f0f6ff] h-[50px] relative rounded-[3px] shrink-0 w-full" data-name="标题">
                  <div className="flex flex-row items-center size-full">
                    <div className="content-stretch flex items-center justify-between px-[16px] py-[14px] relative size-full">
                      <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
                        <div className="relative shrink-0 size-[16px]" data-name="Frame">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <g id="Frame">
                              <path d={svgPaths.p2a3ce100} id="Vector" stroke="var(--stroke-0, #365AA4)" strokeLinecap="round" strokeLinejoin="round" />
                            </g>
                          </svg>
                        </div>
                        <p className="font-['PingFang_HK:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#365aa4] text-[15px] whitespace-nowrap">添加部門</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute h-[968px] left-[1152px] overflow-x-clip overflow-y-auto top-[50px] w-[768px]">
      <Frame2 />
    </div>
  );
}

function Frame1() {
  return (
    <button className="-translate-y-1/2 absolute block cursor-pointer h-[47.529px] left-[1127px] top-[calc(50%-0.24px)] w-[50px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 47.5293">
        <g id="Frame 427319881">
          <rect fill="white" height="47.5293" width="50" />
          <path d={svgPaths.pb022980} fill="var(--fill-0, #365AA4)" id="å³é­2" />
        </g>
      </svg>
    </button>
  );
}

export default function Component() {
  return (
    <div className="relative size-full" data-name="統一數據-添加教職員用戶-抽屉" style={{ backgroundImage: "linear-gradient(90deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.7) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <div className="absolute bottom-0 h-[1080px] left-[1152px] pointer-events-none top-0">
        <Frame />
      </div>
      <Frame3 />
      <div className="absolute bottom-0 h-[1080px] left-[1152px] pointer-events-none">
        <div className="bg-white content-stretch flex flex-col items-center pointer-events-auto py-[12px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.12)] sticky top-0 w-[768px]" data-name="底部btn">
          <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full">
            <div className="content-stretch flex h-[38px] items-center justify-center px-[22px] relative rounded-[3px] shrink-0 w-[140px]" data-name="btn">
              <div aria-hidden="true" className="absolute border border-[#365aa4] border-solid inset-0 pointer-events-none rounded-[3px]" />
              <p className="font-['PingFang_HK:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#365aa4] text-[14px] whitespace-nowrap">取消</p>
            </div>
            <div className="bg-[#365aa4] content-stretch flex h-[38px] items-center justify-center px-[22px] relative rounded-[3px] shrink-0 w-[140px]" data-name="btn">
              <p className="font-['PingFang_HK:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">確定</p>
            </div>
          </div>
        </div>
      </div>
      <Frame1 />
    </div>
  );
}