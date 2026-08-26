import Link from "next/link";

export default function Header(){
    return (
        <header className="border-b border-zinc-200">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
            <Link
                href="/"
                className="text-base font-semibold tracking-tight text-zinc-900 transition-colors hover:text-zinc-600"
            >
                bluepeach.log
            </Link>

            <nav className="flex items-center gap-5 text-sm font-medium text-zinc-600 sm:gap-6">
                <Link className="transition-colors hover:text-zinc-950" href="/">Home</Link>
                <Link className="transition-colors hover:text-zinc-950" href="/posts">Posts</Link>
            </nav>
            </div>
        </header>
    );
}
