import { Icon } from "@/components/ui/Icons";
import { Contact } from "@/components/sections/Contact";

export function Footer() {
  return (
    <footer className="wrap">
      <Contact />
      <div className="colophon">
        <p>© {new Date().getFullYear()} Nalin Perera</p>
        <a href="#top">
          Back to top <Icon name="up" size={15} />
        </a>
      </div>
    </footer>
  );
}
