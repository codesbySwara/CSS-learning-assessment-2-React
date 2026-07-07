import cactusImg from '../assets/cactus.png';

const EVENTS = [
    {
        title: 'SF - 3D Art Workshop, Aug 12, 5-7 PM',
        sub: 'Created by @darshan Ui Ux Designer',
    },
    {
        title: 'Live VR Session - Aug 15, 6-8 PM.',
        sub: 'For @Xyz tec company',
    },
];

export default function BottomBar() {
    return (
        <footer className="bottom-bar">

            <div className="events">
                <h2>Events</h2>
                <div className="event-row">
                    {EVENTS.map((event) => (
                        <div className="event-item" key={event.title}>
                            <p className="event-title">{event.title}</p>
                            <p className="event-sub">{event.sub}</p>
                        </div>
                    ))}
                </div>
                <p className="event-more">•••</p>
            </div>

            <div className="thumb">
                <img src={cactusImg} alt="3D rendered cactus character wearing a straw hat" />
            </div>

            <div className="news">
                <h2>News</h2>
                <p className="news-title">Meet Artist of the Month: @Alex Chen</p>
                <p className="news-body">
                    Discover Alex's stunning 3D worlds created with Artoo. Read More
                    for an exclusive interview.
                </p>
                <a href="#">Read More...</a>
            </div>

        </footer>
    );
}
