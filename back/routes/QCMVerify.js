const express = require('express');
const router = express.Router();

// route pour vérifier la réponse avec l'ID de la question
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const { reponse } = req.query;
    
    // Convertir l'ID en nombre
    const questionNum = parseInt(id);
    
    if (isNaN(questionNum)) {
        return res.status(400).json({ message: 'ID de question invalide', score: 0 });
    }
    
    let correctAnswer;
    let isCorrect = false;
    
    if (questionNum === 1) {
        // Question 1: Quel attribut HTML permet d'ouvrir un lien dans un nouvel onglet ?
        correctAnswer = 'b'; // target
        isCorrect = reponse === 'b';
    } else if (questionNum === 2) {
        // Question 2: Quel événement JS s'exécute lors du clic sur un élément ?
        correctAnswer = 'onclick';
        // Accepte "onclick" ou "click"
        isCorrect = reponse.toLowerCase() === 'onclick' || reponse.toLowerCase() === 'click';
    } else if (questionNum === 3) {
        // Question 3: Comment est notre chef Atif ?
        correctAnswer = '10';
        isCorrect = reponse === '10';
    } else {
        return res.status(400).json({ message: 'Question non trouvée', score: 0 });
    }
    
    if (isCorrect) {
        res.json({ message: 'Bonne réponse', score: 1 });
    } else {
        res.json({ message: 'Mauvaise réponse', score: 0 });
    }
});

module.exports = router;