import { RunProvider } from '@/context/RunProvider'
import RunLayoutClient from '@/components/layout/RunLayoutClient'

export default async function RunLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return (
    <RunProvider id={id}>
      <RunLayoutClient>{children}</RunLayoutClient>
    </RunProvider>
  )
}
