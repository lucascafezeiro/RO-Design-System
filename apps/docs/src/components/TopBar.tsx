import { Link } from "react-router-dom";
import { BookOpen, Github, Menu } from "lucide-react";
import { VersionSelect } from "./VersionSelect";

/** Barra superior: marca, seletor de versão e link do GitHub. */
export function TopBar({ onToggleMenu }: { onToggleMenu: () => void }) {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-screen-2xl items-center gap-3 px-4 md:px-8">
        <button
          type="button"
          onClick={onToggleMenu}
          className="inline-flex size-10 items-center justify-center rounded-md text-zinc-700 hover:bg-zinc-100 md:hidden"
          aria-label="Abrir menu"
        >
          <Menu className="size-5" />
        </button>

        <Link to="/" className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-blue-600 text-white">
            <BookOpen className="size-4" />
          </span>
          <span className="text-sm font-semibold text-zinc-900 sm:text-base">
            RO <span className="text-zinc-500">Design System</span>
          </span>
        </Link>

        <div className="ml-auto flex items-center gap-3">
          <VersionSelect />
          <a
            href="https://github.com/lucascafezeiro/RO-Design-System"
            target="_blank"
            rel="noreferrer"
            className="inline-flex size-9 items-center justify-center rounded-md text-zinc-600 hover:bg-zinc-100"
            aria-label="Repositório no GitHub"
          >
            <Github className="size-5" />
          </a>
        </div>
      </div>
    </header>
  );
}
