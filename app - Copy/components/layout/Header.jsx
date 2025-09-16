'use client'

import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white border-b shadow-sm p-4 flex justify-between items-center">
      <Link href="/" className="text-xl font-bold">ShopSite</Link>
      <nav className="flex gap-4">
        <Link href="/products">Products</Link>
        <Link href="/cart">Cart</Link>
        <Link href="/account">Account</Link>
      </nav>
    </header>
  )
}
