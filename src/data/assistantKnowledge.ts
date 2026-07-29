// ============================================================
// DipanshiOS — AI Assistant Knowledge Base
// ============================================================

import type { AssistantQA } from '../types';

export const assistantGreeting = "👋 Hi! I'm Dipanshi's Assistant. Ask me anything about Dipanshi's work, skills, or projects!";

export const assistantSuggestions = [
  'Who is Dipanshi?',
  'Tell me about Local AI Chatbot',
  'What are her skills?',
  'Show projects',
  'Internship details',
  'Contact info',
];

export const knowledgeBase: AssistantQA[] = [
  {
    keywords: ['who is', 'dipanshi', 'about dipanshi', 'introduce', 'yourself', 'who are you', 'tell me about yourself'],
    response:
      "Dipanshi Dulal is a B.Tech student and an expert AI & Full Stack Developer. She specializes in building AI-powered applications, modern websites, and user-focused digital experiences using React, JavaScript, Supabase, and OpenAI APIs. She completed a Software Development Internship at Scalezix, where she built real-world projects independently.",
  },
  {
    keywords: ['local ai chatbot', 'chatbot', 'ai chat', 'first project'],
    response:
      "**Local AI Chatbot** is a featured project Dipanshi built. It is an AI-powered chatbot designed to provide intelligent, real-time conversations with a clean, responsive React user interface. It integrates Supabase backend and OpenAI completion API. 🔗 [Live Demo](https://local-ai-chatbot-git-main-dipanshidulal37s-projects.vercel.app/)",
  },
  {
    keywords: ['road to hybe', 'hybe', 'idol journey', 'second project'],
    response:
      "**ROAD TO HYBE** is a modern and visually engaging website inspired by the journey toward becoming a HYBE idol. It is built with a focus on responsive design, interactive UI components, and smooth scroll animations via Framer Motion. 🔗 [Live Demo](https://idol-journey-quest-git-main-dipanshidulal37s-projects.vercel.app/)",
  },
  {
    keywords: ['socialos', 'social media', 'social platform', 'third project'],
    response:
      "**SocialOS** is a collaborative web platform built as a 2-member team project. Dipanshi contributed Frontend Development, UI Implementation, Feature Development, and Testing. It is built with React, TypeScript, and Tailwind CSS. 🔗 [Live Demo](https://social-o-s.vercel.app/)",
  },
  {
    keywords: ['skill', 'tech', 'technology', 'stack', 'what can', 'languages', 'framework'],
    response:
      "Dipanshi's tech stack includes:\n\n**Languages:** Python, JavaScript, HTML5, CSS3\n**Frontend:** React, Responsive Design, Tailwind CSS\n**Backend:** Supabase, PostgreSQL\n**Artificial Intelligence:** OpenAI API, AI Chatbots, Prompt Engineering, Retrieval-Augmented Generation (RAG)\n**Tools:** Git, GitHub, Vercel, VS Code, n8n",
  },
  {
    keywords: ['intern', 'scalezix', 'work experience', 'job'],
    response:
      "Dipanshi interned at **Scalezix** as an AI Developer Intern from June 10, 2026 to July 31, 2026. She developed AI chatbot applications, designed responsive websites, integrated Supabase, implemented authorization, and collaborated on real-world team deliverables.",
  },
  {
    keywords: ['project', 'portfolio', 'work', 'built', 'what did', 'show me'],
    response:
      "Dipanshi has built 3 major projects:\n\n1. **Local AI Chatbot** (Featured) — Reactive conversational assistant with Supabase persistence\n2. **ROAD TO HYBE** — Beautiful interactive training pathway website\n3. **SocialOS** — Social media platform frontend (team project)\n\nThese projects showcase her proficiency in frontend animation, backend databases, and AI integration.",
  },
  {
    keywords: ['github', 'repo', 'repository', 'code', 'open source'],
    response:
      "You can find Dipanshi's code repositories on GitHub: [github.com/DipanshiDulal37](https://github.com/DipanshiDulal37). She also contributed to the collaborative repository: [github.com/jainpranav17](https://github.com/jainpranav17).",
  },
  {
    keywords: ['linkedin', 'connect', 'network', 'professional'],
    response:
      "Connect with Dipanshi on LinkedIn: [linkedin.com/in/dipanshi-dulal-1b56483a7](https://www.linkedin.com/in/dipanshi-dulal-1b56483a7)",
  },
  {
    keywords: ['contact', 'email', 'reach', 'hire', 'message'],
    response:
      "You can contact Dipanshi via:\n\n📧 **Email:** deepanshidulal37@gmail.com\n🐙 **GitHub:** [DipanshiDulal37](https://github.com/DipanshiDulal37)\n💼 **LinkedIn:** [Dipanshi Dulal](https://www.linkedin.com/in/dipanshi-dulal-1b56483a7)\n\nAlternatively, use the contact terminal form directly on this portfolio website!",
  },
  {
    keywords: ['education', 'degree', 'college', 'university', 'study', 'btech'],
    response:
      "Dipanshi is a Bachelor of Technology (B.Tech) student who is currently pursuing her engineering studies with a focus on Artificial Intelligence and Full Stack architectures.",
  },
  {
    keywords: ['hello', 'hi', 'hey', 'greet'],
    response:
      "Hello! 👋 Welcome to Dipanshi's Portfolio. Ask me about her projects (Local AI Chatbot, ROAD TO HYBE, SocialOS), her AI & Web development skills, her Scalezix internship, or how to get in touch with her!",
  },
];

export function findAnswer(query: string): string {
  const lowerQuery = query.toLowerCase().trim();

  let bestMatch: AssistantQA | null = null;
  let maxScore = 0;

  for (const qa of knowledgeBase) {
    let score = 0;
    for (const keyword of qa.keywords) {
      const lowerKeyword = keyword.toLowerCase();
      if (lowerQuery === lowerKeyword) {
        score += 10;
      } else if (lowerQuery.includes(lowerKeyword)) {
        score += lowerKeyword.length;
      }
    }

    if (score > maxScore) {
      maxScore = score;
      bestMatch = qa;
    }
  }

  if (bestMatch && maxScore > 0) {
    return bestMatch.response;
  }

  return "I'm not sure about that. Try asking about Dipanshi's projects (Local AI Chatbot, ROAD TO HYBE, SocialOS), her AI skills, her Scalezix internship, or her contact info!";
}
