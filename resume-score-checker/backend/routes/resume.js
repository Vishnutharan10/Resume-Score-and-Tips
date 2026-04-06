const express = require('express');
const router = express.Router();
const multer = require('multer');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const fs = require('fs');
const path = require('path');
const upload = multer({ dest: 'uploads/' });

const RESUMES_FILE = path.join(__dirname, '../resumes.json');
  
// Helper function to read resumes from JSON file
function getResumes() {
  try {
    if (fs.existsSync(RESUMES_FILE)) {
      const data = fs.readFileSync(RESUMES_FILE, 'utf8');
      return JSON.parse(data);
    }
    return [];
  } catch (err) {
    return [];
  }
}

// Helper function to save resumes to JSON file
function saveResumes(resumes) {
  fs.writeFileSync(RESUMES_FILE, JSON.stringify(resumes, null, 2));
}

// Function to analyze resume
function analyzeResume(text) {
  let breakdown = {
    sections: 0,
    skills: 0,
    keywords: 0,
    contact: 0,
    formatting: 0,
    length: 0
  };

  const textLower = text.toLowerCase();
  const wordCount = text.split(/\s+/).length;
  
  // Check sections (0-25 points)
  const sections = ['education', 'experience', 'skills', 'contact', 'summary', 'objective'];
  const foundSections = sections.filter(s => textLower.includes(s)).length;
  breakdown.sections = Math.min((foundSections / sections.length) * 25, 25);

  // Check technical keywords (0-25 points)
  const keywords = ['javascript', 'html', 'css', 'node.js', 'react', 'python', 'java', 'sql', 'git', 'api', 'rest', 'database', 'aws', 'docker', 'typescript'];
  const foundKeywords = keywords.filter(k => textLower.includes(k)).length;
  breakdown.keywords = Math.min((foundKeywords / keywords.length) * 25, 25);

  // Check soft skills (0-20 points)
  const skills = ['communication', 'teamwork', 'leadership', 'problem-solving', 'collaboration', 'analytical', 'creative', 'organized'];
  const foundSkills = skills.filter(s => textLower.includes(s)).length;
  breakdown.skills = Math.min((foundSkills / skills.length) * 20, 20);

  // Contact details (0-10 points)
  let contactScore = 0;
  if (text.includes('@')) contactScore += 5;
  if (textLower.includes('phone') || /\(\d{3}\)|\d{3}-\d{4}/.test(text)) contactScore += 3;
  if (textLower.includes('linkedin')) contactScore += 2;
  breakdown.contact = Math.min(contactScore, 10);

  // Formatting and structure (0-10 points)
  let formatScore = 0;
  if (wordCount > 150) formatScore += 3;
  if (wordCount < 800) formatScore += 3;
  if ((text.match(/\n/g) || []).length > 10) formatScore += 4; // Has structure
  breakdown.formatting = Math.min(formatScore, 10);

  // Resume length bonus (0-10 points)
  if (wordCount >= 250 && wordCount <= 600) {
    breakdown.length = 10;
  } else if (wordCount > 150) {
    breakdown.length = 5;
  }

  const score = Math.round(
    breakdown.sections + 
    breakdown.keywords + 
    breakdown.skills + 
    breakdown.contact + 
    breakdown.formatting + 
    breakdown.length
  );

  return {
    score: Math.min(score, 100),
    breakdown,
    wordCount
  };
}

// Upload and analyze
router.post('/upload', upload.single('resume'), async (req, res) => {
  try {
    let text = '';
    if (req.file) {
      if (req.file.mimetype === 'application/pdf') {
        const dataBuffer = fs.readFileSync(req.file.path);
        const data = await pdfParse(dataBuffer);
        text = data.text;
      } else if (req.file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        const result = await mammoth.extractRawText({ path: req.file.path });
        text = result.value;
      }
    } else {
      text = req.body.text || '';
    }

    const analysis = analyzeResume(text);
    
    // Save to JSON file
    const resumes = getResumes();
    const newResume = {
      id: Date.now().toString(),
      name: req.body.name || 'Anonymous',
      email: req.body.email || 'N/A',
      score: analysis.score,
      breakdown: analysis.breakdown,
      wordCount: analysis.wordCount,
      content: text,
      uploadedAt: new Date().toISOString()
    };
    resumes.push(newResume);
    saveResumes(resumes);
    
    res.json({ 
      score: analysis.score, 
      breakdown: analysis.breakdown,
      wordCount: analysis.wordCount,
      id: newResume.id 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all resumes for admin
router.get('/', async (req, res) => {
  try {
    const resumes = getResumes();
    res.json(resumes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;