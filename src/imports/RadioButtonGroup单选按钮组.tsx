function MasterRadioGroup() {
  return (
    <div className="basis-0 bg-[#e7e7e7] grow min-h-px min-w-px relative rounded-[2px] shrink-0" data-name=".master/radioGroup">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[4px] items-center justify-center px-[16px] py-[3px] relative w-full">
          <p className="leading-[22px] not-italic relative shrink-0 text-[14px] text-[rgba(0,0,0,0.6)] text-center text-nowrap whitespace-pre">选项</p>
        </div>
      </div>
    </div>
  );
}

function MasterRadioGroup1() {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[2px] shrink-0" data-name=".master/radioGroup">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[4px] items-center justify-center px-[16px] py-[3px] relative w-full">
          <p className="leading-[22px] not-italic relative shrink-0 text-[14px] text-[rgba(0,0,0,0.9)] text-center text-nowrap whitespace-pre">选项</p>
        </div>
      </div>
    </div>
  );
}

export default function RadioButtonGroup() {
  return (
    <div className="bg-[#e7e7e7] relative rounded-[3px] size-full" data-name="radioButton-Group 单选按钮组">
      <div className="size-full">
        <div className="box-border content-stretch flex gap-[4px] items-start p-[2px] relative size-full">
          <MasterRadioGroup />
          <MasterRadioGroup />
          <MasterRadioGroup1 />
          <MasterRadioGroup />
          <MasterRadioGroup />
          <MasterRadioGroup />
        </div>
      </div>
    </div>
  );
}