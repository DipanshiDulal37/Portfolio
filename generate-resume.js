import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

// Define the output path
const outputDir = path.resolve('public');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}
const outputPath = path.join(outputDir, 'resume.pdf');

// Create PDF document (Letter size, margins 40)
const doc = new PDFDocument({
  size: 'LETTER',
  margins: { top: 40, bottom: 40, left: 45, right: 45 },
});

// Stream to file
const stream = fs.createWriteStream(outputPath);
doc.pipe(stream);

// Color palette
const COLOR_PRIMARY_DARK = '#1E293B'; // slate-800
const COLOR_BLUE_ACCENT = '#2563EB';  // blue-600
const COLOR_GREY_TEXT = '#475569';    // slate-600
const COLOR_DARK_TEXT = '#0F172A';    // slate-900

// Helper to draw horizontal divider
const drawDivider = (y) => {
  doc.moveTo(45, y)
     .lineTo(567, y) // 612 - 45
     .strokeColor('#CBD5E1') // slate-200
     .lineWidth(1)
     .stroke();
};

// --- HEADER SECTION ---
doc.fillColor(COLOR_DARK_TEXT);
doc.font('Helvetica-Bold').fontSize(24).text('DIPANSHI DULAL', { align: 'left' });
doc.moveDown(0.15);

doc.fillColor(COLOR_BLUE_ACCENT);
doc.font('Helvetica-Bold').fontSize(12).text('AI & FULL STACK DEVELOPER', { align: 'left' });
doc.moveDown(0.3);

// Contacts line
doc.fillColor(COLOR_GREY_TEXT);
doc.font('Helvetica').fontSize(8.5);
const contactsText = 'Email: deepanshidulal37@gmail.com   |   GitHub: github.com/DipanshiDulal37   |   LinkedIn: linkedin.com/in/dipanshi-dulal-1b56483a7';
doc.text(contactsText, { align: 'left' });
doc.moveDown(0.5);

let currentY = doc.y;
drawDivider(currentY);
doc.moveDown(0.8);

// Helper for section headers
const renderSectionHeader = (title) => {
  currentY = doc.y;
  
  // Left accent bar
  doc.rect(45, currentY - 1, 4, 13)
     .fill(COLOR_BLUE_ACCENT);
     
  // Text
  doc.fillColor(COLOR_PRIMARY_DARK);
  doc.font('Helvetica-Bold')
     .fontSize(11)
     .text(title.toUpperCase(), 55, currentY - 1);
     
  doc.moveDown(0.5);
};

// --- SECTION: PROFESSIONAL SUMMARY ---
renderSectionHeader('Professional Summary');
doc.fillColor(COLOR_DARK_TEXT);
doc.font('Helvetica').fontSize(9).text(
  'Passionate B.Tech student specializing in Artificial Intelligence, Full Stack Development, and Automation. Experienced in building AI-powered applications, modern websites, and user-focused digital experiences. Proven track record of independently developing production-ready web platforms, chatbots with custom prompt engines, and collaborating on team deliverables. Adept at bridging machine learning capabilities with responsive, intuitive interfaces.',
  { align: 'justify', lineGap: 2.5 }
);
doc.moveDown(0.8);

// --- SECTION: EDUCATION ---
renderSectionHeader('Education');
doc.fillColor(COLOR_DARK_TEXT);
doc.font('Helvetica-Bold').fontSize(9.5).text('Uttaranchal University, Dehradun');
doc.font('Helvetica').fontSize(9).text('B.Tech in Computer Science & Engineering (Specialization: AI & ML) | 4-Year Degree');
doc.fillColor(COLOR_GREY_TEXT);
doc.font('Helvetica-Oblique').fontSize(8.5).text('Pursuing (Academic Cycle: 2025 - 2029)');
doc.moveDown(0.8);

// --- SECTION: EXPERIENCE ---
renderSectionHeader('Experience');
doc.fillColor(COLOR_DARK_TEXT);
doc.font('Helvetica-Bold').fontSize(10).text('AI Developer Intern');
doc.fillColor(COLOR_BLUE_ACCENT);
doc.font('Helvetica-Bold').fontSize(9).text('Scalezix  |  10 June 2026 – 31 July 2026');
doc.moveDown(0.2);

const experienceBullets = [
  'Developed AI-powered chatbot applications integrating OpenAI APIs with database systems.',
  'Built responsive, high-performance websites matching rigorous UI guidelines.',
  'Worked with Supabase backend integration, implementing secure user authentication.',
  'Collaborated on SocialOS, establishing component hierarchies and responsive viewport layouts.',
  'Debugged, optimized, and deployed live applications on Vercel.',
];

doc.fillColor(COLOR_DARK_TEXT);
doc.font('Helvetica').fontSize(9);
experienceBullets.forEach((bullet) => {
  doc.text('•', 55, doc.y, { continued: true });
  doc.text(` ${bullet}`, 65, doc.y, { align: 'left', lineGap: 1.5 });
});
doc.moveDown(0.8);

// --- SECTION: KEY PROJECTS ---
renderSectionHeader('Key Projects');

// Project 1
doc.fillColor(COLOR_DARK_TEXT);
doc.font('Helvetica-Bold').fontSize(9.5).text('Local AI Chatbot ', { continued: true });
doc.fillColor(COLOR_GREY_TEXT);
doc.font('Helvetica-Oblique').fontSize(8.5).text('(Featured Project / Solo Developer)');
doc.fillColor(COLOR_DARK_TEXT);
doc.font('Helvetica').fontSize(9).text(
  'An AI-powered chatbot designed to provide intelligent, real-time conversations with a clean, responsive React user interface. Integrates Supabase backend and OpenAI API.',
  { align: 'left', lineGap: 1.5 }
);
doc.fillColor(COLOR_BLUE_ACCENT);
doc.font('Helvetica').fontSize(8.5).text('Live Link: https://local-ai-chatbot-git-main-dipanshidulal37s-projects.vercel.app/', { link: 'https://local-ai-chatbot-git-main-dipanshidulal37s-projects.vercel.app/' });
doc.moveDown(0.5);

// Project 2
doc.fillColor(COLOR_DARK_TEXT);
doc.font('Helvetica-Bold').fontSize(9.5).text('ROAD TO HYBE ', { continued: true });
doc.fillColor(COLOR_GREY_TEXT);
doc.font('Helvetica-Oblique').fontSize(8.5).text('(Solo Project)');
doc.fillColor(COLOR_DARK_TEXT);
doc.font('Helvetica').fontSize(9).text(
  'A modern and visually engaging website inspired by the journey toward becoming a HYBE idol. Built with a focus on responsive design, interactive UI, and smooth scroll animations.',
  { align: 'left', lineGap: 1.5 }
);
doc.fillColor(COLOR_BLUE_ACCENT);
doc.font('Helvetica').fontSize(8.5).text('Live Link: https://idol-journey-quest-git-main-dipanshidulal37s-projects.vercel.app/', { link: 'https://idol-journey-quest-git-main-dipanshidulal37s-projects.vercel.app/' });
doc.moveDown(0.5);

// Project 3
doc.fillColor(COLOR_DARK_TEXT);
doc.font('Helvetica-Bold').fontSize(9.5).text('SocialOS ', { continued: true });
doc.fillColor(COLOR_GREY_TEXT);
doc.font('Helvetica-Oblique').fontSize(8.5).text('(Frontend Developer / Team of 2)');
doc.fillColor(COLOR_DARK_TEXT);
doc.font('Helvetica').fontSize(9).text(
  'A collaborative web platform built as a team project, showcasing teamwork, frontend development, and modern web technologies.',
  { align: 'left', lineGap: 1.5 }
);
doc.fillColor(COLOR_BLUE_ACCENT);
doc.font('Helvetica').fontSize(8.5).text('Live Link: https://social-o-s.vercel.app/', { link: 'https://social-o-s.vercel.app/' });
doc.moveDown(0.8);

// --- SECTION: TECHNICAL ARSENAL ---
renderSectionHeader('Technical Arsenal');

const arsenal = [
  { category: 'Programming Languages', skills: 'Python, JavaScript, HTML5, CSS3, SQL' },
  { category: 'Frontend Development', skills: 'React, Responsive Design, Tailwind CSS, Framer Motion, TypeScript' },
  { category: 'Backend Development', skills: 'Supabase, PostgreSQL, REST APIs' },
  { category: 'AI & Machine Learning', skills: 'OpenAI API, AI Chatbots, Prompt Engineering, Retrieval-Augmented Generation (RAG)' },
  { category: 'Databases & Tools', skills: 'Supabase, PostgreSQL, Git, GitHub, Vercel, VS Code, n8n' },
];

arsenal.forEach((item) => {
  doc.fillColor(COLOR_DARK_TEXT);
  doc.font('Helvetica-Bold').fontSize(9).text(`${item.category}: `, 55, doc.y, { continued: true });
  doc.font('Helvetica').fontSize(9).text(item.skills, { align: 'left', lineGap: 1.5 });
});

// End document
doc.end();

stream.on('finish', () => {
  console.log('Successfully generated resume.pdf for Dipanshi Dulal.');
});
