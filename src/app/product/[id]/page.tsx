import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Catalog from '@/components/Catalog';
import { PRODUCTS, getProduct } from '@/lib/products';

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return { title: 'Товар не знайдено — 7 СОРОК' };
  return {
    title: `${product.name} — 7 СОРОК`,
    description: `${product.weight} г · ${product.kcal} ккал / 100 г. Склад: ${product.ingredients}`,
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();
  return <Catalog initialOpenId={id} />;
}
