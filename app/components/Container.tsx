interface ContainerProps {
    children: React.ReactNode,
    className: string
}


export default function Container({ children, className = "" }: ContainerProps) {
    return (
        <div className={`flex h-fit w-screen px-24 py-12 items-center justify-center ${className}`}>
            {children}
        </div>
    )
}