import { redirect } from 'next/navigation'

export default function NotFoundPage() {
  console.log('REQUESTED PAGE NOT FOUND')
  redirect('/')
}
