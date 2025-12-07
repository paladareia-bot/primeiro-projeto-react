
type Props = {
    children: React.ReactNode;
}



export const Card = ({ children }: Props) => {
    return (
        <>
            <h2>
                {children}
            </h2>
        </>
    )
}