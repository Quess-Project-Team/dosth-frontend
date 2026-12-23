import { useCallback, useEffect, useMemo, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  Info,
  RefreshCw,
  ShieldAlert,
  BellRing,
  Clock3,
} from 'lucide-react'

import { fetchAuditLogs } from '../../services/auditLogService'
import type { AuditLogItem, AuditSeverity } from '../../types/audit.types'

type ActivityFilter = 'ALL' | AuditSeverity
type StatVariant = 'primary' | 'info' | 'warning' | 'critical'

type StatStyle = CSSProperties & {
  '--stat-icon-bg': string
  '--stat-icon-color': string
  '--stat-decoration': string
}

const severityStyles: Record<AuditSeverity, string> = {
  INFO: 'notification-severity-info',
  WARNING: 'notification-severity-warning',
  CRITICAL: 'notification-severity-critical',
}

const statStyles: Record<StatVariant, StatStyle> = {
  primary: {
    '--stat-icon-bg': 'var(--notification-primary-soft)',
    '--stat-icon-color': 'var(--notification-primary)',
    '--stat-decoration': 'var(--notification-primary-soft)',
  },
  info: {
    '--stat-icon-bg': 'var(--notification-info-soft)',
    '--stat-icon-color': 'var(--notification-info)',
    '--stat-decoration': 'var(--notification-info-soft)',
  },
  warning: {
    '--stat-icon-bg': 'var(--notification-warning-soft)',
    '--stat-icon-color': 'var(--notification-warning)',
    '--stat-decoration': 'var(--notification-warning-soft)',
  },
  critical: {
    '--stat-icon-bg': 'var(--notification-critical-soft)',
    '--stat-icon-color': 'var(--notification-critical)',
    '--stat-decoration': 'var(--notification-critical-soft)',
  },
}

function isActivityFilter(value: string): value is ActivityFilter {
  return value === 'ALL' || value === 'INFO' || value === 'WARNING' || value === 'CRITICAL'
}

function formatTimestamp(value: string): string {
  const timestamp = new Date(value)

  if (Number.isNaN(timestamp.getTime())) {
    return value
  }

  return timestamp.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) {
    return error.message
  }

  return 'Could not load activity. Please try again.'
}

interface StatCardProps {
  label: string
  value: number | string
  description: string
  icon: typeof Activity
  variant: StatVariant
}

function StatCard({ label, value, description, icon: Icon, variant }: StatCardProps) {
  return (
    <div className="notification-card notification-stat">
      <div className="notification-stat-top">
        <p className="notification-stat-label">{label}</p>

        <div className="notification-stat-icon" style={statStyles[variant]}>
          <Icon size={19} strokeWidth={2} />
        </div>
      </div>

      <div className="notification-stat-content">
        <p className="notification-stat-value">{value}</p>
        <p className="notification-muted notification-stat-description">{description}</p>
      </div>
    </div>
  )
}

export default function Notifications() {
  const [activity, setActivity] = useState<AuditLogItem[]>([])
  const [filter, setFilter] = useState<ActivityFilter>('ALL')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadActivity = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetchAuditLogs({ size: 50 })
      setActivity(response.logs)
    } catch (loadError: unknown) {
      setError(getErrorMessage(loadError))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadActivity()
  }, [loadActivity])

  const visibleActivity = useMemo(
    () => activity.filter((item) => filter === 'ALL' || item.severity === filter),
    [activity, filter],
  )

  const { infoCount, warningCount, criticalCount } = useMemo(
    () => ({
      infoCount: activity.filter((item) => item.severity === 'INFO').length,
      warningCount: activity.filter((item) => item.severity === 'WARNING').length,
      criticalCount: activity.filter((item) => item.severity === 'CRITICAL').length,
    }),
    [activity],
  )

  return (
    <div className="notifications-page">
      <style>{`
        /* =========================================
           NOTIFICATIONS - GLOBAL THEME SYSTEM
        ========================================= */

        .notifications-page {
          --notification-primary: var(--primary-color, #D9468F);
          --notification-primary-hover: color-mix(
            in srgb,
            var(--notification-primary) 82%,
            #000000
          );
          --notification-primary-soft: color-mix(
            in srgb,
            var(--notification-primary) 11%,
            #FFFFFF
          );

          --notification-info: #5145A5;
          --notification-info-soft: #EEEAF9;

          --notification-warning: #A96F13;
          --notification-warning-soft: #FFF1D6;

          --notification-critical: #B83232;
          --notification-critical-soft: #FCE8E5;

          --notification-bg: #F6F5FA;
          --notification-card: #FFFFFF;
          --notification-card-soft: #FAF9FD;
          --notification-text: #25243A;
          --notification-muted: #716D85;
          --notification-border: #E9E5F2;

          position: relative;
          isolation: isolate;
          width: 100%;
          min-width: 0;
          max-width: 100%;
          padding: 20px;
          overflow: visible;
          color: var(--notification-text);
          background: var(--notification-bg);
          border-radius: 16px;
          animation: notification-page-enter .4s ease both;
        }

        .dark .notifications-page {
          --notification-primary: var(--primary-color, #F28BB8);
          --notification-primary-hover: color-mix(
            in srgb,
            var(--notification-primary) 82%,
            #FFFFFF
          );
          --notification-primary-soft: color-mix(
            in srgb,
            var(--notification-primary) 17%,
            #211F32
          );

          --notification-info: #C7B9FF;
          --notification-info-soft: #332B4D;

          --notification-warning: #F2C46D;
          --notification-warning-soft: #40321F;

          --notification-critical: #FF9CA8;
          --notification-critical-soft: #43252D;

          --notification-bg: #151422;
          --notification-card: #211F32;
          --notification-card-soft: #29263D;
          --notification-text: #F2F0FA;
          --notification-muted: #B2ADC5;
          --notification-border: #39354F;
        }

        .notifications-page *,
        .notifications-page *::before,
        .notifications-page *::after {
          box-sizing: border-box;
        }

        /* =========================================
           ANIMATED BACKGROUND
        ========================================= */

        .notifications-page::before,
        .notifications-page::after {
          position: absolute;
          z-index: -1;
          width: 280px;
          height: 280px;
          border-radius: 50%;
          content: '';
          pointer-events: none;
          filter: blur(75px);
          opacity: .14;
          animation: notification-ambient 12s ease-in-out infinite alternate;
        }

        .notifications-page::before {
          top: -120px;
          right: -80px;
          background: var(--notification-primary);
        }

        .notifications-page::after {
          bottom: 12%;
          left: -170px;
          background: #7E9FE8;
          animation-delay: -5s;
        }

        @keyframes notification-ambient {
          from {
            transform: translate3d(0, 0, 0) scale(1);
          }
          to {
            transform: translate3d(28px, 22px, 0) scale(1.13);
          }
        }

        @keyframes notification-page-enter {
          from {
            opacity: 0;
            transform: translateY(7px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes notification-item-enter {
          from {
            opacity: 0;
            transform: translateY(5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes notification-spin {
          to {
            transform: rotate(360deg);
          }
        }

        .notifications-page .notification-spin {
          animation: notification-spin 1s linear infinite;
        }

        /* =========================================
           SCROLLBAR
           Keep the page scrollable and show the
           scrollbar only on the activity list.
        ========================================= */

        .notifications-page {
          scrollbar-width: auto;
          -ms-overflow-style: auto;
        }

        .notifications-page .notification-feed-scroll {
          display: block;
          width: 100%;
          max-width: 100%;
          max-height: 620px;
          min-height: 0;
          overflow-x: hidden;
          overflow-y: auto;
          overscroll-behavior-y: contain;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: thin;
          scrollbar-color:
            var(--notification-primary)
            var(--notification-bg);
          scroll-behavior: smooth;
        }

        .notifications-page .notification-feed-scroll::-webkit-scrollbar {
          display: block;
          width: 8px;
        }

        .notifications-page .notification-feed-scroll::-webkit-scrollbar-track {
          border-radius: 10px;
          background: var(--notification-bg);
        }

        .notifications-page .notification-feed-scroll::-webkit-scrollbar-thumb {
          border: 2px solid var(--notification-bg);
          border-radius: 10px;
          background: color-mix(
            in srgb,
            var(--notification-primary) 65%,
            var(--notification-muted)
          );
        }

        .notifications-page .notification-feed-scroll::-webkit-scrollbar-thumb:hover {
          background: var(--notification-primary);
        }

        /* =========================================
           PAGE HEADER
        ========================================= */

        .notifications-page .notification-page-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          margin-bottom: 22px;
        }

        .notifications-page .notification-heading-left {
          display: flex;
          min-width: 0;
          align-items: center;
          gap: 13px;
        }

        .notifications-page .notification-heading-icon {
          display: grid;
          width: 48px;
          height: 48px;
          flex: 0 0 48px;
          place-items: center;
          border: 1px solid color-mix(
            in srgb,
            var(--notification-primary) 18%,
            transparent
          );
          border-radius: 14px;
          color: var(--notification-primary);
          background: var(--notification-primary-soft);
          box-shadow: 0 5px 15px color-mix(
            in srgb,
            var(--notification-primary) 12%,
            transparent
          );
        }

        .notifications-page .notification-heading {
          margin: 0;
          color: var(--notification-text);
          font-size: 24px;
          font-weight: 800;
          line-height: 1.3;
          letter-spacing: -.55px;
        }

        .notifications-page .notification-muted {
          color: var(--notification-muted);
        }

        .notifications-page .notification-page-description {
          margin: 5px 0 0;
          color: var(--notification-muted);
          font-size: 12px;
          line-height: 1.6;
        }

        /* =========================================
           BUTTONS
        ========================================= */

        .notifications-page .notification-primary-button {
          display: inline-flex;
          min-height: 42px;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 0 16px;
          border: 1px solid var(--notification-primary);
          border-radius: 11px;
          color: #FFFFFF;
          background: var(--notification-primary);
          font-size: 12px;
          font-weight: 700;
          white-space: nowrap;
          cursor: pointer;
          box-shadow: 0 4px 12px color-mix(
            in srgb,
            var(--notification-primary) 19%,
            transparent
          );
          transition:
            background .2s ease,
            border-color .2s ease,
            transform .2s ease,
            box-shadow .2s ease;
        }

        .notifications-page .notification-primary-button:hover:not(:disabled) {
          background: var(--notification-primary-hover);
          border-color: var(--notification-primary-hover);
          transform: translateY(-1px);
          box-shadow: 0 7px 16px color-mix(
            in srgb,
            var(--notification-primary) 25%,
            transparent
          );
        }

        .notifications-page .notification-primary-button:active:not(:disabled) {
          transform: scale(.98);
        }

        .notifications-page .notification-primary-button:disabled {
          cursor: not-allowed;
          opacity: .55;
        }

        .notifications-page button:focus-visible,
        .notifications-page select:focus-visible {
          outline: 2px solid var(--notification-primary);
          outline-offset: 3px;
        }

        /* =========================================
           SUMMARY CARDS
        ========================================= */

        .notifications-page .notification-stat-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 15px;
          margin-bottom: 22px;
        }

        .notifications-page .notification-card {
          min-width: 0;
          border: 1px solid var(--notification-border);
          border-radius: 16px;
          background: var(--notification-card);
          box-shadow: 0 2px 9px rgb(37 36 58 / 3%);
          transition:
            border-color .2s ease,
            transform .2s ease,
            box-shadow .2s ease;
        }

        .notifications-page .notification-card:hover {
          border-color: color-mix(
            in srgb,
            var(--notification-primary) 35%,
            var(--notification-border)
          );
          box-shadow: 0 8px 20px rgb(37 36 58 / 6%);
        }

        .dark .notifications-page .notification-card {
          box-shadow: 0 3px 14px rgb(0 0 0 / 12%);
        }

        .notifications-page .notification-stat {
          position: relative;
          min-height: 135px;
          overflow: hidden;
          padding: 19px;
        }

        .notifications-page .notification-stat::after {
          position: absolute;
          top: -27px;
          right: -22px;
          width: 92px;
          height: 92px;
          border-radius: 50%;
          background: var(--stat-decoration);
          content: '';
          opacity: .45;
          pointer-events: none;
          transition: transform .25s ease;
        }

        .notifications-page .notification-stat:hover::after {
          transform: scale(1.18);
        }

        .notifications-page .notification-stat-top {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 9px;
        }

        .notifications-page .notification-stat-label {
          margin: 0;
          color: var(--notification-muted);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .65px;
          text-transform: uppercase;
        }

        .notifications-page .notification-stat-icon {
          display: grid;
          width: 42px;
          height: 42px;
          flex: 0 0 42px;
          place-items: center;
          border: 1px solid color-mix(
            in srgb,
            var(--stat-icon-color) 13%,
            transparent
          );
          border-radius: 13px;
          background: var(--stat-icon-bg);
          color: var(--stat-icon-color);
        }

        .notifications-page .notification-stat-content {
          position: relative;
          z-index: 1;
          margin-top: 14px;
        }

        .notifications-page .notification-stat-value {
          margin: 0;
          color: var(--notification-text);
          font-size: 29px;
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -.7px;
          font-variant-numeric: tabular-nums;
        }

        .notifications-page .notification-stat-description {
          margin: 5px 0 0;
          font-size: 10px;
        }

        /* =========================================
           ACTIVITY FEED
        ========================================= */

        .notifications-page .notification-feed {
          display: flex;
          min-width: 0;
          flex-direction: column;
          overflow: visible;
        }

        .notifications-page .notification-feed-header {
          display: flex;
          min-height: 82px;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 16px 20px;
          border-bottom: 1px solid var(--notification-border);
        }

        .notifications-page .notification-feed-heading {
          display: flex;
          min-width: 0;
          align-items: center;
          gap: 12px;
        }

        .notifications-page .notification-feed-icon {
          display: grid;
          width: 41px;
          height: 41px;
          flex: 0 0 41px;
          place-items: center;
          border-radius: 12px;
          color: var(--notification-primary);
          background: var(--notification-primary-soft);
        }

        .notifications-page .notification-feed-title {
          margin: 0;
          color: var(--notification-text);
          font-size: 15px;
          font-weight: 800;
        }

        .notifications-page .notification-feed-subtitle {
          margin: 4px 0 0;
          color: var(--notification-muted);
          font-size: 10px;
        }

        .notifications-page .notification-filter {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 10px;
        }

        .notifications-page .notification-filter-label {
          color: var(--notification-muted);
          font-size: 11px;
          font-weight: 700;
          white-space: nowrap;
        }

        .notifications-page .notification-select {
          min-width: 145px;
          min-height: 40px;
          padding: 0 30px 0 12px;
          border: 1px solid var(--notification-border);
          border-radius: 10px;
          outline: none;
          color: var(--notification-text);
          background: var(--notification-card);
          font-size: 11px;
          font-weight: 650;
          cursor: pointer;
          transition: border-color .2s ease, box-shadow .2s ease;
        }

        .notifications-page .notification-select:focus {
          border-color: var(--notification-primary);
          box-shadow: 0 0 0 3px color-mix(
            in srgb,
            var(--notification-primary) 16%,
            transparent
          );
        }

        /* =========================================
           EVENT ROWS
        ========================================= */

        .notifications-page .notification-feed-list {
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .notifications-page .notification-item {
          display: flex;
          min-width: 0;
          gap: 13px;
          padding: 17px 20px;
          border-bottom: 1px solid var(--notification-border);
          transition: background .18s ease;
          animation: notification-item-enter .25s ease both;
        }

        .notifications-page .notification-item:last-child {
          border-bottom: 0;
        }

        .notifications-page .notification-item:hover {
          background: color-mix(
            in srgb,
            var(--notification-primary) 4%,
            var(--notification-card)
          );
        }

        .notifications-page .notification-event-icon {
          display: grid;
          width: 41px;
          height: 41px;
          flex: 0 0 41px;
          place-items: center;
          border: 1px solid color-mix(
            in srgb,
            var(--notification-primary) 18%,
            var(--notification-border)
          );
          border-radius: 12px;
          color: var(--notification-primary);
          background: var(--notification-primary-soft);
        }

        .notifications-page .notification-event-content {
          flex: 1;
          min-width: 0;
        }

        .notifications-page .notification-event-title {
          margin: 0;
          color: var(--notification-text);
          font-size: 12px;
          font-weight: 750;
          line-height: 1.5;
          overflow-wrap: anywhere;
        }

        .notifications-page .notification-event-description {
          margin: 5px 0 0;
          color: var(--notification-muted);
          font-size: 11px;
          line-height: 1.6;
          overflow-wrap: anywhere;
        }

        .notifications-page .notification-event-time {
          display: inline-flex;
          flex-shrink: 0;
          align-items: center;
          gap: 5px;
          color: var(--notification-muted);
          font-size: 10px;
          font-weight: 600;
          white-space: nowrap;
        }

        /* =========================================
           EVENT METADATA
        ========================================= */

        .notifications-page .notification-meta {
          display: inline-flex;
          min-height: 25px;
          align-items: center;
          gap: 5px;
          padding: 3px 9px;
          border: 1px solid var(--notification-border);
          border-radius: 8px;
          color: var(--notification-muted);
          background: var(--notification-bg);
          font-size: 10px;
          font-weight: 650;
          overflow-wrap: anywhere;
        }

        .notifications-page .notification-severity {
          display: inline-flex;
          min-height: 24px;
          align-items: center;
          justify-content: center;
          gap: 5px;
          padding: 3px 9px;
          border: 1px solid transparent;
          border-radius: 999px;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .4px;
          white-space: nowrap;
        }

        .notifications-page .notification-severity-info {
          border-color: color-mix(in srgb, var(--notification-info) 23%, transparent);
          background: var(--notification-info-soft);
          color: var(--notification-info);
        }

        .notifications-page .notification-severity-warning {
          border-color: color-mix(in srgb, var(--notification-warning) 25%, transparent);
          background: var(--notification-warning-soft);
          color: var(--notification-warning);
        }

        .notifications-page .notification-severity-critical {
          border-color: color-mix(in srgb, var(--notification-critical) 25%, transparent);
          background: var(--notification-critical-soft);
          color: var(--notification-critical);
        }

        /* =========================================
           ERROR STATE
        ========================================= */

        .notifications-page .notification-error {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin: 16px;
          padding: 14px;
          border: 1px solid #F2CACA;
          border-radius: 12px;
          color: #A52E2E;
          background: #FDECEC;
          font-size: 12px;
        }

        .dark .notifications-page .notification-error {
          border-color: #693333;
          color: #FF8585;
          background: #432323;
        }

        .notifications-page .notification-error-content {
          flex: 1;
          min-width: 0;
        }

        .notifications-page .notification-error-title {
          margin: 0;
          font-size: 12px;
          font-weight: 750;
        }

        .notifications-page .notification-error-message {
          margin: 5px 0 0;
          font-size: 11px;
          line-height: 1.5;
          overflow-wrap: anywhere;
        }

        /* =========================================
           LOADING AND EMPTY STATES
        ========================================= */

        .notifications-page .notification-loading {
          display: flex;
          min-height: 250px;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 30px;
          text-align: center;
        }

        .notifications-page .notification-loading-icon {
          margin-bottom: 13px;
          color: var(--notification-primary);
        }

        .notifications-page .notification-empty {
          display: flex;
          min-height: 250px;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 28px;
          text-align: center;
        }

        .notifications-page .notification-empty-icon {
          display: grid;
          width: 56px;
          height: 56px;
          place-items: center;
          border: 1px solid var(--notification-border);
          border-radius: 17px;
          color: var(--notification-primary);
          background: var(--notification-primary-soft);
        }

        .notifications-page .notification-empty-title {
          margin: 14px 0 0;
          color: var(--notification-text);
          font-size: 14px;
          font-weight: 800;
        }

        .notifications-page .notification-empty-description {
          max-width: 360px;
          margin: 6px 0 0;
          color: var(--notification-muted);
          font-size: 11px;
          line-height: 1.6;
        }

        /* =========================================
           FEED FOOTER
        ========================================= */

        .notifications-page .notification-feed-footer {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 9px;
          padding: 12px 20px;
          border-top: 1px solid var(--notification-border);
          background: var(--notification-bg);
        }

        .notifications-page .notification-feed-footer p {
          margin: 0;
          color: var(--notification-muted);
          font-size: 10px;
          font-weight: 600;
        }

        /* =========================================
           RESPONSIVE
        ========================================= */

        @media (max-width: 1100px) {
          .notifications-page {
            padding: 17px;
          }

          .notifications-page .notification-stat-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 700px) {
          .notifications-page {
            padding: 13px;
          }

          .notifications-page .notification-page-header {
            align-items: flex-start;
            flex-direction: column;
            gap: 14px;
          }

          .notifications-page .notification-heading {
            font-size: 20px;
          }

          .notifications-page .notification-heading-icon {
            width: 43px;
            height: 43px;
            flex-basis: 43px;
          }

          .notifications-page .notification-page-header > button {
            width: 100%;
          }

          .notifications-page .notification-stat-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }

          .notifications-page .notification-stat {
            min-height: 108px;
            padding: 15px;
          }

          .notifications-page .notification-stat-value {
            font-size: 25px;
          }

          .notifications-page .notification-feed-header {
            align-items: flex-start;
            flex-direction: column;
            padding: 15px;
          }

          .notifications-page .notification-filter {
            width: 100%;
            align-items: center;
            justify-content: space-between;
          }

          .notifications-page .notification-select {
            flex: 1;
            min-width: 0;
          }

          .notifications-page .notification-feed-scroll {
            max-height: 65vh;
          }

          .notifications-page .notification-item {
            gap: 10px;
            padding: 14px;
          }

          .notifications-page .notification-event-icon {
            width: 36px;
            height: 36px;
            flex-basis: 36px;
          }

          .notifications-page .notification-feed-footer {
            padding: 12px 14px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .notifications-page,
          .notifications-page *,
          .notifications-page *::before,
          .notifications-page *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      {/* Page Header */}
      <header className="notification-page-header">
        <div className="notification-heading-left">
          <div className="notification-heading-icon">
            <BellRing size={23} strokeWidth={2} />
          </div>

          <div className="min-w-0">
            <h1 className="notification-heading">Notifications &amp; Activity</h1>

            <p className="notification-page-description">
              Monitor recent administrator actions and system activity.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void loadActivity()}
          disabled={loading}
          className="notification-primary-button"
        >
          <RefreshCw size={16} className={loading ? 'notification-spin' : ''} />
          Refresh Activity
        </button>
      </header>

      {/* Statistics */}
      <section aria-label="Activity statistics" className="notification-stat-grid">
        <StatCard
          label="Recent Events"
          value={loading ? 'â€”' : activity.length}
          description="Latest audit log records"
          icon={Activity}
          variant="primary"
        />

        <StatCard
          label="Information"
          value={loading ? 'â€”' : infoCount}
          description="Informational events"
          icon={Info}
          variant="info"
        />

        <StatCard
          label="Warnings"
          value={loading ? 'â€”' : warningCount}
          description="Events requiring attention"
          icon={AlertTriangle}
          variant="warning"
        />

        <StatCard
          label="Critical Events"
          value={loading ? 'â€”' : criticalCount}
          description="High-priority events"
          icon={ShieldAlert}
          variant="critical"
        />
      </section>

      {/* Activity Feed */}
      <section className="notification-card notification-feed" aria-label="Activity feed">
        <div className="notification-feed-header">
          <div className="notification-feed-heading">
            <div className="notification-feed-icon">
              <Activity size={19} />
            </div>

            <div>
              <h2 className="notification-feed-title">Activity Feed</h2>

              <p className="notification-feed-subtitle">Administrator and system audit records</p>
            </div>
          </div>

          <label className="notification-filter">
            <span className="notification-filter-label">Filter by severity</span>

            <select
              value={filter}
              onChange={(event) => {
                const value = event.target.value
                setFilter(isActivityFilter(value) ? value : 'ALL')
              }}
              className="notification-select"
            >
              <option value="ALL">All Events</option>
              <option value="INFO">Information</option>
              <option value="WARNING">Warnings</option>
              <option value="CRITICAL">Critical</option>
            </select>
          </label>
        </div>

        {/* Error State */}
        {error && (
          <div role="alert" className="notification-error">
            <AlertCircle size={19} className="mt-0.5 shrink-0" />

            <div className="notification-error-content">
              <p className="notification-error-title">Unable to load activity</p>

              <p className="notification-error-message">{error}</p>
            </div>

            <button
              type="button"
              onClick={() => void loadActivity()}
              disabled={loading}
              className="notification-primary-button"
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="notification-loading" role="status">
            <RefreshCw className="notification-loading-icon notification-spin" size={26} />

            <p className="text-sm font-bold" style={{ color: 'var(--notification-text)' }}>
              Loading activity
            </p>

            <p className="notification-muted mt-1 text-xs">
              Retrieving the latest audit records...
            </p>
          </div>
        ) : error ? null : visibleActivity.length === 0 ? (
          /* Empty State */
          <div className="notification-empty">
            <div className="notification-empty-icon">
              <Activity size={26} />
            </div>

            <h3 className="notification-empty-title">No activity found</h3>

            <p className="notification-empty-description">
              {filter === 'ALL'
                ? 'New administrator and system events will appear here.'
                : `There are currently no ${filter.toLowerCase()} events. Try another filter.`}
            </p>

            {filter !== 'ALL' && (
              <button
                type="button"
                onClick={() => setFilter('ALL')}
                className="notification-primary-button mt-4"
              >
                Show All Events
              </button>
            )}
          </div>
        ) : (
          /* Scrollable Activity List */
          <div
            className="notification-feed-scroll"
            role="region"
            aria-label="Scrollable activity events"
            tabIndex={0}
          >
            <ul className="notification-feed-list">
              {visibleActivity.map((item) => {
                const SeverityIcon =
                  item.severity === 'INFO'
                    ? Info
                    : item.severity === 'WARNING'
                      ? AlertTriangle
                      : ShieldAlert

                return (
                  <li key={item.id} className="notification-item">
                    <span className="notification-event-icon">
                      <SeverityIcon size={18} />
                    </span>

                    <div className="notification-event-content">
                      <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
                        <div className="min-w-0">
                          <h3 className="notification-event-title">{item.actionLabel}</h3>

                          <p className="notification-event-description">{item.description}</p>
                        </div>

                        <time dateTime={item.timestamp} className="notification-event-time">
                          <Clock3 size={12} />
                          {formatTimestamp(item.timestamp)}
                        </time>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className="notification-meta">
                          {item.entityType} #{item.entityId}
                        </span>

                        <span className="notification-meta">By {item.actor.name}</span>

                        <span className={`notification-severity ${severityStyles[item.severity]}`}>
                          {item.severity}
                        </span>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        )}

        {/* Feed Footer */}
        {!loading && !error && visibleActivity.length > 0 && (
          <div className="notification-feed-footer">
            <p>
              Showing {visibleActivity.length} of {activity.length} loaded events
            </p>

            <p>Audit log</p>
          </div>
        )}
      </section>
    </div>
  )
}
