import SignUpSuccessClient from './SignUpSuccessClient'

export const dynamic = 'force-dynamic'

type PageProps = {
  searchParams?: {
    email?: string
  }
}

export default function Page({ searchParams }: PageProps) {
  const email =
    typeof searchParams?.email === 'string' ? searchParams.email.trim() : ''
  return <SignUpSuccessClient email={email} />
}
