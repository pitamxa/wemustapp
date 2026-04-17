import React from "react";
import { Bluetooth, ChevronLeft, Ellipsis, Power, X } from "lucide-react";
import "../styles/globals.css";
import "../styles/reservation-records-page.css";

type RecordStatus =
  | "using"
  | "reserved"
  | "away"
  | "abnormal"
  | "ended"
  | "cancelled"
  | "violated";

type ReservationRecord = {
  seat: string;
  status: RecordStatus;
  detail: string;
  primaryAction?: string;
  secondaryAction?: string;
};

const records: ReservationRecord[] = [
  {
    seat: "B-1-001",
    status: "reserved",
    detail: "請在 10:00~10:15 簽到",
    primaryAction: "取消預約",
    secondaryAction: "藍牙簽到",
  },
  {
    seat: "B-1-001",
    status: "using",
    detail: "簽到時間：2023/07/18 09:23",
    primaryAction: "暫離",
    secondaryAction: "結束使用",
  },
  {
    seat: "B-1-001",
    status: "away",
    detail: "請在 10:10 前簽到",
    primaryAction: "結束使用",
    secondaryAction: "藍牙簽到",
  },
  {
    seat: "B-1-001",
    status: "abnormal",
    detail: "請在 10:10 前簽到",
    primaryAction: "結束使用",
    secondaryAction: "藍牙簽到",
  },
  {
    seat: "B-1-001",
    status: "ended",
    detail: "使用時間：2026/02/02 10:00",
  },
  {
    seat: "B-1-001",
    status: "cancelled",
    detail: "取消時間：2026/02/02 10:00",
  },
  {
    seat: "B-1-001",
    status: "violated",
    detail: "請在 10:10 前簽到",
  },
];

const statusMeta: Record<
  RecordStatus,
  {
    label: string;
    tone: string;
    outlined?: boolean;
  }
> = {
  using: { label: "使用中", tone: "success" },
  reserved: { label: "已預約", tone: "primary" },
  away: { label: "已從座位上暫離", tone: "warning" },
  abnormal: { label: "異常離席已被監督", tone: "danger" },
  ended: { label: "使用結束", tone: "muted" },
  cancelled: { label: "取消預約", tone: "muted" },
  violated: { label: "違規結束", tone: "danger" },
};

function ReservationCard({ seat, status, detail, primaryAction, secondaryAction }: ReservationRecord) {
  const meta = statusMeta[status];
  const isAlert = status === "abnormal";
  const hasActions = Boolean(primaryAction && secondaryAction);
  const showSecondaryIcon = secondaryAction === "結束使用" || secondaryAction === "藍牙簽到";

  return (
    <article
      className={`wm-reservation-card${isAlert ? " wm-reservation-card--alert" : ""}${
        hasActions ? " wm-reservation-card--with-actions" : " wm-reservation-card--static"
      }`}
    >
      <div className="wm-reservation-card__header">
        <div className="wm-reservation-card__title-row">
          <h2 className={`wm-reservation-card__title${isAlert ? " wm-reservation-card__title--alert" : ""}`}>
            {seat}
          </h2>
          <span className={`wm-reservation-card__badge wm-reservation-card__badge--${meta.tone}`}>
            {meta.label}
          </span>
        </div>
      </div>

      <p className="wm-reservation-card__detail">{detail}</p>

      {hasActions ? (
        <div className="wm-reservation-card__actions">
          <button type="button" className="wm-reservation-card__text-action">
            {primaryAction}
          </button>
          <span className="wm-reservation-card__action-divider" />
          <button type="button" className="wm-reservation-card__text-action wm-reservation-card__text-action--primary">
            {showSecondaryIcon ? (
              secondaryAction === "結束使用" ? <Power size={14} strokeWidth={1.75} /> : <Bluetooth size={14} strokeWidth={1.75} />
            ) : null}
            <span>{secondaryAction}</span>
          </button>
        </div>
      ) : null}
    </article>
  );
}

export default function ReservationRecordsPage({
  onBack,
  onClose,
}: {
  onBack?: () => void;
  onClose?: () => void;
}) {
  return (
    <main className="wm-reservation-page">
      <div className="wm-reservation-page__device">
        <header className="wm-reservation-page__header">
          <div className="wm-reservation-page__toolbar">
            <div className="wm-reservation-page__toolbar-side">
              <button
                type="button"
                className="wm-reservation-page__icon-button"
                aria-label="返回"
                onClick={onBack}
              >
                <ChevronLeft size={16} />
              </button>
            </div>

            <h1 className="wm-reservation-page__heading">預約紀錄</h1>

            <div className="wm-reservation-page__toolbar-side wm-reservation-page__toolbar-side--right">
              <div className="wm-reservation-page__capsule" aria-label="更多操作">
                <button type="button" className="wm-reservation-page__capsule-action" aria-label="更多">
                  <Ellipsis size={16} />
                </button>
                <span className="wm-reservation-page__capsule-divider" />
                <button
                  type="button"
                  className="wm-reservation-page__capsule-action"
                  aria-label="关闭"
                  onClick={onClose}
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </div>
        </header>

        <section className="wm-reservation-page__content">
          {records.map((record, index) => (
            <ReservationCard key={`${record.status}-${index}`} {...record} />
          ))}
        </section>
      </div>
    </main>
  );
}
