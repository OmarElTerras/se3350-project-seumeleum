import React, { useState } from 'react';
//import { useHistory } from 'react-router-dom'; // Import useHistory
import Carousel from 'react-bootstrap/Carousel';
import 'bootstrap/dist/css/bootstrap.min.css';
import './GamesPage.css';
import { useNavigate } from 'react-router-dom';
const GamesPage = () => {
    const [selectedGame, setSelectedGame] = useState(null);
    const navigate = useNavigate();
    const handleGameSelection = (game) => {
        if (game === 'uno') {
            window.open('https://play.famobi.com/duo-cards', '_blank');
            navigate('/ClientPage'); // Navigate back to HomePage
        } else if (game === 'coloring') {
            window.open('https://play.famobi.com/kids-color-book', '_blank');
            navigate('/ClientPage'); // Navigate back to HomePage
        } else if (game === 'matching') {
            window.open('https://play.famobi.com/kitten-match', '_blank');
            navigate('/ClientPage'); // Navigate back to HomePage
        } else {
            setSelectedGame(game);
        }
    };
    const gameImages = [
        { game: 'uno', image: require('./uno.jpg') },
        { game: 'connect4', image: require('./connect4.jpg') },
        { game: 'coloring', image: require('./colouring.jpg') },
        { game: 'matching', image: require('./matching.jpg') },
    ];
    return (
        <div>
            <h1>Games Page</h1>
            <div>
                <Carousel prevIcon={<span className="carousel-control-prev-icon" style={{color: 'red'}}></span>} nextIcon={<span className="carousel-control-next-icon" style={{fill: 'red'}}></span>}>
                    {gameImages.map((gameImage) => (
                        <Carousel.Item key={gameImage.game}>
                            <a href={`/${gameImage.game}`}>
                                <img
                                    className="d-block mx-auto"
                                    src={gameImage.image}
                                    alt={gameImage.game}
                                />
                            </a>
                            <Carousel.Caption>
                                <button id="play-game" onClick={() => {
                                    handleGameSelection(gameImage.game);
                                    if(gameImage.game==='connect4'){
                                    window.location.href = `/${gameImage.game}`};
                                }}>Play {gameImage.game}</button>
                            </Carousel.Caption>
                        </Carousel.Item>
                    ))}
                </Carousel>
            </div>
            <div>
                {selectedGame ? (
                    <div>
                        <h3></h3>
                        {/* Implement the logic to render the selected game component here */}
                    </div>
                ) : (
                    <p></p>
                )}
            </div>
        </div>
    );
};

export default GamesPage;
