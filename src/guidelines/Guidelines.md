{
  "version": "1.1.0",
  "metadata": {
    "componentLibraryRules": {
      "sectionOrder": {
        "rule": "每次新增组件 Section 时，按以下流程操作：①先根据组件性质确定其归属分类（通用 General / 数据录入 Data Entry / 数据展示 Data Display / 反馈 Feedback / 导航 Navigation）；②在该分类内按英文名字母序（A-Z）插入到正确位置；③同步更新两处：(a) App.tsx 中 `navGroups` 数组——在对应分类的 `items` 中按字母序插入 `{ id: \"section-xxx\", label: \"Xxx 中文名\" }`，(b) App.tsx 中对应 section `<div>` 的 CSS `order` 值；④该位置之后的所有 Section（包括后续分类中的所有条目）的 `order` 值必须同步加 1；⑤CSS `order` 值与 AnchorNav 导航位置严格对应（从 1 开始连续编号，header 为 0），features-section 始终保持最大 order 值；⑥更新本文件 `currentNavOrder` 列表。",
        "categories": [
          { "name": "通用 General", "description": "基础通用组件，如按钮、分割线等" },
          { "name": "数据录入 Data Entry", "description": "表单与用户输入类组件，如输入框、选择器、开关等" },
          { "name": "数据展示 Data Display", "description": "数据展示与可视化组件，如卡片、表格、图表等" },
          { "name": "反馈 Feedback", "description": "用户反馈与状态提示组件，如对话框、消息、加载等" },
          { "name": "导航 Navigation", "description": "页面导航与路由类组件，如菜单、分页等" }
        ],
        "currentNavOrder": [
          "--- 通用 General ---",
          "1: Button 按钮 (section-button)",
          "2: Divider 分割线 (section-divider)",
          "--- 数据录入 Data Entry ---",
          "3: Checkbox 复选 (section-checkbox)",
          "4: DatePicker 日期 (section-datepicker)",
          "5: Form 表单 (section-form)",
          "6: Input 输入框 (section-input)",
          "7: InputNumber 数字输入 (section-input-number)",
          "8: Radio 单选 (section-radio)",
          "9: Search 搜索 (section-search)",
          "10: Selector 选择器 (section-selector)",
          "11: Switch 开关 (section-switch)",
          "12: Textarea 文本域 (section-textarea)",
          "13: TimePicker 时间 (section-timepicker)",
          "14: TreeSelector 树选择 (section-tree-selector)",
          "15: Upload 上传 (section-upload)",
          "--- 数据展示 Data Display ---",
          "16: Badge 徽标数 (section-badge)",
          "17: Card 卡片 (section-card)",
          "18: Charts 图表 (section-charts)",
          "19: Collapse 折叠 (section-collapse)",
          "20: Popover 气泡卡片 (section-popover)",
          "21: Table 表格 (section-table)",
          "22: Tabs 标签页 (section-tabs)",
          "23: Tag 标签 (section-tag)",
          "24: Timeline 时间轴 (section-timeline)",
          "25: Tooltip 提示 (section-tooltip)",
          "--- 反馈 Feedback ---",
          "26: Drawer 抽屉 (section-drawer)",
          "27: Loading 加载 (section-loading)",
          "28: Message 消息 (section-message)",
          "29: Modal 对话框 (section-modal)",
          "30: Notification 通知 (section-notification)",
          "31: Progress 进度 (section-progress)",
          "--- 导航 Navigation ---",
          "33: Anchor 锚点 (section-anchor)",
          "34: Breadcrumb 面包屑 (section-breadcrumb)",
          "35: Menu 菜单 (section-menu)",
          "36: Pagination 分页 (section-pagination)"
        ],
        "specialOrders": {
          "app-header": 0,
          "features-section": 37
        }
      }
    }
  },
  "collections": [
    {
      "name": "tokens",
      "modes": [
        {
          "name": "WM-T",
          "variables": [
            {
              "name": "Brand/50",
              "type": "color",
              "isAlias": false,
              "value": "#315295"
            },
            {
              "name": "Brand/100",
              "type": "color",
              "isAlias": false,
              "value": "#365AA4"
            },
            {
              "name": "Brand/200",
              "type": "color",
              "isAlias": false,
              "value": "#5E7BB6"
            },
            {
              "name": "Brand/300",
              "type": "color",
              "isAlias": false,
              "value": "#728BBF"
            },
            {
              "name": "Brand/400",
              "type": "color",
              "isAlias": false,
              "value": "#869CC8"
            },
            {
              "name": "Brand/500",
              "type": "color",
              "isAlias": false,
              "value": "#9AACD1"
            },
            {
              "name": "Brand/600",
              "type": "color",
              "isAlias": false,
              "value": "#AFBDDB"
            },
            {
              "name": "Brand/700",
              "type": "color",
              "isAlias": false,
              "value": "#E6EEFF"
            },
            {
              "name": "primary/active",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "tokens",
                "name": "Brand/50"
              }
            },
            {
              "name": "status/success/text",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "green/100"
              }
            },
            {
              "name": "primary/default",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "tokens",
                "name": "Brand/100"
              }
            },
            {
              "name": "status/success/hover",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "green/200"
              }
            },
            {
              "name": "status/error/text",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "red/100"
              }
            },
            {
              "name": "primary/hover",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "tokens",
                "name": "Brand/200"
              }
            },
            {
              "name": "primary/Strong Border",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "tokens",
                "name": "Brand/300"
              }
            },
            {
              "name": "primary/Muted Border",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "tokens",
                "name": "Brand/400"
              }
            },
            {
              "name": "primary/disabled",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "tokens",
                "name": "Brand/500"
              }
            },
            {
              "name": "primary/Bg hover",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "tokens",
                "name": "Brand/600"
              }
            },
            {
              "name": "primary/Bg",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "tokens",
                "name": "Brand/700"
              }
            },
            {
              "name": "status/error/hover",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "red/200"
              }
            },
            {
              "name": "status/success/border",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "green/300"
              }
            },
            {
              "name": "status/error/border",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "red/300"
              }
            },
            {
              "name": "status/success/bg",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "green/800"
              }
            },
            {
              "name": "status/error/bg",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "red/800"
              }
            },
            {
              "name": "Border/base",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/400"
              }
            },
            {
              "name": "Border/split",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/500"
              }
            },
            {
              "name": "Border/focus",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "tokens",
                "name": "primary/active"
              }
            },
            {
              "name": "status/warning/text",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "orange/100"
              }
            },
            {
              "name": "status/warning/hover",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "orange/200"
              }
            },
            {
              "name": "status/warning/border",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "orange/300"
              }
            },
            {
              "name": "Border/error",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "red/200"
              }
            },
            {
              "name": "status/warning/bg",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "orange/800"
              }
            },
            {
              "name": "text/primary",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/100"
              }
            },
            {
              "name": "text/secondary",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/200"
              }
            },
            {
              "name": "text/tertiary",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/300"
              }
            },
            {
              "name": "text/placeholder",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/400"
              }
            },
            {
              "name": "text/disabled",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/500"
              }
            },
            {
              "name": "mask/default",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "Alpha/100"
              }
            },
            {
              "name": "shadow/main",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "Alpha/200"
              }
            },
            {
              "name": "shadow/secondary",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "Alpha/300"
              }
            },
            {
              "name": "fill/main",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/600"
              }
            },
            {
              "name": "fill/Secondary",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/700"
              }
            },
            {
              "name": "fill/Tertiary",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/800"
              }
            },
            {
              "name": "fill/Quaternary",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/900"
              }
            }
          ]
        },
        {
          "name": "WM-S",
          "variables": [
            {
              "name": "Brand/50",
              "type": "color",
              "isAlias": false,
              "value": "#37A136"
            },
            {
              "name": "Brand/100",
              "type": "color",
              "isAlias": false,
              "value": "#4FAD4E"
            },
            {
              "name": "Brand/200",
              "type": "color",
              "isAlias": false,
              "value": "#72BD71"
            },
            {
              "name": "Brand/300",
              "type": "color",
              "isAlias": false,
              "value": "#A7D6A6"
            },
            {
              "name": "Brand/400",
              "type": "color",
              "isAlias": false,
              "value": "#B9DEB8"
            },
            {
              "name": "Brand/500",
              "type": "color",
              "isAlias": false,
              "value": "#CAE6CA"
            },
            {
              "name": "Brand/600",
              "type": "color",
              "isAlias": false,
              "value": "#EDF7ED"
            },
            {
              "name": "Brand/700",
              "type": "color",
              "isAlias": false,
              "value": "#F6FBF6"
            },
            {
              "name": "primary/active",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "tokens",
                "name": "Brand/50"
              }
            },
            {
              "name": "status/success/text",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "green/100"
              }
            },
            {
              "name": "primary/default",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "tokens",
                "name": "Brand/100"
              }
            },
            {
              "name": "status/success/hover",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "green/200"
              }
            },
            {
              "name": "status/error/text",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "red/100"
              }
            },
            {
              "name": "primary/hover",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "tokens",
                "name": "Brand/200"
              }
            },
            {
              "name": "primary/Strong Border",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "tokens",
                "name": "Brand/300"
              }
            },
            {
              "name": "primary/Muted Border",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "tokens",
                "name": "Brand/400"
              }
            },
            {
              "name": "primary/disabled",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "tokens",
                "name": "Brand/500"
              }
            },
            {
              "name": "primary/Bg hover",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "tokens",
                "name": "Brand/600"
              }
            },
            {
              "name": "primary/Bg",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "tokens",
                "name": "Brand/700"
              }
            },
            {
              "name": "status/error/hover",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "red/200"
              }
            },
            {
              "name": "status/success/border",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "green/300"
              }
            },
            {
              "name": "status/error/border",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "red/300"
              }
            },
            {
              "name": "status/success/bg",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "green/800"
              }
            },
            {
              "name": "status/error/bg",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "red/800"
              }
            },
            {
              "name": "Border/base",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/400"
              }
            },
            {
              "name": "Border/split",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/500"
              }
            },
            {
              "name": "Border/focus",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "tokens",
                "name": "primary/active"
              }
            },
            {
              "name": "status/warning/text",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "orange/100"
              }
            },
            {
              "name": "status/warning/hover",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "orange/200"
              }
            },
            {
              "name": "status/warning/border",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "orange/300"
              }
            },
            {
              "name": "Border/error",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "red/200"
              }
            },
            {
              "name": "status/warning/bg",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "orange/800"
              }
            },
            {
              "name": "text/primary",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/100"
              }
            },
            {
              "name": "text/secondary",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/200"
              }
            },
            {
              "name": "text/tertiary",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/300"
              }
            },
            {
              "name": "text/placeholder",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/400"
              }
            },
            {
              "name": "text/disabled",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/500"
              }
            },
            {
              "name": "mask/default",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "Alpha/100"
              }
            },
            {
              "name": "shadow/main",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "Alpha/200"
              }
            },
            {
              "name": "shadow/secondary",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "Alpha/300"
              }
            },
            {
              "name": "fill/main",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/600"
              }
            },
            {
              "name": "fill/Secondary",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/700"
              }
            },
            {
              "name": "fill/Tertiary",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/800"
              }
            },
            {
              "name": "fill/Quaternary",
              "type": "color",
              "isAlias": true,
              "value": {
                "collection": "color",
                "name": "neutral/900"
              }
            }
          ]
        }
      ]
    },
    {
      "name": "color",
      "modes": [
        {
          "name": "Mode 1",
          "variables": [
            {
              "name": "blue/100",
              "type": "color",
              "isAlias": false,
              "value": "#1C2755"
            },
            {
              "name": "blue/200",
              "type": "color",
              "isAlias": false,
              "value": "#203175"
            },
            {
              "name": "blue/300",
              "type": "color",
              "isAlias": false,
              "value": "#263EA0"
            },
            {
              "name": "blue/400",
              "type": "color",
              "isAlias": false,
              "value": "#2B4ACB"
            },
            {
              "name": "blue/500",
              "type": "color",
              "isAlias": false,
              "value": "#5273E0"
            },
            {
              "name": "blue/600",
              "type": "color",
              "isAlias": false,
              "value": "#7F9EF3"
            },
            {
              "name": "blue/700",
              "type": "color",
              "isAlias": false,
              "value": "#A8C1F8"
            },
            {
              "name": "purple/100",
              "type": "color",
              "isAlias": false,
              "value": "#6E11B0"
            },
            {
              "name": "blue/800",
              "type": "color",
              "isAlias": false,
              "value": "#D2E0FA"
            },
            {
              "name": "purple/200",
              "type": "color",
              "isAlias": false,
              "value": "#8200DB"
            },
            {
              "name": "purple/300",
              "type": "color",
              "isAlias": false,
              "value": "#7F22FE"
            },
            {
              "name": "purple/400",
              "type": "color",
              "isAlias": false,
              "value": "#8E51FF"
            },
            {
              "name": "purple/500",
              "type": "color",
              "isAlias": false,
              "value": "#A684FF"
            },
            {
              "name": "purple/600",
              "type": "color",
              "isAlias": false,
              "value": "#C4B4FF"
            },
            {
              "name": "purple/700",
              "type": "color",
              "isAlias": false,
              "value": "#DDD6FF"
            },
            {
              "name": "purple/800",
              "type": "color",
              "isAlias": false,
              "value": "#F3E8FF"
            },
            {
              "name": "purple/900",
              "type": "color",
              "isAlias": false,
              "value": "#FAF5FF"
            },
            {
              "name": "green/100",
              "type": "color",
              "isAlias": false,
              "value": "#009A29"
            },
            {
              "name": "red/100",
              "type": "color",
              "isAlias": false,
              "value": "#CB2634"
            },
            {
              "name": "red/200",
              "type": "color",
              "isAlias": false,
              "value": "#F53F3F"
            },
            {
              "name": "red/300",
              "type": "color",
              "isAlias": false,
              "value": "#F76560"
            },
            {
              "name": "red/400",
              "type": "color",
              "isAlias": false,
              "value": "#F98981"
            },
            {
              "name": "red/500",
              "type": "color",
              "isAlias": false,
              "value": "#FBACA3"
            },
            {
              "name": "red/600",
              "type": "color",
              "isAlias": false,
              "value": "#FDCDC5"
            },
            {
              "name": "red/700",
              "type": "color",
              "isAlias": false,
              "value": "#FFECE8"
            },
            {
              "name": "red/800",
              "type": "color",
              "isAlias": false,
              "value": "#FFF1F2"
            },
            {
              "name": "orange/100",
              "type": "color",
              "isAlias": false,
              "value": "#D25F00"
            },
            {
              "name": "orange/200",
              "type": "color",
              "isAlias": false,
              "value": "#FF7D00"
            },
            {
              "name": "orange/300",
              "type": "color",
              "isAlias": false,
              "value": "#FF9A2E"
            },
            {
              "name": "orange/400",
              "type": "color",
              "isAlias": false,
              "value": "#FFB65D"
            },
            {
              "name": "orange/500",
              "type": "color",
              "isAlias": false,
              "value": "#FFCF8B"
            },
            {
              "name": "orange/600",
              "type": "color",
              "isAlias": false,
              "value": "#FFE4BA"
            },
            {
              "name": "orange/700",
              "type": "color",
              "isAlias": false,
              "value": "#FFF7E8"
            },
            {
              "name": "orange/800",
              "type": "color",
              "isAlias": false,
              "value": "#FFF7ED"
            },
            {
              "name": "green/200",
              "type": "color",
              "isAlias": false,
              "value": "#00B42A"
            },
            {
              "name": "green/300",
              "type": "color",
              "isAlias": false,
              "value": "#23C343"
            },
            {
              "name": "green/400",
              "type": "color",
              "isAlias": false,
              "value": "#4CD263"
            },
            {
              "name": "green/500",
              "type": "color",
              "isAlias": false,
              "value": "#7BE188"
            },
            {
              "name": "green/600",
              "type": "color",
              "isAlias": false,
              "value": "#AFF0B5"
            },
            {
              "name": "green/700",
              "type": "color",
              "isAlias": false,
              "value": "#E8FFEA"
            },
            {
              "name": "green/800",
              "type": "color",
              "isAlias": false,
              "value": "#F0FDF4"
            },
            {
              "name": "Alpha/100",
              "type": "color",
              "isAlias": false,
              "value": "#11111199"
            },
            {
              "name": "Alpha/200",
              "type": "color",
              "isAlias": false,
              "value": "#11111129"
            },
            {
              "name": "Alpha/300",
              "type": "color",
              "isAlias": false,
              "value": "#11111114"
            },
            {
              "name": "neutral/100",
              "type": "color",
              "isAlias": false,
              "value": "#111111"
            },
            {
              "name": "neutral/200",
              "type": "color",
              "isAlias": false,
              "value": "#444444"
            },
            {
              "name": "neutral/300",
              "type": "color",
              "isAlias": false,
              "value": "#777777"
            },
            {
              "name": "neutral/400",
              "type": "color",
              "isAlias": false,
              "value": "#B9B9B9"
            },
            {
              "name": "neutral/500",
              "type": "color",
              "isAlias": false,
              "value": "#DDDDDD"
            },
            {
              "name": "neutral/600",
              "type": "color",
              "isAlias": false,
              "value": "#EEEEEE"
            },
            {
              "name": "neutral/700",
              "type": "color",
              "isAlias": false,
              "value": "#F2F3F4"
            },
            {
              "name": "neutral/800",
              "type": "color",
              "isAlias": false,
              "value": "#F5F5F5"
            },
            {
              "name": "neutral/900",
              "type": "color",
              "isAlias": false,
              "value": "#FAFAFA"
            }
          ]
        }
      ]
    },
    {
      "name": "number",
      "modes": [
        {
          "name": "Mode 1",
          "variables": [
            {
              "name": "fontsize/30",
              "type": "number",
              "isAlias": false,
              "value": 30
            },
            {
              "name": "fontsize/24",
              "type": "number",
              "isAlias": false,
              "value": 24
            },
            {
              "name": "fontsize/22",
              "type": "number",
              "isAlias": false,
              "value": 22
            },
            {
              "name": "fontsize/20",
              "type": "number",
              "isAlias": false,
              "value": 20
            },
            {
              "name": "fontsize/18",
              "type": "number",
              "isAlias": false,
              "value": 18
            },
            {
              "name": "fontsize/16",
              "type": "number",
              "isAlias": false,
              "value": 16
            },
            {
              "name": "fontsize/15",
              "type": "number",
              "isAlias": false,
              "value": 15
            },
            {
              "name": "fontsize/14",
              "type": "number",
              "isAlias": false,
              "value": 14
            },
            {
              "name": "fontsize/12",
              "type": "number",
              "isAlias": false,
              "value": 12
            },
            {
              "name": "lineHeight/38",
              "type": "number",
              "isAlias": false,
              "value": 38
            },
            {
              "name": "lineHeight/32",
              "type": "number",
              "isAlias": false,
              "value": 32
            },
            {
              "name": "lineHeight/30",
              "type": "number",
              "isAlias": false,
              "value": 30
            },
            {
              "name": "lineHeight/28",
              "type": "number",
              "isAlias": false,
              "value": 28
            },
            {
              "name": "lineHeight/26",
              "type": "number",
              "isAlias": false,
              "value": 26
            },
            {
              "name": "lineHeight/24",
              "type": "number",
              "isAlias": false,
              "value": 24
            },
            {
              "name": "lineHeight/23",
              "type": "number",
              "isAlias": false,
              "value": 23
            },
            {
              "name": "lineHeight/22",
              "type": "number",
              "isAlias": false,
              "value": 22
            },
            {
              "name": "lineHeight/20",
              "type": "number",
              "isAlias": false,
              "value": 20
            },
            {
              "name": "radius/0",
              "type": "number",
              "isAlias": false,
              "value": 0
            },
            {
              "name": "radius/2",
              "type": "number",
              "isAlias": false,
              "value": 2
            },
            {
              "name": "radius/3",
              "type": "number",
              "isAlias": false,
              "value": 3
            },
            {
              "name": "radius/4",
              "type": "number",
              "isAlias": false,
              "value": 4
            },
            {
              "name": "radius/6",
              "type": "number",
              "isAlias": false,
              "value": 6
            },
            {
              "name": "radius/8",
              "type": "number",
              "isAlias": false,
              "value": 8
            },
            {
              "name": "radius/12",
              "type": "number",
              "isAlias": false,
              "value": 12
            },
            {
              "name": "radius/16",
              "type": "number",
              "isAlias": false,
              "value": 16
            }
          ]
        }
      ]
    }
  ]
}