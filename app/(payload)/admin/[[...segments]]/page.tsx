import { RootPage } from '@payloadcms/next/views'
import config from '@/payload.config'
import { importMap } from '../importMap'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export const revalidate = 0

type Args = {
  params: Promise<{
    segments?: string[]
  }>
  searchParams: Promise<{
    [key: string]: string | string[]
  }>
}

const Page = async ({ params, searchParams }: Args) => {
  const resolvedParams = await params
  return (
    <RootPage
      config={config}
      importMap={importMap}
      params={Promise.resolve({ segments: resolvedParams.segments ?? [] })}
      searchParams={searchParams}
    />
  )
}

export default Page
