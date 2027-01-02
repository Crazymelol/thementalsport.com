const SPORTS = [
    'Football',
    'Basketball',
    'Tennis',
    'Volleyball',
    'Swimming',
    'Athletics',
    'Fencing',
    'Gymnastics',
] as const;

function SportRow() {
    return (
        <div className="sport-marquee-row">
            {SPORTS.map((sport) => (
                <span key={sport}>
                    {sport}
                    <span aria-hidden="true"> · </span>
                </span>
            ))}
        </div>
    );
}

export default function SportMarquee() {
    return (
        <div className="sport-marquee" aria-label="Football, Basketball, Tennis, Volleyball, Swimming, Athletics, Fencing, Gymnastics">
            <div className="sport-marquee-track">
                <SportRow />
                <div aria-hidden="true">
                    <SportRow />
                </div>
            </div>
        </div>
    );
}
