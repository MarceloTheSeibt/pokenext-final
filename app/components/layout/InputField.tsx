import { SetStateAction } from "react";
import { FaSearch } from "react-icons/fa";

interface InputFieldProps {
    placeholder: string,
    event: (e: { target: { value: SetStateAction<string>; }; }) => void,
    className: string
}

export default function InputField({ placeholder, event, className }: InputFieldProps) {
    return (
        <div className="flex flex-row h-fit w-fit py-0.5 border-2 border-mist-800 
        outline-red-400 transition-all duration-150
        focus-within:outline-2 drop-shadow-xs focus-within:drop-shadow-mist-600 rounded-md items-center justify-center ">
            <FaSearch className="mx-2" />
            <input 
                type="text" 
                placeholder={placeholder} 
                onChange={event}
                className={`min-w-80 h-8 outline-none focus:placeholder:opacity-0 ${className}`}
                />
        </div>
    )
}