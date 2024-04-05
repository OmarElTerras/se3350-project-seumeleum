
import React from 'react';
import './GamesPage.css';
import { useNavigate } from 'react-router-dom';

const GamesPage = () => {
    const navigate = useNavigate();

    const handleGameSelection = (game) => {
        switch (game) {
            case 'uno':
                window.open('https://play.famobi.com/duo-cards', '_blank');
                break;
            case 'coloring':
                window.open('https://play.famobi.com/kids-color-book', '_blank');
                break;
            case 'matching':
                window.open('https://play.famobi.com/kitten-match', '_blank');
                break;
            case 'connect4':
                navigate('/connect4');
                break;
            default:
                console.log("Game not found");
        }
    };

    const gameImages = [
        { game: 'Uno', image: require('./uno.png') },
        { game: 'Connect 4', image: require('./connect4.png') },
        { game: 'Coloring', image: require('./coloring.jpg') },
        { game: 'Matching', image: require('./m.png') },
    ];

    return (
        <div className="games-container">
            <br></br> <br></br>
            <h1>Games Page</h1>
            <br></br> <br></br>
            <div className="games-grid">
                {gameImages.map((gameImage) => (
                    <div key={gameImage.game} className="game-item" onClick={() => handleGameSelection(gameImage.game)}>
                        <img
                            className="game-image"
                            src={gameImage.image}
                            alt={gameImage.game}
                        />
                        <p>Play {gameImage.game}</p>
                    </div>
                ))}
            </div>
            <br></br><br></br>

        </div>
        
    );
};

export default GamesPage;
