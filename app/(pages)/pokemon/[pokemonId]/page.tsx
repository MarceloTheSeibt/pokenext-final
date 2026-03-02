import axios from 'axios';
import Container from "@/app/components/Container";
import PokemonFullDetails from "@/app/components/pokemon/PokemonFullDetails";

interface GenerateMetadataProps {
    params: Promise<{pokemonId: string}>
}


export async function generateMetadata({ params }: GenerateMetadataProps) {
    const pokemonId  = (await params).pokemonId;

    const data = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`);
    const prettyName = data.data.name.slice(0, 1).toUpperCase() + data.data.name.slice(1)

    return (
        {
            title: prettyName,
            description: `Detalhes do ${prettyName}`
        }
    )
}

export default function PokemonDetails() {    
    return (
        <Container className="">
            {
                <div>
                    <PokemonFullDetails />
                </div>
            }
        </Container>
    )
}