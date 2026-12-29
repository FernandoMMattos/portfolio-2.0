import Link from "next/link";

const Footer = () => {
  return (
    <footer className="border-t border-[var(--secondary)] p-6 text-center text-sm text-[var(--text-secondary)]">
      Created by{" "}
      <Link
        href="https://github.com/FernandoMMattos"
        className="text-[var(--text)] underline-offset-4 hover:underline"
      >
        @FernandoMMattos
      </Link>
    </footer>
  );
};

export default Footer;
