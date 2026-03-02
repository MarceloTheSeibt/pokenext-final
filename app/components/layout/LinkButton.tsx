import Link from "next/link";

interface LinkButtonProps {
    href: string,
    innerHtml: string,
    className: string
}

export default function LinkButton({ href, innerHtml, className = "" }: LinkButtonProps) {
    return (
        <Link
            href={href}
            className={`flex w-fit h-fit justify-center items-center
            py-2 px-4 bg-white text-mist-700 rounded-md font-bold text-lg
            ${className}`}>
            {innerHtml}
        </Link>
    )
}