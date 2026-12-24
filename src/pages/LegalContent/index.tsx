import { createElement, useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import {
  AlertTriangle,
  Eye,
  Save,
  X,
  RefreshCw,
  FileText,
  ShieldCheck,
  Users,
  Clock3,
  CheckCircle2,
  Sparkles,
  UserRound,
} from 'lucide-react'
import axios from 'axios'

import { getApiErrorMessage } from '../../utils/apiError'
import { getLegalDocuments, updateLegalDocument } from '../../services/legalService'
import type { LegalAudience, LegalDocument, LegalDocumentType } from '../../types/legal.types'

const MAX_CONTENT_LENGTH = 100_000

const documentTypes: LegalDocumentType[] = ['terms', 'privacy']
const audiences: LegalAudience[] = ['customer', 'helper']

type DocumentKey = `${LegalAudience}:${LegalDocumentType}`

type MarkdownNode =
  | { kind: 'heading'; level: number; content: string }
  | { kind: 'paragraph'; content: string }
  | { kind: 'unordered-list'; items: string[] }
  | { kind: 'ordered-list'; items: string[] }
  | { kind: 'rule' }

function keyFor(audience: LegalAudience, type: LegalDocumentType): DocumentKey {
  return `${audience}:${type}`
}

function stripUnsupportedMarkup(text: string): string {
  return text.replace(/!\[[^\]]*]\([^)]*\)/g, '').replace(/<\/?[^>]+>/g, '')
}

function parseMarkdown(content: string): MarkdownNode[] {
  const nodes: MarkdownNode[] = []
  let paragraph: string[] = []
  let list: string[] = []
  let listKind: 'unordered-list' | 'ordered-list' | null = null

  const flushParagraph = () => {
    if (paragraph.length) {
      nodes.push({
        kind: 'paragraph',
        content: paragraph.join(' '),
      })
      paragraph = []
    }
  }

  const flushList = () => {
    if (listKind && list.length) {
      nodes.push({
        kind: listKind,
        items: list,
      })
    }

    list = []
    listKind = null
  }

  for (const rawLine of content.split(/\r?\n/)) {
    const line = stripUnsupportedMarkup(rawLine).trim()

    const heading = /^(#{1,6})\s+(.+)$/.exec(line)
    const unorderedItem = /^[-*+]\s+(.+)$/.exec(line)
    const orderedItem = /^\d+[.)]\s+(.+)$/.exec(line)

    if (!line) {
      flushParagraph()
      flushList()
    } else if (heading) {
      flushParagraph()
      flushList()

      nodes.push({
        kind: 'heading',
        level: heading[1].length,
        content: heading[2],
      })
    } else if (/^(---+|\*\*\*+|___+)$/.test(line)) {
      flushParagraph()
      flushList()
      nodes.push({ kind: 'rule' })
    } else if (unorderedItem || orderedItem) {
      flushParagraph()

      const nextKind = unorderedItem ? 'unordered-list' : 'ordered-list'

      if (listKind && listKind !== nextKind) {
        flushList()
      }

      listKind = nextKind
      list.push((unorderedItem ?? orderedItem)?.[1] ?? '')
    } else {
      flushList()
      paragraph.push(line)
    }
  }

  flushParagraph()
  flushList()

  return nodes
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const tokens = /(\[[^\]]+]\([^)]+\)|\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*|_[^_]+_)/g

  const output: ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null
  let index = 0

  while ((match = tokens.exec(text)) !== null) {
    if (match.index > lastIndex) {
      output.push(text.slice(lastIndex, match.index))
    }

    const token = match[0]
    const link = /^\[([^\]]+)]\(([^)]+)\)$/.exec(token)

    if (link) {
      let safeHref: string | null = null

      try {
        const parsedHref = new URL(link[2], 'https://legal-preview.invalid')

        if (['http:', 'https:', 'mailto:'].includes(parsedHref.protocol)) {
          safeHref = link[2]
        }
      } catch {
        safeHref = null
      }

      output.push(
        safeHref ? (
          <a
            key={`${keyPrefix}-${index}`}
            href={safeHref}
            target="_blank"
            rel="noreferrer"
            className="font-medium legal-link underline underline-offset-4"
          >
            {link[1]}
          </a>
        ) : (
          token
        ),
      )
    } else if (/^(\*\*|__)/.test(token)) {
      output.push(
        <strong key={`${keyPrefix}-${index}`} className="font-bold text-slate-950 dark:text-white">
          {token.slice(2, -2)}
        </strong>,
      )
    } else {
      output.push(<em key={`${keyPrefix}-${index}`}>{token.slice(1, -1)}</em>)
    }

    lastIndex = match.index + token.length
    index += 1
  }

  if (lastIndex < text.length) {
    output.push(text.slice(lastIndex))
  }

  return output
}

function MarkdownPreview({ content }: { content: string }) {
  const nodes = parseMarkdown(content)

  return (
    <div className="text-sm leading-7 text-slate-800 dark:text-slate-100">
      {nodes.map((node, index) => {
        if (node.kind === 'rule') {
          return <hr key={index} className="my-5 border-slate-200 dark:border-slate-700" />
        }

        if (node.kind === 'heading') {
          const classes =
            node.level === 1
              ? 'text-2xl font-bold'
              : node.level === 2
                ? 'text-xl font-bold'
                : 'text-lg font-semibold'

          return createElement(
            `h${node.level}`,
            {
              key: index,
              className: `${classes} my-3 text-slate-950 dark:text-white`,
            },
            renderInline(node.content, `heading-${index}`),
          )
        }

        if (node.kind === 'unordered-list' || node.kind === 'ordered-list') {
          const List = node.kind === 'unordered-list' ? 'ul' : 'ol'

          return (
            <List
              key={index}
              className={`my-3 space-y-2 pl-6 legal-list-marker ${
                List === 'ul' ? 'list-disc' : 'list-decimal'
              }`}
            >
              {node.items.map((item, itemIndex) => (
                <li key={itemIndex}>{renderInline(item, `list-${index}-${itemIndex}`)}</li>
              ))}
            </List>
          )
        }

        return (
          <p key={index} className="my-3 whitespace-pre-wrap">
            {renderInline(node.content, `paragraph-${index}`)}
          </p>
        )
      })}
    </div>
  )
}

function formatSavedAt(value: string | null): string {
  if (!value) return 'Not saved yet'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return value

  return date.toLocaleString()
}

function getValidationMessage(error: unknown): string {
  if (!axios.isAxiosError(error)) {
    return error instanceof Error ? error.message : 'Unable to save legal content.'
  }

  const responseData = error.response?.data as { fieldErrors?: unknown } | undefined

  const fieldErrors = responseData?.fieldErrors

  if (fieldErrors && typeof fieldErrors === 'object') {
    if (Array.isArray(fieldErrors)) {
      const messages = fieldErrors
        .map((item) => {
          if (typeof item === 'string') return item

          if (item && typeof item === 'object' && 'message' in item) {
            return String(item.message)
          }

          return ''
        })
        .filter(Boolean)

      if (messages.length) return messages.join(' ')
    } else {
      const messages = Object.values(fieldErrors as Record<string, unknown>)
        .flatMap((value) => (Array.isArray(value) ? value : [value]))
        .filter((value): value is string => typeof value === 'string')

      if (messages.length) return messages.join(' ')
    }
  }

  return getApiErrorMessage(error)
}

export default function LegalContent() {
  const [documents, setDocuments] = useState<Map<DocumentKey, LegalDocument>>(() => new Map())

  const [audience, setAudience] = useState<LegalAudience>('customer')

  const [type, setType] = useState<LegalDocumentType>('terms')

  const [draft, setDraft] = useState('')

  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [validationError, setValidationError] = useState('')
  const [saving, setSaving] = useState(false)

  const [confirmSave, setConfirmSave] = useState(false)
  const [previewOpen, setPreviewOpen] = useState(false)
  const [versionConflict, setVersionConflict] = useState(false)

  const [notice, setNotice] = useState<{
    kind: 'success' | 'error'
    text: string
  } | null>(null)

  const selectionRef = useRef({ audience, type })

  const activeDocument = documents.get(keyFor(audience, type))

  const changed = Boolean(activeDocument && activeDocument.content !== draft)

  const isBlank = draft.trim().length === 0

  useEffect(() => {
    if (!notice) return

    const timer = window.setTimeout(() => setNotice(null), 8000)

    return () => window.clearTimeout(timer)
  }, [notice])

  const loadDocuments = useCallback(async (): Promise<boolean> => {
    setLoading(true)
    setLoadError('')
    setValidationError('')

    try {
      const loaded = await getLegalDocuments()

      const next = new Map<DocumentKey, LegalDocument>()

      for (const legalDocument of loaded) {
        next.set(keyFor(legalDocument.audience, legalDocument.type), legalDocument)
      }

      setDocuments(next)

      const selected = next.get(keyFor(selectionRef.current.audience, selectionRef.current.type))

      setDraft(selected?.content ?? '')
      setVersionConflict(false)

      return true
    } catch (error) {
      setLoadError(getApiErrorMessage(error, error instanceof Error ? error.message : undefined))

      return false
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadDocuments()
  }, [loadDocuments])

  const handleRefresh = async () => {
    if (loading || saving) return

    if (
      changed &&
      !window.confirm('You have unsaved changes. Refreshing will discard them. Continue?')
    ) {
      return
    }

    const success = await loadDocuments()

    if (success) {
      setNotice({
        kind: 'success',
        text: 'Legal documents refreshed successfully.',
      })
    }
  }

  const setSelectedDocument = (nextAudience: LegalAudience, nextType: LegalDocumentType) => {
    if (nextAudience === audience && nextType === type) {
      return
    }

    if (saving || loading) return

    if (
      changed &&
      !window.confirm('You have unsaved changes. Discard them and switch documents?')
    ) {
      return
    }

    selectionRef.current = {
      audience: nextAudience,
      type: nextType,
    }

    setAudience(nextAudience)
    setType(nextType)

    const nextDocument = documents.get(keyFor(nextAudience, nextType))

    setDraft(nextDocument?.content ?? '')
    setValidationError('')
    setVersionConflict(false)
    setNotice(null)
  }

  useEffect(() => {
    if (!changed) return

    const warnOnUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault()
      event.returnValue = ''
    }

    const guardLinks = (event: MouseEvent) => {
      const target = event.target

      if (!(target instanceof Element)) return

      const anchor = target.closest('a[href]')

      if (!(anchor instanceof HTMLAnchorElement)) return

      if (
        anchor.origin !== window.location.origin ||
        anchor.pathname === window.location.pathname
      ) {
        return
      }

      if (!window.confirm('You have unsaved changes. Leave this page and discard them?')) {
        event.preventDefault()
        event.stopPropagation()
      }
    }

    window.addEventListener('beforeunload', warnOnUnload)

    window.document.addEventListener('click', guardLinks, true)

    return () => {
      window.removeEventListener('beforeunload', warnOnUnload)

      window.document.removeEventListener('click', guardLinks, true)
    }
  }, [changed])

  const save = async () => {
    if (!activeDocument || !changed || isBlank || draft.length > MAX_CONTENT_LENGTH || saving) {
      return
    }

    setSaving(true)
    setNotice(null)
    setValidationError('')

    try {
      const updated = await updateLegalDocument(audience, type, {
        content: draft,
        expectedVersion: activeDocument.version,
      })

      setDocuments((current) => {
        const next = new Map(current)

        next.set(keyFor(audience, type), updated)

        return next
      })

      setDraft(updated.content)
      setVersionConflict(false)

      setNotice({
        kind: 'success',
        text: 'Legal document saved successfully.',
      })
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 409) {
        setVersionConflict(true)
        setNotice(null)
      } else if (axios.isAxiosError(error) && error.response?.status === 400) {
        setValidationError(getValidationMessage(error))
      } else {
        setNotice({
          kind: 'error',
          text: getApiErrorMessage(error),
        })
      }
    } finally {
      setSaving(false)
      setConfirmSave(false)
    }
  }

  const title = type === 'terms' ? 'Terms and Conditions' : 'Privacy Policy'

  const primaryButton =
    'legal-primary-button inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50'

  const secondaryButton =
    'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700'

  const selectorBase =
    'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60'

  return (
    <section
      className="legal-content-page relative isolate w-full min-w-0 overflow-visible px-4 pb-8 pt-4 text-slate-900 sm:px-6 lg:px-8 dark:text-slate-100"
      aria-busy={loading || saving}
    >
      <style>{`
        .legal-content-page {
          --legal-primary: var(--primary-color, #d9468f);
        }

        .legal-content-page .legal-primary-button {
          background: var(--legal-primary);
        }

        .legal-content-page .legal-primary-button:hover:not(:disabled) {
          filter: brightness(.94);
        }

        .legal-content-page .legal-accent {
          color: var(--legal-primary);
        }

        .legal-content-page .legal-accent-bg {
          background: color-mix(in srgb, var(--legal-primary) 11%, white);
          color: var(--legal-primary);
        }

        .dark .legal-content-page .legal-accent-bg {
          background: color-mix(in srgb, var(--legal-primary) 17%, #0f172a);
          color: color-mix(in srgb, var(--legal-primary) 65%, white);
        }

        .legal-content-page .legal-selected {
          border-color: var(--legal-primary);
          background: var(--legal-primary);
          color: white;
          box-shadow: 0 5px 14px color-mix(in srgb, var(--legal-primary) 23%, transparent);
        }

        .legal-content-page .legal-unselected:hover {
          border-color: var(--legal-primary);
          background: color-mix(in srgb, var(--legal-primary) 7%, white);
        }

        .dark .legal-content-page .legal-unselected:hover {
          background: color-mix(in srgb, var(--legal-primary) 12%, #1e293b);
        }

        .legal-content-page .legal-link {
          color: var(--legal-primary);
        }

        .legal-content-page .legal-link:hover {
          filter: brightness(.8);
        }

        .legal-content-page .legal-list-marker li::marker {
          color: var(--legal-primary);
        }

        .legal-content-page .legal-progress-fill {
          background: var(--legal-primary);
        }

        .legal-content-page textarea {
          scrollbar-width: thin;
          scrollbar-color: #94a3b8 transparent;
        }

        .legal-content-page textarea::-webkit-scrollbar {
          width: 8px;
        }

        .legal-content-page textarea::-webkit-scrollbar-thumb {
          background: #94a3b8;
          border-radius: 20px;
        }

        .legal-content-page textarea::-webkit-scrollbar-track {
          background: transparent;
        }

        @keyframes legal-float {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(12px, -14px, 0); }
        }

        @keyframes legal-fade-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .legal-float {
          animation: legal-float 10s ease-in-out infinite;
        }

        .legal-fade-up {
          animation: legal-fade-up .45s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .legal-content-page *,
          .legal-content-page *::before,
          .legal-content-page *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      {/* Animated background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full blur-3xl legal-float"
        style={{
          background: 'color-mix(in srgb, var(--legal-primary) 12%, transparent)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-[420px] -z-10 h-60 w-60 rounded-full blur-3xl legal-float"
        style={{
          background: 'color-mix(in srgb, var(--legal-primary) 9%, transparent)',
        }}
      />

      <div className="legal-fade-up w-full">
        {/* Page heading */}
        <header className="mb-7 flex w-full flex-wrap items-center justify-between gap-5">
          <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
            <div className="legal-accent-bg flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
              <FileText size={23} strokeWidth={1.9} />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-2xl">
                  Legal Content
                </h1>

                <span
                  className="rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider"
                  style={{
                    borderColor: 'color-mix(in srgb, var(--legal-primary) 30%, transparent)',
                    background: 'color-mix(in srgb, var(--legal-primary) 9%, transparent)',
                    color: 'var(--legal-primary)',
                  }}
                >
                  Legal & Compliance
                </span>
              </div>

              <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">
                Edit the Terms and Conditions and Privacy Policy shown in the mobile app.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void handleRefresh()}
            disabled={loading || saving}
            className={`${primaryButton} shrink-0`}
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </header>

        {/* Audience and document selectors */}
        <div className="mb-7 grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm shadow-slate-900/[0.03] backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/90 md:grid-cols-2 md:p-6">
          <div className="min-w-0">
            <div className="mb-4 flex items-center gap-2">
              <Users size={19} className="legal-accent" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Audience</h2>
            </div>

            <div className="flex flex-wrap gap-3">
              {audiences.map((option) => {
                const selected = audience === option

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedDocument(option, type)}
                    disabled={loading || saving}
                    aria-pressed={selected}
                    className={`${selectorBase} ${
                      selected
                        ? 'legal-selected'
                        : 'legal-unselected border-slate-300 bg-white text-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {option === 'customer' ? <Users size={19} /> : <UserRound size={19} />}
                    {option === 'customer' ? 'Customer' : 'Helper'}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="min-w-0 border-t border-slate-200 pt-5 dark:border-slate-700 md:border-l md:border-t-0 md:pl-6 md:pt-0">
            <div className="mb-4 flex items-center gap-2">
              <FileText size={19} className="legal-accent" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Document</h2>
            </div>

            <div className="flex flex-wrap gap-3">
              {documentTypes.map((option) => {
                const selected = type === option

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedDocument(audience, option)}
                    disabled={loading || saving}
                    aria-pressed={selected}
                    className={`${selectorBase} ${
                      selected
                        ? 'legal-selected'
                        : 'legal-unselected border-slate-300 bg-white text-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {option === 'terms' ? <FileText size={19} /> : <ShieldCheck size={19} />}

                    {option === 'terms' ? 'Terms and Conditions' : 'Privacy Policy'}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div
            className="mb-5 flex items-center gap-3 rounded-xl border p-4 text-sm font-medium"
            style={{
              borderColor: 'color-mix(in srgb, var(--legal-primary) 25%, transparent)',
              background: 'color-mix(in srgb, var(--legal-primary) 7%, transparent)',
              color: 'var(--legal-primary)',
            }}
          >
            <RefreshCw size={17} className="animate-spin" />
            Loading legal documents...
          </div>
        )}

        {/* Load error */}
        {loadError && (
          <div
            role="alert"
            className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/50 dark:text-red-200"
          >
            <div className="flex min-w-0 items-center gap-2">
              <AlertTriangle size={18} className="shrink-0" />
              <span>{loadError}</span>
            </div>

            <button
              type="button"
              onClick={() => void loadDocuments()}
              disabled={loading}
              className={primaryButton}
            >
              <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
              Retry
            </button>
          </div>
        )}

        {/* Main editor */}
        <div className="overflow-visible rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-900/[0.04] dark:border-slate-700 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-700 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <div className="legal-accent-bg flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                <FileText size={20} />
              </div>

              <div className="min-w-0">
                <h2 className="break-words text-base font-bold text-slate-950 dark:text-white">
                  {title}
                </h2>

                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {audience === 'customer' ? 'Customer document' : 'Helper document'}
                </p>
              </div>
            </div>

            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold"
              style={{
                borderColor: 'color-mix(in srgb, var(--legal-primary) 28%, transparent)',
                background: 'color-mix(in srgb, var(--legal-primary) 8%, transparent)',
                color: 'var(--legal-primary)',
              }}
            >
              <ShieldCheck size={14} />
              Legal document
            </span>
          </div>

          <div className="p-4 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="legal-content-editor"
                className="text-sm font-bold text-slate-900 dark:text-white"
              >
                Document Content
              </label>

              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Sparkles size={14} className="legal-accent" />
                Plain text and Markdown supported
              </span>
            </div>

            <textarea
              id="legal-content-editor"
              value={draft}
              onChange={(event) => {
                setDraft(event.target.value.slice(0, MAX_CONTENT_LENGTH))

                setValidationError('')
                setNotice(null)
              }}
              disabled={loading || !activeDocument}
              maxLength={MAX_CONTENT_LENGTH}
              placeholder={
                loading
                  ? 'Loading legal document...'
                  : loadError
                    ? 'The document editor is unavailable until legal content can be loaded.'
                    : !activeDocument
                      ? 'No document is available for this selection.'
                      : 'Enter legal content using plain text and Markdown...'
              }
              spellCheck
              className="block min-h-[380px] max-h-[65vh] w-full resize-y overflow-y-auto rounded-xl border border-slate-300 bg-white p-5 font-mono text-sm leading-7 text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[var(--primary-color)] focus:ring-4 focus:ring-[var(--primary-color)]/10 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:disabled:bg-slate-900"
            />

            {validationError && (
              <p
                role="alert"
                className="mt-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-200"
              >
                {validationError}
              </p>
            )}

            {/* Character count */}
            <div className="mt-4 flex flex-col gap-3 border-b border-slate-200 pb-5 dark:border-slate-700 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <FileText size={16} className="legal-accent" />

                <span>
                  <strong className="font-bold text-slate-900 dark:text-white">
                    {draft.length.toLocaleString()}
                  </strong>
                  {' / '}
                  {MAX_CONTENT_LENGTH.toLocaleString()}
                  {' characters'}
                </span>
              </div>

              <div
                className={`h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800 sm:max-w-48 ${
                  draft.length > MAX_CONTENT_LENGTH * 0.9 ? 'bg-amber-100 dark:bg-amber-950' : ''
                }`}
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    draft.length > MAX_CONTENT_LENGTH * 0.9 ? 'bg-amber-500' : 'legal-progress-fill'
                  }`}
                  style={{
                    width: `${Math.min((draft.length / MAX_CONTENT_LENGTH) * 100, 100)}%`,
                  }}
                />
              </div>
            </div>

            {/* Document metadata */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/60">
                <Clock3 size={17} className="legal-accent mt-0.5 shrink-0" />

                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Last Saved
                  </p>

                  <p className="mt-1 break-words text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {formatSavedAt(activeDocument?.updatedAt ?? null)}
                  </p>
                </div>
              </div>

              <div className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/60">
                <Users size={17} className="legal-accent mt-0.5 shrink-0" />

                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Last Updated By
                  </p>

                  <p className="mt-1 break-words text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {activeDocument?.updatedBy ?? 'â€”'}
                  </p>
                </div>
              </div>

              <div className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/60">
                <ShieldCheck size={17} className="legal-accent mt-0.5 shrink-0" />

                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Version
                  </p>

                  <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {activeDocument?.version ?? 'â€”'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Version conflict */}
        {versionConflict && (
          <div
            role="alert"
            className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle size={18} className="shrink-0 text-amber-600 dark:text-amber-400" />

              <span>Another admin updated this text. Reload to see the latest version.</span>
            </div>

            <button
              type="button"
              onClick={() => void handleRefresh()}
              disabled={loading}
              className={secondaryButton}
            >
              <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
              {loading ? 'Reloading...' : 'Reload Document'}
            </button>
          </div>
        )}

        {/* Status notices */}
        {notice && (
          <div
            role={notice.kind === 'error' ? 'alert' : 'status'}
            className={`mt-5 flex items-center gap-3 rounded-xl border p-4 text-sm ${
              notice.kind === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                : 'border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200'
            }`}
          >
            {notice.kind === 'success' ? (
              <CheckCircle2 size={18} className="shrink-0" />
            ) : (
              <AlertTriangle size={18} className="shrink-0" />
            )}

            <span>{notice.text}</span>
          </div>
        )}

        {/* Bottom actions */}
        <div className="mt-6 flex flex-col-reverse gap-3 pb-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => setPreviewOpen(true)}
            disabled={!activeDocument || loading}
            className={secondaryButton}
          >
            <Eye size={18} />
            Preview
          </button>

          <button
            type="button"
            onClick={() => setConfirmSave(true)}
            disabled={
              !activeDocument ||
              loading ||
              saving ||
              !changed ||
              isBlank ||
              draft.length > MAX_CONTENT_LENGTH
            }
            className={primaryButton}
          >
            <Save size={18} />
            Save Changes
          </button>
        </div>
      </div>

      {/* Save confirmation modal */}
      {confirmSave && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-save-title"
          className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-slate-950/55 p-4 backdrop-blur-sm"
        >
          <div className="my-auto w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-950/20 dark:border-slate-700 dark:bg-slate-900">
            <div className="h-1.5" style={{ background: 'var(--legal-primary)' }} />

            <div className="p-6">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                  <AlertTriangle size={22} />
                </span>

                <div className="min-w-0">
                  <h2
                    id="legal-save-title"
                    className="text-lg font-bold text-slate-950 dark:text-white"
                  >
                    Save legal document?
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    This text goes live immediately and replaces the current document. Please verify
                    your changes before continuing.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setConfirmSave(false)}
                  aria-label="Close confirmation"
                  className="ml-auto rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setConfirmSave(false)}
                  className={secondaryButton}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void save()}
                  className={primaryButton}
                >
                  <Save size={16} />
                  {saving ? 'Saving...' : 'Confirm Save'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Markdown preview modal */}
      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-preview-title"
          className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-slate-950/55 p-4 backdrop-blur-sm"
        >
          <div className="my-auto flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-950/20 dark:border-slate-700 dark:bg-slate-900">
            <div className="h-1.5 shrink-0" style={{ background: 'var(--legal-primary)' }} />

            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-slate-700 dark:bg-slate-800/70 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <span className="legal-accent-bg flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                  <Eye size={19} />
                </span>

                <div className="min-w-0">
                  <h2
                    id="legal-preview-title"
                    className="break-words text-base font-bold text-slate-950 dark:text-white"
                  >
                    Document Preview
                  </h2>

                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {audience === 'customer' ? 'Customer' : 'Helper'}
                    {' Â· '}
                    {title}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close preview"
                className="shrink-0 rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-8">
              <MarkdownPreview content={draft} />
            </div>

            <div className="flex shrink-0 justify-end border-t border-slate-200 bg-slate-50 px-5 py-4 dark:border-slate-700 dark:bg-slate-800/60">
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className={secondaryButton}
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
