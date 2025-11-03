import { useNavigate } from 'react-router-dom';

function Page404() {
    const navigate = useNavigate();

    const goHome = () => {
        navigate('/question/1');
    };

    return (
        <div className="qcm-container">
            <div style={{ textAlign: 'center' }}>
                <h1 className="qcm-title" style={{ fontSize: '6rem', marginBottom: '1rem' }}>
                    404
                </h1>
                <h2 className="qcm-question" style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                    Page non trouvée
                </h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>
                    Désolé, la page que vous recherchez n'existe pas.
                </p>
                <button 
                    className="qcm-button qcm-button-primary"
                    onClick={goHome}
                >
                    Retour à l'accueil
                </button>
            </div>
        </div>
    );
}

export default Page404;
