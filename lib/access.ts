
import type { Access, AccessArgs, FieldAccess } from 'payload'

interface User {
  id: string
  role?: 'admin' | 'editor' | string
  email?: string
}

export const isAdmin: Access = ({ req: { user } }: AccessArgs<User>) => {
  return Boolean(user?.role === 'admin')
}

export const isEditor: Access = ({ req: { user } }: AccessArgs<User>) => {
  return Boolean(user?.role === 'editor')
}

export const isAdminOrEditor: Access = ({ req: { user } }: AccessArgs<User>) => {
  return Boolean(user?.role === 'admin' || user?.role === 'editor')
}

export const isAdminField: FieldAccess = ({ req: { user } }) => {
  return Boolean(user?.role === 'admin')
}

export const isAdminOrSelf: Access = ({ req: { user } }: AccessArgs<User>) => {
  if (!user) {
    return false
  }

  if (user.role === 'admin') {
    return true
  }

  return {
    id: {
      equals: user.id,
    },
  }
}

export const isAdminOrEditorOrPublished: Access = ({ req: { user } }: AccessArgs<User>) => {
  if (user && (user.role === 'admin' || user.role === 'editor')) {
    return true
  }

  return {
    status: {
      equals: 'published',
    },
  }
}

export const isAdminOrPublished: Access = ({ req: { user } }: AccessArgs<User>) => {
  if (user && user.role === 'admin') {
    return true
  }

  return {
    status: {
      equals: 'published',
    },
  }
}
