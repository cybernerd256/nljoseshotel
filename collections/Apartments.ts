import type { CollectionConfig } from 'payload'
import { isAdmin, isAdminOrEditor } from '../lib/access'

export const Apartments: CollectionConfig = {
  slug: 'apartments',
  admin: {
    useAsTitle: 'title',
    group: 'Property Management',
    defaultColumns: ['title', 'price', 'status', 'isFeatured'],
    description: 'Manage apartment listings',
  },
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          admin: { width: '60%' },
        },
        {
          name: 'slug',
          type: 'text',
          required: true,
          unique: true,
          admin: {
            width: '40%',
            description: 'URL-friendly name (e.g., deluxe-one-bedroom)',
          },
        },
      ],
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'published',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'isFeatured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Show on the homepage featured section',
      },
    },
    {
      name: 'description',
      type: 'richText',
      required: true,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'price',
          type: 'number',
          required: true,
          admin: {
            description: 'Price per night in USD',
            width: '33%',
          },
        },
        {
          name: 'bedrooms',
          type: 'number',
          required: true,
          defaultValue: 1,
          admin: { width: '33%' },
        },
        {
          name: 'bathrooms',
          type: 'number',
          required: true,
          defaultValue: 1,
          admin: { width: '33%' },
        },
      ],
    },
    {
      name: 'sqft',
      type: 'number',
      admin: {
        description: 'Size in square feet',
      },
    },
    {
      name: 'images',
      type: 'array',
      label: 'Gallery Images',
      admin: {
        description: 'First image is used as the cover photo',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    {
      name: 'amenities',
      type: 'relationship',
      relationTo: 'amenities',
      hasMany: true,
    },
  ],
}
