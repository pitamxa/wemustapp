import svgPaths from "./svg-bwpyca2xvi";

function Component() {
  return (
    <div className="absolute contents inset-[0_0.08%_92.48%_0.08%]" data-name="导航栏">
      <div className="absolute bg-[#17439d] inset-[0_0.08%_92.48%_0.08%]" data-name="矩形" />
    </div>
  );
}

function Component3() {
  return (
    <div className="absolute bottom-[0.17%] contents left-[0.08%] right-1/2 top-0" data-name="编组 3">
      <div className="absolute bg-[rgba(0,0,0,0.34)] bottom-[0.17%] left-[0.08%] right-1/2 top-0" data-name="矩形" />
    </div>
  );
}

function Component1() {
  return (
    <div className="absolute bottom-[0.17%] contents left-[0.08%] right-1/2 top-0" data-name="标题栏">
      <Component3 />
    </div>
  );
}

function Component2() {
  return (
    <div className="absolute inset-[87.77%_26.33%_6.27%_66.17%] overflow-clip" data-name="编组">
      <div className="absolute bg-white border border-[#17439d] border-solid inset-0 rounded-[3px]" data-name="BG" />
      <p className="-translate-x-1/2 absolute font-['PingFang_SC:Regular',sans-serif] leading-[20px] left-1/2 not-italic text-[#17439d] text-[16px] text-center top-[calc(50%-10px)] whitespace-nowrap">大按钮</p>
    </div>
  );
}

function Component5() {
  return (
    <div className="absolute inset-[87.77%_17.89%_6.27%_74.61%] overflow-clip" data-name="编组备份">
      <div className="absolute bg-[#17439d] inset-0 rounded-[3px]" data-name="BG" />
      <p className="-translate-x-1/2 absolute font-['PingFang_SC:Regular',sans-serif] leading-[20px] left-1/2 not-italic text-[16px] text-center text-white top-[calc(50%-10px)] whitespace-nowrap">大按钮</p>
    </div>
  );
}

function Component6() {
  return (
    <div className="absolute contents inset-[87.77%_17.89%_6.27%_66.17%]" data-name="编组 2备份 2">
      <Component2 />
      <Component5 />
    </div>
  );
}

export default function Component4() {
  return (
    <div className="relative size-full" data-name="编组 4">
      <div className="absolute bg-white border border-[#efefef] border-solid inset-0" data-name="矩形" />
      <Component />
      <div className="absolute inset-[19.44%_46.25%_80.41%_49.92%]" data-name="直线 3备份">
        <div className="absolute inset-[-238.68%_1.02%_-238.68%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48.5 5.7735">
            <path d={svgPaths.pbfea00} fill="var(--stroke-0, #B13F3F)" id="ç´çº¿ 3å¤ä»½" />
          </svg>
        </div>
      </div>
      <p className="absolute font-['PingFang_SC:Regular',sans-serif] leading-[normal] left-[calc(50%+8px)] not-italic text-[#b13f3f] text-[14px] top-[calc(50%-182px)] whitespace-nowrap">48px</p>
      <p className="absolute font-['PingFang_SC:Regular',sans-serif] leading-[normal] left-[calc(50%+215px)] not-italic text-[#b13f3f] text-[14px] top-[calc(50%-265px)] whitespace-nowrap">32px</p>
      <div className="absolute inset-[10.82%_46.25%_55.33%_53.67%]" data-name="直线 4备份">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 216">
          <path d="M0.5 0.5V215.5" id="ç´çº¿ 4å¤ä»½" stroke="var(--stroke-0, #B13F3F)" strokeLinecap="square" />
        </svg>
      </div>
      <p className="absolute font-['PingFang_SC:Regular',sans-serif] leading-[0] left-[calc(50%+117px)] not-italic text-[#555] text-[14px] top-[calc(50%-239px)] whitespace-nowrap">
        <span className="leading-[22px]">文字标题：</span>
        <span className="leading-[22px] text-[#222]">正文字色为一级文本色</span>
      </p>
      <div className="absolute inset-[12.7%_9.84%_87.15%_59.14%]" data-name="直线备份">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 397 1">
          <path d="M0.5 0.5H396.5" id="ç´çº¿å¤ä»½" stroke="var(--stroke-0, #B13F3F)" strokeLinecap="square" />
        </svg>
      </div>
      <div className="absolute bg-[rgba(177,63,63,0.1)] inset-[25.86%_24.22%_71%_59.14%]" data-name="矩形备份 3" />
      <p className="absolute font-['PingFang_SC:Regular',sans-serif] leading-[0] left-[calc(50%+47px)] not-italic text-[#555] text-[14px] top-[calc(50%-183px)] whitespace-nowrap">
        <span className="leading-[22px]">这是一个长文字标题：</span>
        <span className="leading-[22px] text-[#222]">正文字色为一级文本色</span>
      </p>
      <p className="absolute font-['PingFang_SC:Regular',sans-serif] leading-[0] left-[calc(50%+145px)] not-italic text-[#555] text-[14px] top-[calc(50%-211px)] whitespace-nowrap">
        <span className="leading-[22px]">文字：</span>
        <span className="leading-[22px] text-[#222]">正文字色为一级文本色</span>
      </p>
      <p className="absolute font-['PingFang_SC:Regular',sans-serif] leading-[0] left-[calc(50%+117px)] not-italic text-[#555] text-[14px] top-[calc(50%-155px)] whitespace-nowrap">
        <span className="leading-[22px]">文字标题：</span>
        <span className="leading-[22px] text-[#222]">正文字色为一级文本色</span>
      </p>
      <p className="absolute font-['PingFang_SC:Regular',sans-serif] leading-[normal] left-[calc(50%+397px)] not-italic text-[#b13f3f] text-[14px] top-[calc(50%-154px)] whitespace-nowrap">文字行高为22px,文字之间的间距为6px</p>
      <div className="absolute inset-[27.43%_19.84%_72.41%_75.78%]" data-name="直线 2备份">
        <div className="absolute inset-[-238.68%_0.89%_-238.68%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 55.5 5.7735">
            <path d={svgPaths.p1fa4da00} fill="var(--stroke-0, #B13F3F)" id="ç´çº¿ 2å¤ä»½" />
          </svg>
        </div>
      </div>
      <p className="absolute font-['PingFang_SC:Semibold',sans-serif] leading-[normal] left-[calc(50%+283px)] not-italic text-[16px] text-white top-[calc(50%-306px)] whitespace-nowrap">一级标题</p>
      <div className="absolute inset-[7.6%_33.83%_87.38%_66.09%]" data-name="直线 12备份">
        <div className="absolute inset-[-1.56%_-238.68%_0_-238.68%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.7735 32.5">
            <path d={svgPaths.p1aa19e00} fill="var(--stroke-0, #B13F3F)" id="ç´çº¿ 12å¤ä»½" />
          </svg>
        </div>
      </div>
      <Component1 />
      <p className="absolute font-['PingFang_SC:Semibold',sans-serif] leading-[normal] left-[calc(50%-394px)] not-italic text-[18px] text-white top-[calc(50%-136px)] whitespace-nowrap">遮罩透明度60%</p>
      <p className="absolute font-['PingFang_SC:Semibold',sans-serif] leading-[normal] left-[calc(50%-557px)] not-italic text-[18px] text-white top-[calc(50%+38px)] whitespace-nowrap">抽屉弹窗的宽度为1440屏幕的一半</p>
      <div className="absolute inset-[57.84%_53.05%_42.01%_30.16%]" data-name="直线 11备份">
        <div className="absolute inset-[-238.68%_0_-238.68%_0.23%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 214.5 5.7735">
            <path d={svgPaths.p12318b80} fill="var(--stroke-0, white)" id="ç´çº¿ 11å¤ä»½" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[28.84%_27.42%_63.48%_72.5%]" data-name="直线 13备份">
        <div className="absolute inset-[0_-238.68%_1.02%_-238.68%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.7735 48.5">
            <path d={svgPaths.p10cda780} fill="var(--stroke-0, #B13F3F)" id="ç´çº¿ 13å¤ä»½" />
          </svg>
        </div>
      </div>
      <p className="-translate-x-1/2 absolute font-['PingFang_SC:Regular',sans-serif] leading-[normal] left-[calc(50%+310.5px)] not-italic text-[#b13f3f] text-[12px] text-center top-[calc(50%-121px)] whitespace-nowrap">48px</p>
      <Component6 />
    </div>
  );
}