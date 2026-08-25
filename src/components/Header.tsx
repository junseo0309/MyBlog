import Link from "next/link";

export default function Header(){
    return (
        <header>
            <Link href="/">bluepeach.log</Link>

            <nav>
                <Link href="/">Home</Link>
                <Link href="/posts">Posts</Link>
            </nav>
        </header>
    );
}