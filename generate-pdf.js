/**
 * Script pour générer un PDF à partir de la présentation HTML
 * Utilise Puppeteer pour convertir le HTML en PDF
 * 
 * Installation: npm install puppeteer
 * Exécution: node generate-pdf.js
 */

const puppeteer = require('puppeteer');
const path = require('path');

async function generatePDF() {
    console.log('🚀 Démarrage de la génération du PDF...');
    
    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    
    // Charger le fichier HTML local
    const htmlPath = path.join(__dirname, 'presentation.html');
    await page.goto(`file://${htmlPath}`, {
        waitUntil: 'networkidle0'
    });
    
    // Attendre que reveal.js soit chargé
    await page.waitForTimeout(2000);
    
    // Générer le PDF
    const pdfPath = path.join(__dirname, 'presentation.pdf');
    await page.pdf({
        path: pdfPath,
        format: 'A4',
        printBackground: true,
        margin: {
            top: '20mm',
            right: '20mm',
            bottom: '20mm',
            left: '20mm'
        }
    });
    
    await browser.close();
    
    console.log('✅ PDF généré avec succès: presentation.pdf');
}

generatePDF().catch(console.error);

