import type { CartItem } from "../context/CartContext";

interface BuildWhatsappOrderUrlProps {
  phone?: string;
  storeName: string;
  items: CartItem[];
  totalAmount: number;
}

function formatWhatsAppPhone(rawPhone?: string) {
  if (!rawPhone) return null;

  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length < 7) return null;

  if (digits.length === 10 && digits.startsWith("3")) {
    return `57${digits}`;
  }

  return digits;
}

export function buildWhatsappOrderUrl({
  phone,
  storeName,
  items,
  totalAmount,
}: BuildWhatsappOrderUrlProps) {
  const formattedPhone = formatWhatsAppPhone(phone);

  if (!formattedPhone || items.length === 0) return null;

  const lines: string[] = [
    `Hola *${storeName}*, quiero hacer el siguiente pedido:`,
    "",
  ];


  items.forEach((item, index) => {
    lines.push(
      `${index + 1}. *${item.nameProduct}* — $${item.totalValue.toLocaleString("es-CO")}`
    );

    if (item.additionals.length > 0) {
      item.additionals.forEach((extra) => {
        lines.push(`   • ${extra.quantity}x ${extra.name}`);
      });
    }
  });

  lines.push("");
  lines.push(`*Total a pagar: $${totalAmount.toLocaleString("es-CO")}*`);

  const message = lines.join("\n");
  return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;

}
