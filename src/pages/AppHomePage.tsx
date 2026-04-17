import React from "react";
import {
  Bell,
  BookOpen,
  CalendarDays,
  ChevronRight,
  ClipboardList,
  CreditCard,
  FileText,
  MapPin,
  MessageCircle,
  Plus,
  QrCode,
  Search,
  Sparkles,
  UserRound,
  Wallet,
} from "lucide-react";
import topAppOpenIcon from "../assets/icons/apps-top/1.png";
import topAppPayIcon from "../assets/icons/apps-top/2.png";
import topAppAttendanceIcon from "../assets/icons/apps-top/3.png";
import topAppBusIcon from "../assets/icons/apps-top/4.png";
import footerHomeIcon from "../assets/icons/footer/1.png";
import footerInboxIcon from "../assets/icons/footer/2.png";
import footerContactsIcon from "../assets/icons/footer/3.png";
import footerProfileIcon from "../assets/icons/footer/4.png";
import footerAvatarIcon from "../assets/icons/footer/avatar.png";
import newsImage1 from "../assets/images/news/1.png";
import newsImage2 from "../assets/images/news/2.png";
import newsImage3 from "../assets/images/news/3.png";
import bottomAppAttendanceIcon from "../assets/icons/apps-bottom/1.png";
import bottomAppWalletIcon from "../assets/icons/apps-bottom/2.png";
import bottomAppDoorIcon from "../assets/icons/apps-bottom/3.png";
import bottomAppSeatIcon from "../assets/icons/apps-bottom/4.png";
import bottomAppGptIcon from "../assets/icons/apps-bottom/5.png";
import bottomAppMeetingIcon from "../assets/icons/apps-bottom/6.png";
import bottomAppScheduleIcon from "../assets/icons/apps-bottom/7.png";
import bottomAppMoreIcon from "../assets/icons/apps-bottom/8.png";
import "../styles/globals.css";
import "../styles/app-home-page.css";

const newsMetaViewIcon = "https://www.figma.com/api/mcp/asset/7e6fc230-4e7e-43ca-a417-86dbccf92416";

type AppHomePageProps = {
  onOpenSeatReservation?: () => void;
};

type AppItem = {
  key: string;
  label: string;
  icon: React.ReactNode;
  tone: "blue" | "green" | "teal" | "orange" | "indigo" | "cyan";
  onClick?: () => void;
};

function AppIcon({ label, icon, tone, onClick }: AppItem) {
  return (
    <button type="button" className="wm-home__app-item" onClick={onClick}>
      <span className={`wm-home__app-glyph wm-home__app-glyph--${tone}`}>{icon}</span>
      <span className="wm-home__app-text">{label}</span>
    </button>
  );
}

function NewsMeta({ date, views }: { date: string; views: string }) {
  return (
    <div className="wm-home__news-meta">
      <span>{date}</span>
      <span className="wm-home__news-meta-divider" />
      <span className="wm-home__news-meta-views">
        <img src={newsMetaViewIcon} alt="" className="wm-home__news-meta-icon" />
        <span>{views}</span>
      </span>
    </div>
  );
}

export default function AppHomePage({ onOpenSeatReservation }: AppHomePageProps) {
  const topApps: AppItem[] = [
    {
      key: "open",
      label: "開門",
      icon: <img src={topAppOpenIcon} alt="" className="wm-home__app-icon-image" />,
      tone: "blue",
    },
    {
      key: "pay",
      label: "付款碼",
      icon: <img src={topAppPayIcon} alt="" className="wm-home__app-icon-image" />,
      tone: "green",
    },
    {
      key: "attendance",
      label: "考勤",
      icon: <img src={topAppAttendanceIcon} alt="" className="wm-home__app-icon-image" />,
      tone: "teal",
    },
    {
      key: "bus",
      label: "乘車碼",
      icon: <img src={topAppBusIcon} alt="" className="wm-home__app-icon-image" />,
      tone: "orange",
    },
  ];

  const bottomApps: AppItem[] = [
    {
      key: "attendance2",
      label: "考勤",
      icon: <img src={bottomAppAttendanceIcon} alt="" className="wm-home__app-icon-image" />,
      tone: "teal",
    },
    {
      key: "wallet",
      label: "錢包",
      icon: <img src={bottomAppWalletIcon} alt="" className="wm-home__app-icon-image" />,
      tone: "blue",
    },
    {
      key: "door",
      label: "門禁",
      icon: <img src={bottomAppDoorIcon} alt="" className="wm-home__app-icon-image" />,
      tone: "cyan",
    },
    {
      key: "seat",
      label: "座位預約",
      icon: <img src={bottomAppSeatIcon} alt="" className="wm-home__app-icon-image" />,
      tone: "orange",
      onClick: onOpenSeatReservation,
    },
    {
      key: "gpt",
      label: "GPT",
      icon: <img src={bottomAppGptIcon} alt="" className="wm-home__app-icon-image" />,
      tone: "green",
    },
    {
      key: "meeting",
      label: "雲會議",
      icon: <img src={bottomAppMeetingIcon} alt="" className="wm-home__app-icon-image" />,
      tone: "blue",
    },
    {
      key: "schedule",
      label: "日程",
      icon: <img src={bottomAppScheduleIcon} alt="" className="wm-home__app-icon-image" />,
      tone: "indigo",
    },
    {
      key: "more",
      label: "更多",
      icon: <img src={bottomAppMoreIcon} alt="" className="wm-home__app-icon-image" />,
      tone: "teal",
    },
  ];
  const bottomAppRows = [bottomApps.slice(0, 4), bottomApps.slice(4, 8)];

  return (
    <main className="wm-home">
      <div className="wm-home__device">
        <section className="wm-home__hero">
          <div className="wm-home__nav">
            <div className="wm-home__nav-left">
              <button type="button" className="wm-home__circle-btn" aria-label="掃一掃">
                <QrCode size={18} />
              </button>
              <div className="wm-home__quality-pill">
                <Sparkles size={13} />
                <span>20 优质</span>
              </div>
            </div>

            <div className="wm-home__nav-right">
              <button type="button" className="wm-home__circle-btn wm-home__circle-btn--search" aria-label="搜尋">
                <Search size={18} />
              </button>
              <button type="button" className="wm-home__circle-btn wm-home__circle-btn--light wm-home__circle-btn--dot" aria-label="消息">
                <Bell size={18} />
                <span className="wm-home__red-dot" />
              </button>
              <button type="button" className="wm-home__circle-btn wm-home__circle-btn--light" aria-label="添加">
                <Plus size={18} />
              </button>
            </div>
          </div>

          <div className="wm-home__notice-row">
            <span className="wm-home__notice-badge">重要公告</span>
            <span className="wm-home__notice-title">2025年秋季選課系統開放時間通知</span>
            <ChevronRight size={16} />
          </div>
        </section>

        <section className="wm-home__content">
          <section className="wm-home__apps-top">
            {topApps.map((item) => (
              <AppIcon key={item.key} {...item} />
            ))}
          </section>

          <section className="wm-home__apps-bottom">
            {bottomAppRows.map((row, rowIndex) => (
              <div key={`bottom-row-${rowIndex}`} className="wm-home__apps-bottom-row">
                {row.map((item) => (
                  <AppIcon key={item.key} {...item} />
                ))}
              </div>
            ))}
          </section>

          <section className="wm-home__todo-grid">
            <article className="wm-home__todo-card">
              <div className="wm-home__todo-header">
                <div className="wm-home__todo-title">您有待辦</div>
                <div className="wm-home__todo-count">7</div>
              </div>
              <div className="wm-home__todo-items">
                <div className="wm-home__todo-item wm-home__todo-item--blue">
                  張三(ITDO) 在2025/6/26~2025/7/3 請病假...
                </div>
                <div className="wm-home__todo-item wm-home__todo-item--blue">
                  李四(ITDO) 在2025/6/26 18:00-21:00加班...
                </div>
              </div>
            </article>

            <article className="wm-home__todo-card">
              <div className="wm-home__todo-header">
                <div className="wm-home__todo-title">今日日程</div>
                <div className="wm-home__todo-count wm-home__todo-count--green">2</div>
              </div>
              <div className="wm-home__todo-items">
                <div className="wm-home__todo-item wm-home__todo-item--green">
                  WeMust臨時會議<br />14:00-16:00
                </div>
                <div className="wm-home__todo-item wm-home__todo-item--green">
                  Zoom線上會議<br />16:30-18:30
                </div>
              </div>
            </article>
          </section>

          <section className="wm-home__event">
            <div className="wm-home__event-head">
              <div className="wm-home__event-tabs">
                <button type="button" className="wm-home__tab wm-home__tab--active">最新公告</button>
                <button type="button" className="wm-home__tab">答辯通知</button>
              </div>
              <button type="button" className="wm-home__tab-arrow" aria-label="查看更多">
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="wm-home__event-list">
              <article className="wm-home__event-item">
                <span className="wm-home__event-marker wm-home__event-marker--top">↟</span>
                <div className="wm-home__event-copy">
                  <div className="wm-home__event-title wm-home__event-title--strong">2025年秋季選課系統開放時間通知</div>
                  <div className="wm-home__event-meta">
                    <span>教務處</span>
                    <span className="wm-home__event-meta-divider" />
                    <span>2025-07-14</span>
                  </div>
                </div>
              </article>

              <article className="wm-home__event-item">
                <span className="wm-home__event-marker wm-home__event-marker--red" />
                <div className="wm-home__event-copy">
                  <div className="wm-home__event-title wm-home__event-title--strong">人文藝術學院「跨文化寫作工作坊」報名開放</div>
                  <div className="wm-home__event-meta">
                    <span>人文藝術學院</span>
                    <span className="wm-home__event-meta-divider" />
                    <span>2025-07-14</span>
                  </div>
                </div>
              </article>

              <article className="wm-home__event-item">
                <span className="wm-home__event-marker" />
                <div className="wm-home__event-copy">
                  <div className="wm-home__event-title">2025年暑期創新創業實踐項目啟動說明會</div>
                  <div className="wm-home__event-meta">
                    <span>創新學院</span>
                    <span className="wm-home__event-meta-divider" />
                    <span>2025-07-12</span>
                  </div>
                </div>
              </article>

              <article className="wm-home__event-item">
                <span className="wm-home__event-marker" />
                <div className="wm-home__event-copy">
                  <div className="wm-home__event-title">7月10日圖書館數位資源系統將短暫維護</div>
                  <div className="wm-home__event-meta">
                    <span>圖書館</span>
                    <span className="wm-home__event-meta-divider" />
                    <span>2025-07-12</span>
                  </div>
                </div>
              </article>

              <article className="wm-home__event-item">
                <span className="wm-home__event-marker" />
                <div className="wm-home__event-copy">
                  <div className="wm-home__event-title">醫學部「臨床技能模擬訓練」課程安排通知</div>
                  <div className="wm-home__event-meta">
                    <span>醫學院</span>
                    <span className="wm-home__event-meta-divider" />
                    <span>2025-07-08</span>
                  </div>
                </div>
              </article>
            </div>
          </section>

          <section className="wm-home__news">
            <div className="wm-home__news-head">
              <div className="wm-home__news-tabs">
                <button type="button" className="wm-home__tab wm-home__tab--active">大學新聞</button>
                <button type="button" className="wm-home__tab">校外資訊</button>
                <button type="button" className="wm-home__tab">活動資訊</button>
              </div>
              <button type="button" className="wm-home__tab-arrow" aria-label="查看更多">
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="wm-home__news-list">
              <article className="wm-home__news-row">
                <div className="wm-home__news-copy">
                  <div className="wm-home__news-title wm-home__news-title--hot">
                    <span className="wm-home__news-hot">熱點</span>
                    <span className="wm-home__news-title-copy">科大人文藝術學院 2025</span>
                  </div>
                  <div className="wm-home__news-title wm-home__news-title--hot-second">年度畢業典禮隆重舉行</div>
                  <NewsMeta date="今日 16:42" views="3,246" />
                </div>
                <img src={newsImage1} alt="" className="wm-home__news-thumb" />
              </article>

              <article className="wm-home__news-row">
                <div className="wm-home__news-copy">
                  <div className="wm-home__news-title">
                    澳科大國際學院濠江語言學與語言教育論壇（第五場）圓滿舉行
                  </div>
                  <NewsMeta date="2025-07-16" views="1,244" />
                </div>
                <img src={newsImage2} alt="" className="wm-home__news-thumb" />
              </article>

              <article className="wm-home__news-row">
                <div className="wm-home__news-copy">
                  <div className="wm-home__news-title">我校科學家在心臟疾病研究中取得重大突破</div>
                  <NewsMeta date="2025-07-16" views="1,265" />
                </div>
                <img src={newsImage3} alt="" className="wm-home__news-thumb" />
              </article>

              <article className="wm-home__news-row wm-home__news-row--text">
                <div className="wm-home__news-copy">
                  <div className="wm-home__news-title">澳科大學生首次入選「港澳青年故宮實習計劃」</div>
                  <NewsMeta date="2025-07-14" views="2,012" />
                </div>
              </article>

              <article className="wm-home__news-row wm-home__news-row--text">
                <div className="wm-home__news-copy">
                  <div className="wm-home__news-title">中國中車第二期海外DLS業務人才培訓班在澳科大創新科技研究院圓滿收官</div>
                  <NewsMeta date="2025-07-14" views="1,156" />
                </div>
              </article>
            </div>
          </section>
        </section>

        <footer className="wm-home__footer">
          <div className="wm-home__footer-nav">
            <button type="button" className="wm-home__footer-item wm-home__footer-item--active">
              <img src={footerHomeIcon} alt="" className="wm-home__footer-icon-image" />
              <span>首頁</span>
            </button>
            <button type="button" className="wm-home__footer-item">
              <img src={footerInboxIcon} alt="" className="wm-home__footer-icon-image" />
              <span>內線</span>
            </button>
            <button type="button" className="wm-home__footer-item">
              <img src={footerContactsIcon} alt="" className="wm-home__footer-icon-image" />
              <span>通訊錄</span>
            </button>
            <button type="button" className="wm-home__footer-item">
              <img src={footerProfileIcon} alt="" className="wm-home__footer-icon-image" />
              <span>我的</span>
            </button>
          </div>
          <button type="button" className="wm-home__footer-avatar" aria-label="個人助手">
            <img src={footerAvatarIcon} alt="" className="wm-home__footer-avatar-image" />
          </button>
        </footer>
      </div>
    </main>
  );
}
