
import { NotFoundPage } from '@payloadcms/next/views'
import config from '@/payload.config'
import { importMap } from '../importMap'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export const revalidate = 0

const NotFound = async () => {
  return (
    <NotFoundPage
      config={config}
      importMap={importMap}
      params={Promise.resolve({ segments: [] })}
      searchParams={Promise.resolve({})}
    />
  )
}

export default NotFound
