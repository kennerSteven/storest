"use client";

import { useState } from "react";
import type { StoredAdditionalFieldValues } from "@/schemas";
import type {
  OrderDetail,
  ProductDetailProps,
  SelectedExtra,
} from "../components/ProductDetail";
import { useCart } from "../context/CartContext";

export default function useProductDetail({
  product,
  onAdded,
}: ProductDetailProps) {
  const { addItem } = useCart();
  const [selectedExtras, setSelectedExtras] = useState<SelectedExtra[]>([]);
  const [order, setOrder] = useState<OrderDetail | null>(null);

  function handleChangeQuantity(
    extra: StoredAdditionalFieldValues,
    delta: number
  ) {
    const existing = selectedExtras.find((item) => item.id === extra.id);
    const current = existing?.quantity ?? 0;
    const next = current + delta;
    const max = extra.maxQuantity ?? Infinity;

    if (next < 0 || next > max) return;

    if (next === 0) {
      setSelectedExtras((prev) => prev.filter((item) => item.id !== extra.id));
      return;
    }

    if (existing) {
      setSelectedExtras((prev) =>
        prev.map((item) =>
          item.id === extra.id ? { ...item, quantity: next } : item
        )
      );
      return;
    }

    setSelectedExtras((prev) => [
      ...prev,
      { id: extra.id, name: extra.name, price: extra.price, quantity: next },
    ]);
  }

  const subtotal = selectedExtras.reduce(
    (acc, additional) => {
      const subTtotal = additional.price * additional.quantity;
      acc.subTotal += subTtotal;
      acc.products.push({
        name: additional.name,
        value: subTtotal,
      });
      return acc;
    },
    {
      subTotal: 0,
      products: [] as { name: string; value: number }[],
    }
  );

  const totalValue = subtotal.subTotal + product.price;

  function newOrder() {
    const newOrderDetail: OrderDetail = {
      nameProduct: product.name,
      description: product.description,
      additionals: selectedExtras,
      subtotal: subtotal.subTotal,
      detailsAdditionals: subtotal.products,
      totalValue,
    };

    setOrder(newOrderDetail);
    addItem({
      ...newOrderDetail,
      imageUrl: product.imageUrl,
    });
    onAdded?.();
  }

  return {
    totalValue,
    subtotal,
    order,
    newOrder,
    handleChangeQuantity,
    selectedExtras,
  };
}
