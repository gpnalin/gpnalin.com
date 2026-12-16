import Link from "next/link";
import { Icon } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <main id="main" className="wrap missing">
      <h1>
        Page not found<span>.</span>
      </h1>
      <Link href="/" className="more">
        <Icon name="left" size={16} /> Back home
      </Link>
    </main>
  );
}
