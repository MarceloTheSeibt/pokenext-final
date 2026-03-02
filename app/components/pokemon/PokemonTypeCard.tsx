interface PokemonTypeCardProps {
    pokemonType: string
}

export default function PokemonTypeCard({ pokemonType }: PokemonTypeCardProps) {

    const typeColor = (
        pokemonType === "fire" ? "bg-red-400" :
        pokemonType === "water" ? "bg-cyan-400" :
        pokemonType === "grass" ? "bg-green-400" :
        pokemonType === "poison" ? "bg-indigo-400" :
        pokemonType === "flying" ? "bg-cyan-200" :
        pokemonType === "bug" ? "bg-green-300" :
        pokemonType === "normal" ? "bg-slate-300" :
        pokemonType === "rock" ? "bg-slate-400" :
        pokemonType === "psychic" ? "bg-pink-400" :
        pokemonType === "electric" ? "bg-yellow-300" :
        pokemonType === "dragon" ? "bg-blue-600" :
        pokemonType === "steel" ? "bg-gray-400" :
        pokemonType === "ice" ? "bg-cyan-100" :
        pokemonType === "fighting" ? "bg-amber-600" :
        pokemonType === "dark" ? "bg-indigo-700" :
        pokemonType === "fairy" ? "bg-pink-300" :
        pokemonType === "ground" ? "bg-yellow-400" : ''   
    )

    return (
        <div className={`py-2 px-4 w-fit h-fit rounded-md font-bold
        text-slate-100 text-shadow-black text-shadow-sm drop-shadow-sm ${typeColor}`}>
            {pokemonType.toUpperCase()}
        </div>
    )
}