import { useNavigate } from 'react-router-dom';
import atifNotFound from '../assets/Atif not Found.jpg';

function Page404() {
    const navigate = useNavigate();

    const goHome = () => {
        navigate('/question/1');
    };

    return (
        <div 
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundImage: `url(${atifNotFound})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2rem'
            }}
        >
            <div 
                className="qcm-container"
                style={{ 
                    textAlign: 'center',
                    position: 'relative',
                    zIndex: 1,
                    backgroundColor: 'rgba(0, 0, 0, 0.7)',
                    backdropFilter: 'blur(10px)'
                }}
            >
                <h1 className="qcm-title" style={{ fontSize: '6rem', marginBottom: '1rem' }}>
                    404
                </h1>
                <h2 className="qcm-question" style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                    Page non trouvée
                </h2>
                <p style={{ color: 'var(--text-primary)', marginBottom: '2rem', fontSize: '1.1rem' }}>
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
