import Container from "./components/Container";
import LinkButton from "./components/layout/LinkButton";

export default function NotFound() {
    return (
        <Container className="bg-linear-to-t from-slate-700 via-white to-slate-700">
            <div className="flex flex-col w-full h-screen items-center gap-8 p-60 drop-shadow-md">
                <h1 className="text-black text-2xl">
                    Página não encontrada
                </h1>
                <LinkButton className="bg-mist-700! text-white!" href="/" innerHtml="Voltar" />
            </div>
        </Container>
    )
}