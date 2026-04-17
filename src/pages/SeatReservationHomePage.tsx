import React, { useState } from "react";
import { AlertTriangle, Bluetooth, CalendarDays, Ellipsis, Eye, X } from "lucide-react";
import "../styles/globals.css";
import "../styles/seat-reservation-home-page.css";

type SeatReservationHomePageProps = {
  onOpenRecords?: () => void;
  onClose?: () => void;
};

function QuickAction({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}) {
  return (
    <button type="button" className="wm-seat-home__quick-action" onClick={onClick}>
      <span className="wm-seat-home__quick-action-icon">{icon}</span>
      <span className="wm-seat-home__quick-action-label">{label}</span>
    </button>
  );
}

export default function SeatReservationHomePage({ onOpenRecords, onClose }: SeatReservationHomePageProps) {
  const [hasReservation, setHasReservation] = useState(false);

  return (
    <main className="wm-seat-home">
      <div className="wm-seat-home__device">
        <header className="wm-seat-home__header">
          <div className="wm-seat-home__toolbar">
            <div className="wm-seat-home__toolbar-side" />

            <h1 className="wm-seat-home__heading">座位預約</h1>
            <div className="wm-seat-home__toolbar-side wm-seat-home__toolbar-side--right">
              <div className="wm-seat-home__capsule" aria-label="更多操作">
                <button type="button" className="wm-seat-home__capsule-action" aria-label="更多">
                  <Ellipsis size={16} />
                </button>
                <span className="wm-seat-home__capsule-divider" />
                <button
                  type="button"
                  className="wm-seat-home__capsule-action"
                  aria-label="关闭"
                  onClick={onClose}
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </div>
        </header>

        <section className="wm-seat-home__content">
          <section className="wm-seat-home__reservation-card">
            {hasReservation ? (
              <>
                <div className="wm-seat-home__reservation-header wm-seat-home__reservation-header--inline">
                  <div className="wm-seat-home__seat">B-1-001</div>
                  <div className="wm-seat-home__status-badge wm-seat-home__status-badge--reserved">已預約</div>
                </div>

                <p className="wm-seat-home__reservation-time">請在 10:00~10:15 簽到</p>
              </>
            ) : (
              <>
                <div className="wm-seat-home__reservation-header">
                  <h2 className="wm-seat-home__reservation-title">您還沒有預約座位</h2>
                </div>

                <p className="wm-seat-home__reservation-time">請按需預約座位</p>
              </>
            )}
            {hasReservation ? (
              <div className="wm-seat-home__reservation-actions">
                <button
                  type="button"
                  className="wm-seat-home__text-action"
                  onClick={() => setHasReservation(false)}
                >
                  取消預約
                </button>
                <div className="wm-seat-home__reservation-action-divider" />
                <button type="button" className="wm-seat-home__text-action wm-seat-home__text-action--primary">
                  <Bluetooth size={14} strokeWidth={1.75} />
                  藍牙簽到
                </button>
              </div>
            ) : (
              <div className="wm-seat-home__reservation-actions wm-seat-home__reservation-actions--single">
                <button
                  type="button"
                  className="wm-seat-home__text-action wm-seat-home__text-action--primary wm-seat-home__text-action--single"
                  onClick={() => setHasReservation(true)}
                >
                  去預約
                </button>
              </div>
            )}
          </section>

          <section className="wm-seat-home__quick-actions">
            <QuickAction
              icon={<CalendarDays size={18} />}
              label="預約紀錄"
              onClick={onOpenRecords}
            />
            <QuickAction icon={<AlertTriangle size={18} />} label="違規紀錄" />
            <QuickAction icon={<Eye size={18} />} label="監督佔座" />
          </section>

          <section className="wm-seat-home__rules-card">
            <div className="wm-seat-home__rules-title">使用規則</div>
            <p className="wm-seat-home__rules-text">
              圖書館座位預約採用實名制管理，請在預約開始後 15 分鐘內完成簽到，超時系統將自動取消本次預約並記錄一次違約。使用期間請保持安靜，不得通過擺放書包、電腦、衣物等方式長期佔座；若臨時離開，請主動選擇暫離狀態並在限定時間內返回。若暫離超時、簽到超時、或被他人監督確認長期無人使用，系統將自動釋放當前座位，並根據規則累計違約次數。
            </p>
            <p className="wm-seat-home__rules-text">
              當日多次違約可能觸發限制預約機制，限制時長將根據近期記錄自動計算。為了保障公共學習資源公平使用，請勿替他人簽到、借用他人賬號預約，或在離館後繼續佔用座位。若因設備異常、藍牙不可用、網絡波動等情況導致無法正常簽到，請及時通過服務台或館內自助終端申訴處理，以免影響後續信用狀態。
            </p>
            <p className="wm-seat-home__rules-text">
              高峰時段系統會優先保障已簽到用戶的持續使用權益，未簽到預約、長期暫離、異常離席都會被納入動態回收策略。建議在進入館區後盡快完成簽到，並在離座前及時更新當前狀態。為保證良好的共享秩序，請自覺保持桌面整潔、輕聲交流、勿影響周邊同學學習。若對規則有疑問，可在館內公告、幫助中心或諮詢台查看完整說明。
            </p>
            <p className="wm-seat-home__rules-text">
              特殊時段如考試週、節假日延時開放期間，預約時長、暫離時長與違約判斷規則可能會根據實際館務安排動態調整，請以系統實時提示為準。平台展示的可預約時段、藍牙簽到範圍與監督申訴入口，均會隨著館內分區開放策略同步更新。請關注首頁公告與個人預約記錄中的狀態變化，避免因誤判造成座位釋放。
            </p>
          </section>
        </section>

        <footer className="wm-seat-home__footer">
          <button type="button" className="wm-seat-home__footer-button">
            違規處理
          </button>
        </footer>
      </div>
    </main>
  );
}
