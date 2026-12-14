import { pageMetadata } from "@/lib/seo";
import VisualLab from '../components/visual-lab/VisualLab';

export function generateMetadata() {
  return pageMetadata("/visual-lab");
}

export default function VisualLabPage() {
  return <VisualLab />;
}
