import type { Metadata } from "next";
import { FullScreenStorefront } from "@/components/storefront/FullScreenStorefront";

export const metadata: Metadata = {
  title: "Storefront Preview | QubeGrid Theme Editor",
};

export default function PreviewPage() {
  return <FullScreenStorefront />;
}
