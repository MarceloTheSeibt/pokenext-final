'use client'

import Image from "next/image"
import InputField from "../layout/InputField"
import { SetStateAction, useState } from "react";
import PokemonCard from "./PokemonCard";
import axios from "axios";
import { useQuery } from "react-query";
import Select from "../layout/Select";

export default function PokemonGrid() {

    const { data } = useQuery({
        queryKey: ["pokemon"],
        queryFn: () => axios.get(`https://pokeapi.co/api/v2/pokemon?limit=250`)
    });

    const [search, setSearch] = useState<string>("");
    const [selected, setSelected] = useState<string>("10");

    function searchPokemon(e: { target: { value: SetStateAction<string>; }; }) {
        setSearch(e.target.value)
    };

    function select(e: { target: { value: SetStateAction<string>; }; }) {
        if(e.target.value === "Todos")
            setSelected(Infinity.toString())
        else
            setSelected(e.target.value)
    };

    return (
        <div className="flex flex-col min-h-screen w-full items-center">
            <div className="flex flex-row w-fit h-fit justify-center text-6xl font-bold items-center">
                <h1 className="text-red-600">Poké</h1>
                <h1 className="text-black">Next</h1>
                <Image src={`/images/pokeball.png`} alt="pokeball" height={75} width={75} className="ml-8" />
            </div>

            <div className="flex flex-row h-fit w-full justify-center items-center mt-8 gap-6">
                <InputField className={""} event={searchPokemon} placeholder={"Digite o nome do pokémon"} />
                <div className="flex flex-row h-full items-center">
                    <label htmlFor="pokemon_quantity" className="pr-2 text-lg">Qtd:</label>
                    <Select 
                        name={"pokemon_quantity"} 
                        event={select} 
                        options={[
                            {id: "0", name: "10"},
                            {id: "1", name: "20"},
                            {id: "2", name: "50"},
                            {id: "3", name: "100"},
                            {id: "4", name: "200"},
                            {id: "5", name: "Todos"},
                            ]}
                        className="h-8" 
                        />
                </div>
            </div>

            <div className="flex flex-row flex-wrap mt-16 gap-8">
                {
                data?.data.results.filter((pokemon: PokemonType) => {
                    return (
                        search === '' ? pokemon :
                            pokemon.name.includes(search.toLowerCase())
                    )
                })
                .slice(0, Number(selected))
                .map((pokemon: PokemonType) =>
                    <div key={pokemon.url}>
                        <PokemonCard pokemonData={pokemon} />
                    </div>)
                }
            </div>
        </div>
    )
}