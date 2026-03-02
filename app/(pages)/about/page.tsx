import Container from "@/app/components/Container";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sobre"
}

export default function About() {
    return (
        <Container className="px-48! py-48! h-screen!">
            <div className="flex w-full h-full justify-center text-2xl">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Assumenda, nemo? Voluptatem distinctio illo, porro fugiat necessitatibus asperiores maiores officiis non aut nam quia tenetur, fugit pariatur, accusamus suscipit rerum dicta.
            </div>
        </Container>
    )
}