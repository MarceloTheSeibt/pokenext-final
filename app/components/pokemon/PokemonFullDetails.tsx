'use client'

import axios from "axios"
import Image from "next/image";
import PokemonTypeCard from "./PokemonTypeCard";
import { useParams } from "next/navigation";
import { useQuery } from "react-query";

// interface PokemonFullDetailsProps {
//     pokemonData: AxiosResponse<{ 
//         id: string,
//         name: string,
//         types: [{type: {name: string }}],
//         sprites: SpritesType,
//         height: string,
//         weight: string
//     }>
// }

export default function PokemonFullDetails() {

    const { pokemonId } = useParams();
    
    const { data } = useQuery({
        queryKey: ["pokemon", pokemonId],
        queryFn: () => axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`)
    });

    let prettyId = data?.data.id;

    if(Number(data?.data.id) < 10) {
        prettyId = '00' + data?.data.id;
    }
    else if(Number(data?.data.id) < 100) {
        prettyId = '0' + data?.data.id;
    };

    
    return (
            <div className="flex flex-col w-80 h-fit p-8 items-center">
                <div className="text-4xl font-bold bg-mist-800 text-white py-4 px-6 capitalize">
                    {data?.data.name}
                </div>
                <div className="mt-4">
                    {data &&
                        <Image 
                            src={`${data.data.sprites.other["official-artwork"].front_default}`} 
                            alt={data.data.name}
                            height={400}
                            width={400} 
                        />
                    }
                </div>
                <div className="flex flex-col items-center gap-2">
                    <h1 className="font-bold text-xl">Número:</h1>
                    <h1 className="text-lg">#{prettyId}</h1>
                </div>
                <div className="flex w-full text-xl font-bold justify-center">
                    Tipo:
                </div>
                <div className="flex flex-row flex-wrap w-full h-fit justify-center gap-4 mt-4">
                    {data?.data.types.map((type: {type: {name: string}}) => (
                        <div key={type.type.name}>
                            <PokemonTypeCard pokemonType={type.type.name} />
                        </div>
                    ))}
                </div>
                <div className="flex flex-row w-full h-fit justify-around items-center mt-4">
                    <div className="flex flex-col">
                        <h1 className="text-xl font-bold">Altura:</h1>
                        <h1>{Number(data?.data.height)*10} cm</h1>
                    </div>
                    <div className="w-0.5 h-12 bg-slate-600">

                    </div>
                    <div className="flex flex-col">
                        <h1 className="text-xl font-bold">Peso:</h1>
                        <h1>{Number(data?.data.weight)/10} kg</h1>
                    </div>
                </div>
            </div>
    )
}