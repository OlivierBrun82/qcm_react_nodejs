import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


function QCM() {
    const navigate = useNavigate();
    const [reponse, setReponse] = useState('');
    const [score, setScore] = useState(0);
    const [message, setMessage] = useState('');
    const [showNext, setShowNext] = useState(false);
    const [isVerified, setIsVerified] = useState(false);

    // Réinitialiser le score au début du QCM
    useEffect(() => {
        localStorage.setItem('qcmScore', '0');
        setScore(0);
    }, []);

    const verifyReponse = async () => {
        if (!reponse) {
            setMessage('Veuillez sélectionner une réponse');
            return;
        }

        try {
            const response = await fetch(`http://localhost:3000/api/qcm/verify/1?reponse=${reponse}`);
            
            if (!response.ok) {
                throw new Error(`Erreur HTTP: ${response.status}`);
            }
            
            const data = await response.json();
            
            setMessage(data.message);
            setIsVerified(true);
            
            if (data.message === 'Bonne réponse') {
                const newScore = 1;
                setScore(newScore);
                // Sauvegarder le score dans localStorage
                localStorage.setItem('qcmScore', newScore.toString());
            } else {
                localStorage.setItem('qcmScore', '0');
            }
            
            // Afficher le bouton pour passer à la question suivante
            setShowNext(true);
        } catch (error) {
            console.error('Erreur lors de la vérification:', error);
            setMessage('Erreur lors de la vérification');
        }
    }

    const goToNextQuestion = () => {
        navigate('/question/2');
    }

    return (
        <div className="qcm-container">
            <h1 className="qcm-title">Question 1</h1>
            <p className="qcm-question">Quel attribut HTML permet d'ouvrir un lien dans un nouvel onglet ?</p>
            <div className="qcm-options">
                <div className="qcm-option">
                    <input 
                        type="radio" 
                        name="reponse" 
                        value="a" 
                        id="option-a"
                        onChange={(e) => setReponse(e.target.value)}
                        disabled={isVerified}
                    />
                    <label htmlFor="option-a">a. href</label>
                </div>
                <div className="qcm-option">
                    <input 
                        type="radio" 
                        name="reponse" 
                        value="b" 
                        id="option-b"
                        onChange={(e) => setReponse(e.target.value)}
                        disabled={isVerified}
                    />
                    <label htmlFor="option-b">b. target</label>
                </div>
                <div className="qcm-option">
                    <input 
                        type="radio" 
                        name="reponse" 
                        value="c" 
                        id="option-c"
                        onChange={(e) => setReponse(e.target.value)}
                        disabled={isVerified}
                    />
                    <label htmlFor="option-c">c. rel</label>
                </div>
                <div className="qcm-option">
                    <input 
                        type="radio" 
                        name="reponse" 
                        value="d" 
                        id="option-d"
                        onChange={(e) => setReponse(e.target.value)}
                        disabled={isVerified}
                    />
                    <label htmlFor="option-d">d. title</label>
                </div>
            </div>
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
        </div>
    )
}

export default QCM;