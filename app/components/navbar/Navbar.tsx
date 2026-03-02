import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="flex flex-row w-screen h-24 justify-between bg-slate-700 drop-shadow-xl drop-shadow-slate-800">
            <div className="flex flex-row items-center justify-center gap-4 ml-24">
                <Image src={"/images/pokeball.png"} alt="pokeball" height={60} width={60} />
                <h1 className="text-white text-2xl">PokéNext</h1>
            </div>
            <ul className="flex flex-row w-fit h-full gap-x-4 mr-24 items-center text-white text-xl">
                <li className="group flex flex-col">
                    <Link href={"/"} className="flex py-2 px-3 items-center justify-center" >
                        Home
                    </Link>
                    <div className="w-full h-1.5 bg-white scale-0 group-hover:scale-100 transition-transform duration-150"></div>
                </li>
                <li className="group flex box-content flex-col h-fit w-fit">
                    <Link href={"/about"} className="flex box-content py-2 px-3 items-center justify-center" >
                        Sobre
                    </Link>
                    <div className="w-full h-1.5 bg-white scale-0 group-hover:scale-100 transition-transform duration-150"></div>
                </li>
            </ul>
        </nav>
    )
}