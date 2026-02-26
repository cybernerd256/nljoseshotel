
import { getPayload } from 'payload'
import config from '@/payload.config'
import { NextRequest, NextResponse } from 'next/server'

export const POST = async (req: NextRequest) => {
  const payload = await getPayload({ config })
  const body = (await req.json()) as {
    name?: string
    email?: string
    phone?: string
    apartment?: string
    message?: string
  }
  const { name, email, phone, apartment, message } = body

  if (!name || !email || !message) {
    return NextResponse.json({ message: 'Missing required fields' }, { status: 400 })
  }

  try {
    const data: Record<string, unknown> = {
      name,
      email,
      phone,
      message,
      status: 'new',
    }

    if (apartment) {
      data.apartment = apartment
    }

    const inquiry = await payload.create({
      collection: 'inquiries',
      data,
    })

    return NextResponse.json({ message: 'Inquiry submitted successfully', inquiry }, { status: 201 })
  } catch (error) {
    console.error('Error submitting inquiry:', error)
    return NextResponse.json({ message: 'Failed to submit inquiry' }, { status: 500 })
  }
}
