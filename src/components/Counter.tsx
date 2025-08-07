import './Counter.css'


type CounterProps = {
    value: number
    click: (value: number) => void
}

export const Counter: React.FC<CounterProps> = ({ value, click }) => {


    return (
        <>
            <div>{value}</div>
            <button className="button1" onClick={() => click(value + 1)}>Click</button>
        </>
    )
}