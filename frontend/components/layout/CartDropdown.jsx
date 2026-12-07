"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

export default function CartDropdown({ onClose }) {
  const { items, totalPrice, updateQuantity, removeItem, clearCart } = useCart();

  return (
    <div className="absolute right-0 top-full z-40 mt-2 w-[22rem] max-w-[90vw] overflow-hidden rounded-xl border border-line bg-panel shadow-2xl shadow-void/60">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <h2 className="font-display text-sm font-bold uppercase tracking-wide text-paper">
          Your Cart
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close cart"
          className="text-mute transition-colors hover:text-paper"
        >
          <X size={16} />
        </button>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-2 px-6 py-10 text-center">
          <ShoppingBag size={26} className="text-line" />
          <p className="text-sm text-mute">
            Your cart is empty. Add something from the catalog to see it here.
          </p>
        </div>
      ) : (
        <>
          <ul className="max-h-80 divide-y divide-line overflow-y-auto">
            {items.map((item) => (
              <li key={item.id} className="flex gap-3 px-4 py-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md bg-panel-2">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1">
                  <p className="line-clamp-1 text-sm text-paper">{item.name}</p>
                  <p className="font-mono text-xs text-mute">{formatPrice(item.price)}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="flex h-6 w-6 items-center justify-center rounded border border-line text-mute transition-colors hover:border-mute hover:text-paper"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-4 text-center font-mono text-xs text-paper">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="flex h-6 w-6 items-center justify-center rounded border border-line text-mute transition-colors hover:border-mute hover:text-paper"
                    >
                      <Plus size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name} from cart`}
                      className="ml-auto text-mute transition-colors hover:text-rose-400"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-line px-4 py-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm text-mute">Subtotal</span>
              <span className="font-mono text-base font-semibold text-paper">
                {formatPrice(totalPrice)}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={onClose}
              className="block w-full rounded-lg bg-signal py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-signal-dim"
            >
              Checkout
            </Link>
            <button
              type="button"
              onClick={clearCart}
              className="mt-2 w-full text-center text-xs text-mute transition-colors hover:text-paper"
            >
              Clear cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}
