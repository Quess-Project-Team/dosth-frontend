import { createElement, useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { AlertTriangle, Eye, Save, X, RefreshCw } from 'lucide-react'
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
      nodes.push({ kind: 'paragraph', content: paragraph.join(' ') })
      paragraph = []
    }
  }

  const flushList = () => {
    if (listKind && list.length) {
      nodes.push({ kind: listKind, items: list })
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
            className="text-blue-700 underline dark:text-blue-300"
          >
            {link[1]}
          </a>
        ) : (
          token
        ),
      )
    } else if (/^(\*\*|__)/.test(token)) {
      output.push(<strong key={`${keyPrefix}-${index}`}>{token.slice(2, -2)}</strong>)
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
    <div className="max-h-[70vh] overflow-y-auto text-sm leading-7 text-slate-800 dark:text-slate-100">
      {nodes.map((node, index) => {
        if (node.kind === 'rule') {
          return <hr key={index} className="my-4 border-slate-300 dark:border-slate-600" />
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
              className: `${classes} my-3`,
            },
            renderInline(node.content, `heading-${index}`),
          )
        }

        if (node.kind === 'unordered-list' || node.kind === 'ordered-list') {
          const List = node.kind === 'unordered-list' ? 'ul' : 'ol'

          return (
            <List
              key={index}
              className={`my-3 space-y-1 pl-6 ${List === 'ul' ? 'list-disc' : 'list-decimal'}`}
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
  const skipPopStateRef = useRef(false)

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

      for (const document of loaded) {
        next.set(keyFor(document.audience, document.type), document)
      }

      setDocuments(next)

      const selected = next.get(keyFor(selectionRef.current.audience, selectionRef.current.type))

      if (selected) setDraft(selected.content)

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

  const setSelectedDocument = (nextAudience: LegalAudience, nextType: LegalDocumentType) => {
    if (nextAudience === audience && nextType === type) return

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

    const currentUrl = window.location.href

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

    const guardBrowserNavigation = (event: PopStateEvent) => {
      if (skipPopStateRef.current) {
        skipPopStateRef.current = false
        return
      }

      event.stopImmediatePropagation()

      if (!window.confirm('You have unsaved changes. Leave this page and discard them?')) {
        window.history.pushState({ legalContentGuard: true }, '', currentUrl)
        return
      }

      skipPopStateRef.current = true
      window.dispatchEvent(new PopStateEvent('popstate', { state: window.history.state }))
    }

    window.addEventListener('beforeunload', warnOnUnload)
    window.addEventListener('popstate', guardBrowserNavigation, true)
    document.addEventListener('click', guardLinks, true)

    return () => {
      window.removeEventListener('beforeunload', warnOnUnload)
      window.removeEventListener('popstate', guardBrowserNavigation, true)
      document.removeEventListener('click', guardLinks, true)
    }
  }, [changed])

  const reloadCurrentDocument = async () => {
    const success = await loadDocuments()

    if (success) {
      setVersionConflict(false)
      setNotice({
        kind: 'success',
        text: 'Legal content reloaded successfully.',
      })
    }
  }

  const save = async () => {
    if (!activeDocument || !changed || isBlank || draft.length > MAX_CONTENT_LENGTH) {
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

  return (
    <section className="mx-auto w-full min-w-0 max-w-6xl text-slate-900 dark:text-slate-100">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold">Legal Content</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Edit the Terms and Conditions and Privacy Policy shown in the mobile app.
        </p>
      </header>

      <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-200">Audience</p>

          <div className="flex flex-wrap gap-3" aria-label="Select audience">
            {audiences.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSelectedDocument(option, type)}
                aria-pressed={audience === option}
                className={`min-w-0 max-w-full whitespace-normal break-words rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors ${
                  audience === option
                    ? 'border-blue-700 bg-blue-700 text-white hover:bg-blue-800'
                    : 'border-blue-700 bg-white text-blue-800 hover:bg-blue-50 dark:bg-slate-900 dark:text-blue-300 dark:hover:bg-slate-800'
                }`}
              >
                {option === 'customer' ? 'Customer' : 'Helper'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-200">Document</p>

          <div className="flex flex-wrap gap-3" aria-label="Select legal document">
            {documentTypes.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSelectedDocument(audience, option)}
                aria-pressed={type === option}
                className={`min-w-0 max-w-full whitespace-normal break-words rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors ${
                  type === option
                    ? 'border-blue-700 bg-blue-700 text-white hover:bg-blue-800'
                    : 'border-blue-700 bg-white text-blue-800 hover:bg-blue-50 dark:bg-slate-900 dark:text-blue-300 dark:hover:bg-slate-800'
                }`}
              >
                {option === 'terms' ? 'Terms and Conditions' : 'Privacy Policy'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loadError && (
        <div
          role="alert"
          className="mb-4 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200"
        >
          <p>{loadError}</p>
          <button
            type="button"
            onClick={() => void loadDocuments()}
            disabled={loading}
            className="mt-3 rounded-md bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800 disabled:opacity-60"
          >
            {loading ? 'Loading…' : 'Retry'}
          </button>
        </div>
      )}

      <label htmlFor="legal-content-editor" className="sr-only">
        {audience === 'customer' ? 'Customer' : 'Helper'} {title}
      </label>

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
            ? 'Loading legal document…'
            : loadError
              ? 'The document editor is unavailable until legal content can be loaded.'
              : 'Enter legal content using plain text and Markdown'
        }
        spellCheck
        className="min-h-[360px] w-full resize-y rounded-xl border border-slate-300 bg-white p-4 font-mono text-sm leading-6 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400"
      />

      {validationError && (
        <p
          role="alert"
          className="mt-2 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-200"
        >
          {validationError}
        </p>
      )}

      <div className="mt-3 flex flex-col gap-3 border-b border-slate-200 pb-4 text-sm sm:flex-row sm:items-center sm:justify-between dark:border-slate-700">
        <span className="text-slate-600 dark:text-slate-300">
          {draft.length.toLocaleString()} / {MAX_CONTENT_LENGTH.toLocaleString()} characters
        </span>

        <div className="flex flex-wrap gap-x-5 gap-y-2 text-slate-600 dark:text-slate-300">
          <span>Last saved: {formatSavedAt(activeDocument?.updatedAt ?? null)}</span>
          <span>Last updated by: {activeDocument?.updatedBy ?? '—'}</span>
          <span>Version: {activeDocument?.version ?? '—'}</span>
        </div>
      </div>

      {versionConflict && (
        <div
          role="alert"
          className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-red-50 p-4 text-sm text-red-800 dark:bg-red-950 dark:text-red-200"
        >
          <span>Another admin updated this text. Reload to see it.</span>

          <button
            type="button"
            onClick={() => void reloadCurrentDocument()}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-md border border-red-400 px-3 py-2 font-medium hover:bg-red-100 disabled:opacity-60 dark:border-red-700 dark:hover:bg-red-900"
          >
            <RefreshCw size={15} />
            {loading ? 'Reloading…' : 'Reload'}
          </button>
        </div>
      )}

      {notice && (
        <div
          role={notice.kind === 'error' ? 'alert' : 'status'}
          className={`mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg p-4 text-sm ${
            notice.kind === 'success'
              ? 'bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-200'
              : 'bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200'
          }`}
        >
          <span>{notice.text}</span>
        </div>
      )}

      <div className="mt-5 flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={() => setPreviewOpen(true)}
          disabled={!activeDocument || loading}
          className="inline-flex min-w-0 max-w-full items-center gap-2 whitespace-normal break-words rounded-lg border border-blue-700 px-5 py-2.5 text-sm font-semibold text-blue-800 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50 dark:text-blue-300 dark:hover:bg-slate-800"
        >
          <Eye size={17} />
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
          className="inline-flex min-w-0 max-w-full items-center gap-2 whitespace-normal break-words rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Save size={17} />
          Save Changes
        </button>
      </div>

      {confirmSave && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-save-title"
          className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4"
        >
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-slate-900">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 shrink-0 text-amber-600" size={22} />

              <div>
                <h2
                  id="legal-save-title"
                  className="text-lg font-semibold text-slate-900 dark:text-white"
                >
                  Save legal document?
                </h2>

                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  This text goes live immediately and replaces the current one.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setConfirmSave(false)}
                aria-label="Close confirmation"
                className="ml-auto rounded p-1 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmSave(false)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={saving}
                onClick={() => void save()}
                className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
              >
                {saving ? 'Saving…' : 'Confirm Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-preview-title"
          className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4"
        >
          <div className="w-full max-w-3xl rounded-xl bg-white p-5 shadow-xl dark:bg-slate-900 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2
                id="legal-preview-title"
                className="text-lg font-semibold text-slate-900 dark:text-white"
              >
                Preview — {audience === 'customer' ? 'Customer' : 'Helper'} {title}
              </h2>

              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close preview"
                className="rounded p-1 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X size={20} />
              </button>
            </div>

            <MarkdownPreview content={draft} />
          </div>
        </div>
      )}
    </section>
  )
}
