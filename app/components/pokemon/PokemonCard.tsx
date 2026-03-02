'use client'

import Image from "next/image";
import LinkButton from "../layout/LinkButton";
import { useQuery } from "react-query";
import axios from "axios";

interface PokemonCardProps {
    pokemonData: PokemonType
}

export default function PokemonCard({ pokemonData }: PokemonCardProps) {

    const { data } = useQuery({
        queryKey: ["pokemon", pokemonData],
        queryFn: () => axios.get(pokemonData.url)
    });

    const prettyName = pokemonData.name.slice(0, 1).toUpperCase() + pokemonData.name.slice(1)
    let prettyId = data?.data.id;

    if(Number(data?.data.id) < 10) {
        prettyId = '00' + data?.data.id;
    }
    else if(Number(data?.data.id) < 100) {
        prettyId = '0' + data?.data.id;
    };

    return (
                <div className="flex flex-col w-64 h-96 justify-center items-center
                border-2 rounded-2xl border-red-500 bg-mist-700 p-8 shadow-md shadow-black">
                    <div className="flex flex-col w-full h-full items-center">
                        {data &&
                            <Image 
                                src={`${data?.data?.sprites?.other["official-artwork"]?.front_default}`} 
                                alt={pokemonData.name} 
                                height={140} 
                                width={140} />
                        }
                        <div className="flex justify-center items-center w-fit h-fit p-1 rounded-md bg-red-500 text-white mt-4">
                            #{prettyId}
                        </div>
                        <div className="flex justify-center items-center w-fit h-fit text-white text-2xl font-bold mt-4">
                            {prettyName}
                        </div>
                        <LinkButton className="mt-4" href={`/pokemon/${data?.data.id}`} innerHtml="Detalhes" />
                    </div>
                </div>
    )
}