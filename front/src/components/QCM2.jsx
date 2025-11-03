import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function QCM2() {
    const navigate = useNavigate();
    const [reponse, setReponse] = useState('');
    const [totalScore, setTotalScore] = useState(0);
    const [message, setMessage] = useState('');
    const [showNext, setShowNext] = useState(false);
    const [isVerified, setIsVerified] = useState(false);

    // Récupérer le score depuis localStorage au chargement
    useEffect(() => {
        const savedScore = localStorage.getItem('qcmScore');
        if (savedScore) {
            setTotalScore(parseInt(savedScore, 10));
        }
    }, []);

    const verifyReponse = async () => {
        if (!reponse.trim()) {
            setMessage('Veuillez saisir une réponse');
            return;
        }

        try {
            const response = await fetch(`http://localhost:3000/api/qcm/verify/2?reponse=${encodeURIComponent(reponse)}`);
            
            if (!response.ok) {
                throw new Error(`Erreur HTTP: ${response.status}`);
            }
            
            const data = await response.json();
            
            setMessage(data.message);
            setIsVerified(true);
            
            if (data.message === 'Bonne réponse') {
                setTotalScore(prev => {
                    const newScore = prev + (data.score || 1);
                    localStorage.setItem('qcmScore', newScore.toString());
                    return newScore;
                });
            }
            
            // Afficher le bouton pour passer à la question suivante
            setShowNext(true);
        } catch (error) {
            console.error('Erreur lors de la vérification:', error);
            setMessage('Erreur lors de la vérification');
        }
    }

    const goToNextQuestion = () => {
        navigate('/question/3');
    }

    return (
        <div className="qcm-container">
            <h1 className="qcm-title">Question 2</h1>
            <p className="qcm-question">Quel événement JS s'exécute lors du clic sur un élément ?</p>
            <input 
                type="text" 
                className="qcm-input"
                placeholder="Tapez votre réponse ici..." 
                value={reponse}
                onChange={(e) => setReponse(e.target.value)}
                disabled={isVerified}
            />
            <div className="qcm-buttons">
                <button 
                    className="qcm-button qcm-button-primary"
                    onClick={verifyReponse} 
                    disabled={isVerified}
                >
                    {isVerified ? 'Réponse vérifiée' : 'Valider'}
                </button>
                {showNext && (
                    <button 
                        className="qcm-button qcm-button-secondary"
                        onClick={goToNextQuestion}
                    >
                        Question suivante →
                    </button>
                )}
            </div>
            {message && (
                <p className={`qcm-message ${
                    message === 'Bonne réponse' 
                        ? 'qcm-message-success' 
                        : 'qcm-message-error'
                }`}>
                    {message}
                </p>
            )}
            {isVerified && (
                <div className="qcm-score">
                    <div className="qcm-score-title">Score total</div>
                    <div className="qcm-score-value">{totalScore}/3</div>
                </div>
            )}
        </div>
    )
}

export default QCM2;