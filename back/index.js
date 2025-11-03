// import des outils
const express = require('express');
const cors = require('cors');

// configure et lance les outils
const app = express();
const PORT = 3000;

// middleware
app.use(cors());
app.use(express.json());

// import des routes
const QCMStartRoute = require('./routes/QCMStartRoute');
const QCMVerifyRoute = require('./routes/QCMVerify');

// activation des routes
app.use('/api/qcm/start', QCMStartRoute);
app.use('/api/qcm/verify', QCMVerifyRoute);

// gestion des erreurs 404 - route non trouvée
app.use((req, res) => {
    // Si c'est une requête GET sur une route non trouvée, rediriger vers la page 404 du frontend
    if (req.method === 'GET') {
        // URL du frontend (par défaut Vite sur port 5173, peut être configuré via variable d'environnement)
        const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
        return res.redirect(`${frontendUrl}/404`);
    }
    
    // Pour les autres méthodes HTTP, retourner une réponse JSON
    res.status(404).json({ 
        message: 'Route non trouvée',
        path: req.originalUrl,
        method: req.method,
        error: 'Not Found'
    });
});

// démarrage du serveur
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});