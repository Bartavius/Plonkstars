export default function DuelsRoundSummary({
    teamGuesses,
    round,
    setDisplayRound
}:{
    teamGuesses: any,
    round: number,
    setDisplayRound: (round: number | undefined) => void
}){
    return (
        <div>Round {round}</div>
    )
}