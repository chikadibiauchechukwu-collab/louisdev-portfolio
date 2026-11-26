export default function Footer() {
  return (
    <footer className="border-t border-line py-10 text-sm text-muted">
      <div className="wrap flex flex-col justify-between gap-3 sm:flex-row">
        <p>© {new Date().getFullYear()} Louis Dev. All rights reserved.</p>
        <a href="/#top" className="link-u w-fit hover:text-paper">
          Back to top
        </a>
      </div>
    </footer>
  );
}
