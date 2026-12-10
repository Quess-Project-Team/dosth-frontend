import { Link } from 'react-router-dom'
import { ROUTE_PATHS } from '../../routes/routePaths'

type PolicyDocumentProps = {
  title: string
}

export default function PolicyDocument({ title }: PolicyDocumentProps) {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-12">
      <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
      <p className="mt-4 text-sm leading-6 text-slate-600">
        The official {title} document has not been published in this app yet. Please contact your
        administrator for the approved document.
      </p>
      <Link
        to={ROUTE_PATHS.categories}
        className="mt-6 w-fit font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        Return to Categories &amp; Pricing
      </Link>
    </main>
  )
}
