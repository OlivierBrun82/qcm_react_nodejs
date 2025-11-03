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

// gestion des erreurs
app.use((req, res) => {
    res.status(404).json({ message: 'Route non trouvée' });
});

// démarrage du serveur
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});