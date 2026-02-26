import React from 'react'
import { RichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

interface RichTextRendererProps {
  content: SerializedEditorState | null | undefined
  className?: string
}

export default function RichTextRenderer({ content, className = '' }: RichTextRendererProps) {
  if (!content) return null

  return (
    <div className={`prose prose-slate prose-lg max-w-none 
      prose-headings:text-slate-900 prose-headings:font-bold
      prose-p:text-slate-600 prose-p:leading-relaxed
      prose-a:text-primary prose-a:font-semibold prose-a:no-underline hover:prose-a:underline
      prose-img:rounded-2xl prose-img:shadow-lg
      prose-blockquote:border-l-primary prose-blockquote:bg-slate-50 prose-blockquote:rounded-r-xl prose-blockquote:py-2 prose-blockquote:px-6
      prose-li:text-slate-600
      prose-strong:text-slate-800
      ${className}`}
    >
      <RichText data={content} />
    </div>
  )
}
