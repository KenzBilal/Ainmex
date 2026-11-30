import type { Metadata } from "next";
import { Suspense } from "react";
import ContactForm from "./ContactForm";
import { getProductBySlug } from "@/data/products";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact AINMEX for industrial equipment enquiries, product quotes, or technical sourcing support.",
};

type ContactPageProps = {
  searchParams: Promise<{ product?: string }>;
};

async function ContactContent({ searchParams }: ContactPageProps) {
  const { product: productSlug } = await searchParams;
  const product = productSlug ? getProductBySlug(productSlug) : undefined;

  return <ContactForm productName={product?.name} productPartNumber={product?.partNumber} />;
}

export default function ContactPage(props: ContactPageProps) {
  return (
    <Suspense fallback={<ContactForm />}>
      <ContactContent {...props} />
    </Suspense>
  );
}
