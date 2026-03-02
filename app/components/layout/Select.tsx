import { SetStateAction } from "react";

interface SelectProps {
    name: string,
    event: (e: { target: { value: SetStateAction<string>; }; }) => void,
    options: OptionType[],
    className: string
}

export default function Select({ name, event, options, className }: SelectProps) {
    return (
        <select
            name={name}
            id={name}
            onChange={event}
            className={`text-center border-2 border-mist-700 rounded-md px-1 ${className}`}
        >
            {
                options.map((option: OptionType) => (
                    <option 
                        key={option.id}
                        value={option.name}
                    >
                    {option.name}
                    </option>
                ))
            }
        </select>
    )
}