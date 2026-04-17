# Pima 组件库 TypeScript 使用指南

本文档介绍如何在项目中使用 Pima 组件库的 TypeScript 类型系统。

## 📦 类型导出

所有组件和类型都可以从 `/components` 统一导入：

```tsx
import { 
  PimaSelector, 
  PimaRadio,
  PimaSwitch,
  type PimaSelectorOption,
  type PimaRadioOption,
  type ComponentSize,
  type ValidationVariant 
} from "./components";
```

## 🎯 基础类型

### ComponentSize
组件尺寸类型：
```tsx
type ComponentSize = "sm" | "default" | "lg";
```

### ValidationVariant
验证状态类型：
```tsx
type ValidationVariant = "default" | "error" | "success";
```

### BaseOption
基础选项接口：
```tsx
interface BaseOption {
  value: string;
  label: string;
  disabled?: boolean;
  description?: string;
}
```

## 📋 组件类型

### PimaSelector

```tsx
import { PimaSelector } from "./components";
import type { PimaSelectorOption, PimaSelectorProps } from "./components";

// 定义选项
const options: PimaSelectorOption[] = [
  { value: "1", label: "选项一" },
  { value: "2", label: "选项二", description: "这是描述" },
  { value: "3", label: "选项三", disabled: true },
];

// 使用组件
function MyComponent() {
  const [value, setValue] = useState<string>("");
  
  return (
    <PimaSelector
      label="请选择"
      options={options}
      value={value}
      onValueChange={setValue}
      size="default"
      required
    />
  );
}
```

### PimaRadio

```tsx
import { PimaRadio } from "./components";
import type { PimaRadioOption, PimaRadioProps, RadioStyle } from "./components";

// 定义选项
const options: PimaRadioOption[] = [
  { value: "1", label: "选项一" },
  { value: "2", label: "选项二", description: "这是描述" },
];

// 使用组件
function MyComponent() {
  const [value, setValue] = useState<string>("");
  const style: RadioStyle = "card"; // "default" | "card" | "button"
  
  return (
    <PimaRadio
      label="请选择"
      options={options}
      value={value}
      onValueChange={setValue}
      radioStyle={style}
      orientation="horizontal"
    />
  );
}
```

### PimaSwitch

```tsx
import { PimaSwitch } from "./components";
import type { PimaSwitchProps } from "./components";

// 使用组件
function MyComponent() {
  const [enabled, setEnabled] = useState<boolean>(false);
  
  return (
    <PimaSwitch
      label="通知推送"
      checked={enabled}
      onCheckedChange={setEnabled}
      checkedText="已启用"
      uncheckedText="已禁用"
      size="default"
      rounded={false} // 默认方形，设置为 true 则为圆角
      helperText="控制是否接收通知"
    />
  );
}
```

**圆角样式示例：**

```tsx
// 方形样式（默认，符合设计系统）
<PimaSwitch
  label="方形开关"
  checked={enabled}
  onCheckedChange={setEnabled}
  rounded={false}
/>

// 圆角样式（现代化设计）
<PimaSwitch
  label="圆角开关"
  checked={enabled}
  onCheckedChange={setEnabled}
  rounded={true}
/>
```

## 🎣 Hooks

### useFormField

表单字段管理 Hook，提供完整的类型支持：

```tsx
import { useFormField } from "./hooks";
import { PimaSelector } from "./components";

function MyForm() {
  const cityField = useFormField("", {
    required: { message: "请选择城市" },
    validate: (value) => {
      if (value === "invalid") {
        return "无效的选择";
      }
      return true;
    }
  });

  return (
    <PimaSelector
      label="选择城市"
      options={cities}
      value={cityField.value as string}
      onValueChange={cityField.setValue}
      error={cityField.error}
      helperText={cityField.errorMessage}
      required
    />
  );
}
```

**useFormField 返回类型：**
```tsx
interface UseFormFieldReturn {
  value: string | string[];
  error: boolean;
  errorMessage?: string;
  touched: boolean;
  dirty: boolean;
  setValue: (value: string | string[]) => void;
  setError: (error: boolean, message?: string) => void;
  setTouched: (touched: boolean) => void;
  reset: () => void;
  validate: () => boolean;
}
```

### useTheme

主题管理 Hook：

```tsx
import { useTheme } from "./hooks";
import type { ThemeMode } from "./components";

function App() {
  const { theme, config, setTheme, toggleTheme } = useTheme("teacher");
  
  return (
    <div className={theme === "student" ? "theme-student" : ""}>
      <button onClick={toggleTheme}>
        当前主题: {theme === "teacher" ? "教师" : "学生"}
      </button>
      <p>主色调: {config.primaryColor}</p>
    </div>
  );
}
```

**useTheme 返回类型：**
```tsx
interface UseThemeReturn {
  theme: ThemeMode; // "teacher" | "student"
  config: ThemeConfig;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}
```

## 📝 表单验证

### ValidationRule 类型

```tsx
interface ValidationRule {
  required?: boolean | { message: string };
  minLength?: number | { value: number; message: string };
  maxLength?: number | { value: number; message: string };
  pattern?: RegExp | { value: RegExp; message: string };
  validate?: (value: any) => boolean | string;
}
```

### 使用示例

```tsx
import { useFormField } from "./hooks";

function LoginForm() {
  const email = useFormField("", {
    required: { message: "邮箱必填" },
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "邮箱格式不正确"
    }
  });

  const password = useFormField("", {
    required: true,
    minLength: { value: 6, message: "密码至少6位" },
    maxLength: { value: 20, message: "密码最多20位" }
  });

  const handleSubmit = () => {
    if (email.validate() && password.validate()) {
      // 提交表单
    }
  };

  return (
    <form>
      <PimaInput
        label="邮箱"
        value={email.value}
        onChange={email.setValue}
        error={email.error}
        helperText={email.errorMessage}
      />
      <button onClick={handleSubmit}>提交</button>
    </form>
  );
}
```

## 🎨 主题配置

### ThemeConfig 类型

```tsx
interface ThemeConfig {
  mode: ThemeMode; // "teacher" | "student"
  primaryColor: string;
  borderRadius: number; // 当前为 0
}
```

### 获取主题配置

```tsx
const { config } = useTheme();

console.log(config.mode); // "teacher" 或 "student"
console.log(config.primaryColor); // "#365AA4" 或 "#4CAF4B"
console.log(config.borderRadius); // 0
```

## 💡 高级用法

### 自定义组件 Props 扩展

```tsx
import type { PimaSelectorProps } from "./components";

interface CustomSelectorProps extends PimaSelectorProps {
  onBlur?: () => void;
  customProp?: string;
}

function CustomSelector({ onBlur, customProp, ...props }: CustomSelectorProps) {
  return (
    <div onBlur={onBlur}>
      <PimaSelector {...props} />
      {customProp && <span>{customProp}</span>}
    </div>
  );
}
```

### 类型守卫

```tsx
import type { ValidationVariant } from "./components";

function isErrorVariant(variant: ValidationVariant): variant is "error" {
  return variant === "error";
}

function MyComponent({ variant }: { variant: ValidationVariant }) {
  if (isErrorVariant(variant)) {
    // TypeScript 知道这里 variant 是 "error"
    console.log("显示错误状态");
  }
}
```

### 泛型工具类型

```tsx
import type { ValueChangeHandler } from "./components";

// 创建一个通用的值变更处理器
const createHandler = <T extends string | string[]>(
  setState: (value: T) => void
): ValueChangeHandler<T> => {
  return (value: T) => {
    console.log("值变更:", value);
    setState(value);
  };
};

// 使用
const [value, setValue] = useState<string>("");
const handler = createHandler(setValue);
```

## 📚 完整类型列表

所有可用的类型都导出在 `/types/pima-components.ts` 中：

- `ComponentSize` - 组件尺寸
- `ValidationVariant` - 验证状态
- `BaseOption` - 基础选项
- `BaseFormProps` - 基础表单组件 Props
- `PimaSelectorOption` - Selector 选项
- `PimaSelectorProps` - Selector Props
- `RadioOrientation` - Radio 排列方向
- `RadioStyle` - Radio 样式
- `PimaRadioOption` - Radio 选项
- `PimaRadioProps` - Radio Props
- `ValueChangeHandler` - 值变更处理器
- `FormFieldState` - 表单字段状态
- `ValidationRule` - 验证规则
- `ThemeMode` - 主题模式
- `ThemeConfig` - 主题配置

## 🔧 类型检查

确保你的 `tsconfig.json` 配置正确：

```json
{
  "compilerOptions": {
    "strict": true,
    "jsx": "react-jsx",
    "module": "ESNext",
    "target": "ES2020",
    "moduleResolution": "bundler"
  }
}
```

## ✅ 最佳实践

1. **始终为组件 Props 添加类型**
   ```tsx
   // ✅ 好
   const options: PimaSelectorOption[] = [...];
   
   // ❌ 不好
   const options = [...];
   ```

2. **使用类型导入而非值导入**
   ```tsx
   // ✅ 好
   import type { PimaSelectorProps } from "./components";
   
   // ❌ 不必要（如果只用于类型）
   import { PimaSelectorProps } from "./components";
   ```

3. **为 useState 指定类型**
   ```tsx
   // ✅ 好
   const [value, setValue] = useState<string>("");
   
   // ⚠️ 可能导致类型推断问题
   const [value, setValue] = useState("");
   ```

4. **利用类型推断**
   ```tsx
   // TypeScript 能自动推断返回类型
   const field = useFormField(""); // 自动推断为 UseFormFieldReturn
   ```