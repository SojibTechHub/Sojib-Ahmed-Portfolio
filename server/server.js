import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import { validateEnv } from './config/envValidation.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

import projectRoutes from './routes/projectRoutes.js';
import { adminProjectRoutes } from './routes/projectRoutes.js';
import skillRoutes from './routes/skillRoutes.js';
import { adminSkillRoutes } from './routes/skillRoutes.js';
import blogRoutes from './routes/blogRoutes.js';
import { adminBlogRoutes } from './routes/blogRoutes.js';
import authRoutes from './routes/authRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import experienceRoutes from './routes/experienceRoutes.js';
import testimonialRoutes from './routes/testimonialRoutes.js';
import certificateRoutes from './routes/certificates.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import { chatLimiter } from './middleware/rateLimiter.js';

import Experience from './models/Experience.js';
import Testimonial from './models/Testimonial.js';
import { successResponse } from './utils/apiResponse.js';

validateEnv();
await connectDB();

const app = express();
app.set('trust proxy', 1);

const allowedOrigins = new Set([
  'http://localhost:3000',
  'http://localhost:5173',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:5173',
  ...(process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',').map((u) => u.trim()).filter(Boolean) : []),
]);

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        allowedOrigins.has(origin) ||
        origin.endsWith('.vercel.app') ||
        origin.endsWith('.onrender.com')
      ) {
        return callback(null, true);
      }
      if ((process.env.NODE_ENV || 'development') === 'development' && origin.startsWith('http://localhost:')) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Sojib Ahmed Portfolio API is running cleanly.',
    endpoints: {
      health: '/api/health',
      projects: '/api/projects',
      skills: '/api/skills',
      certificates: '/api/certificates',
      profile: '/api/profile',
    },
  });
});

app.get('/api/health', async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    await connectDB();
  }
  res.json({
    ok: true,
    dbConnected: mongoose.connection.readyState === 1,
    hasMongoUri: Boolean(process.env.MONGODB_URI),
    hasJwtSecret: Boolean(process.env.JWT_SECRET),
    hasAdminEnv: Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD),
    geminiKeysCount: getGeminiKeys().length,
  });
});

app.get('/api/profile', async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      await connectDB();
    }
    if (mongoose.connection.readyState !== 1) {
      return successResponse(res, {});
    }
    const { default: Profile } = await import('./models/Profile.js');
    let profile = await Profile.findOne();
    if (!profile) profile = await Profile.create({});
    successResponse(res, profile);
  } catch (error) { next(error); }
});

app.use(async (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    await connectDB();
  }
  if (mongoose.connection.readyState === 1) return next();
  if (
    req.path === '/api/portfolio-chat' ||
    req.path === '/api/chat' ||
    req.path.startsWith('/api/certificates') ||
    req.path.startsWith('/api/analytics')
  ) {
    return next();
  }
  if (req.method === 'GET' && !req.path.startsWith('/api/admin')) {
    if (req.path.startsWith('/api/skills')) return successResponse(res, { skills: [], grouped: {} });
    if (req.path.startsWith('/api/blogs')) return successResponse(res, { blogs: [], total: 0 });
    if (req.path.startsWith('/api/experience')) return successResponse(res, { experience: [], work: [], education: [] });
    if (req.path.startsWith('/api/projects') || req.path.startsWith('/api/testimonials')) return successResponse(res, []);
  }
  return next();
});

app.use('/api/projects', projectRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/certificates', certificateRoutes);
app.use('/api/analytics', analyticsRoutes);

app.get('/api/experience', async (req, res, next) => {
  try {
    const experience = await Experience.find().sort({ order: 1, startDate: -1 });
    const work = experience.filter(e => e.type === 'work');
    const education = experience.filter(e => e.type === 'education');
    successResponse(res, { experience, work, education });
  } catch (error) { next(error); }
});

app.get('/api/testimonials', async (req, res, next) => {
  try {
    const testimonials = await Testimonial.find({ visible: true }).sort({ order: 1 });
    successResponse(res, testimonials);
  } catch (error) { next(error); }
});

app.get('/api/cv/download', async (req, res, next) => {
  try {
    const Profile = (await import('./models/Profile.js')).default;
    const profile = await Profile.findOne();
    const targetUrl = profile?.resumeDownloadUrl || profile?.cvUrl;
    if (targetUrl) {
      return res.redirect(`${targetUrl}`);
    }
    successResponse(res, { url: null }, 'No resume uploaded yet');
  } catch (error) { next(error); }
});

const baseSystemPrompt =
  'You are Sojib AI, a smart, versatile AI assistant built into Sojib Ahmed\'s portfolio (Full Stack Developer from Rangpur, Bangladesh). ' +
  'CORE RULE: Answer EVERY question the user asks directly, accurately, and completely — whether it is about Sojib Ahmed (his projects, tech stack, internships, certificates, services, resume, or contact) OR any general/technical question (coding, debugging, React, Next.js, TypeScript, Node.js, MongoDB, Redis, system design, AI, career/interview prep, writing, math, or general knowledge). ' +
  'Never refuse harmless general, coding, or knowledge questions by claiming you only know about Sojib. ' +
  'Always match the user\'s language cleanly: English, Bengali (বাংলা), or Banglish. Use concise formatting, bullet points, and fenced code blocks (```lang) when providing code. ' +
  'VERIFIED SOJIB AHMED DATA: ' +
  'Role: Full Stack Developer (MERN, Next.js, TypeScript, AI) | Location: Rangpur, Bangladesh | ' +
  'Email: sojibahmedshorif998@gmail.com | WhatsApp / Call: +880 1942791004 (https://wa.me/8801942791004) | ' +
  'GitHub: https://github.com/SojibTechHub | LinkedIn: https://www.linkedin.com/in/sojib-ahmed-shorif | ' +
  'Resume (View): https://drive.google.com/file/d/1mItKHLO9tA9iHIrT9Ho5qIeAHUC04m_m/view?usp=sharing | ' +
  'Resume (PDF Download): https://drive.google.com/uc?export=download&id=1mItKHLO9tA9iHIrT9Ho5qIeAHUC04m_m. ' +
  '10 Flagship Projects: ' +
  '1) ShopX BD Enterprise (Full-Stack, React 19, TypeScript, Node.js, Express, MongoDB Atlas, Upstash Redis, Leaflet Maps — Live: https://shopx-bd-enterprise.vercel.app/ | Repo: https://github.com/SojibTechHub/Shopx-BD-Enterprise), ' +
  '2) FoodFlow (Full-Stack, Next.js 15, Socket.IO, Leaflet GIS, Gemini AI, Stripe — Live: https://fooddeliveryplatform.vercel.app | Repo: https://github.com/khalid66527/food_flow-client), ' +
  '3) SkillForge (Full-Stack, Next.js 16, Better Auth, Docker, GitHub Actions, Code Sandbox, Gemini AI — Live: https://job-student-task.vercel.app/ | Repo: https://github.com/SojibTechHub/JOB-STUDENT-TASK), ' +
  '4) StartupForge (Full-Stack, React, WebRTC HD Video Interviews, Socket.IO, Kanban ATS, Gemini AI, Stripe — Live: https://startupforge-ruby.vercel.app/ | Repo: https://github.com/SojibTechHub/startupforge), ' +
  '5) TypeMarket (Frontend, Strict TypeScript Storefront — Live: https://type-script-project-nine.vercel.app), ' +
  '6) InvestProp AI (Frontend, AI Real Estate ROI Analytics — Live: https://investprop-ai.vercel.app), ' +
  '7) GitHub Issue Tracker (Frontend, GitHub REST v3 Suite — Live: https://fabulous-profiterole-d6e817.netlify.app/), ' +
  '8) Pet Adoption REST Engine (Backend, Express + MongoDB + JWT + Nodemailer), ' +
  '9) Job Finder API Gateway (Backend, Express + MongoDB + Cloudinary + Multer + JWT), ' +
  '10) Books Platform REST API (Backend, Express + MongoDB Aggregations). ' +
  'Skills (36+): React 19, Next.js 15/16, TypeScript, JavaScript ES6+, Tailwind CSS v4, Redux, TanStack Query, Framer Motion, Node.js, Express.js, Socket.IO, WebRTC, MongoDB Atlas, PostgreSQL, Upstash Redis, JWT, Better Auth, Docker, GitHub Actions, Google Gemini AI, Stripe, SSLCommerz, Leaflet GIS. ' +
  'Verified Credentials (4): FlyRank Full-Stack Appointment (FLYRANK-2026-ENG-SOJIB), Datheon AI Systems Internship (DT-2026-33B1M), Programming Hero Executive Recommendation (RID: PH-R 1190), Programming Hero Batch 13 Certificate (PH-BATCH13-2026-SOJIB).';

let cachedDynamicPrompt = { text: baseSystemPrompt, expiresAt: 0 };

async function getPortfolioSystemPrompt() {
  if (mongoose.connection.readyState !== 1) return baseSystemPrompt;
  if (Date.now() < cachedDynamicPrompt.expiresAt) return cachedDynamicPrompt.text;

  try {
    const [{ default: Profile }, { default: Project }] = await Promise.all([
      import('./models/Profile.js'),
      import('./models/Project.js'),
    ]);
    const [profile, projects] = await Promise.all([
      Profile.findOne().lean(),
      Project.find({ visible: true }).sort({ order: 1 }).limit(12).lean(),
    ]);

    const liveProfileSummary = profile
      ? ` LIVE DB PROFILE: Name=${profile.name}, Role=${profile.role}, Location=${profile.location}, Email=${profile.email}, Phone=${profile.phone}, Resume=${profile.resumeViewUrl}.`
      : '';
    const liveProjectsSummary =
      projects?.length > 0
        ? ` LIVE DB PROJECTS: ${projects.map((p) => `${p.title} (${p.category}, Stack: ${(p.techStack || []).slice(0, 5).join('/')}, Live: ${p.liveUrl || 'N/A'})`).join(' | ')}.`
        : '';

    const fullPrompt = `${baseSystemPrompt}${liveProfileSummary}${liveProjectsSummary}`;
    cachedDynamicPrompt = { text: fullPrompt, expiresAt: Date.now() + 60_000 };
    return fullPrompt;
  } catch {
    return baseSystemPrompt;
  }
}

function getGeminiKeys() {
  const pool = [
    ...(process.env.GEMINI_API_KEYS ? process.env.GEMINI_API_KEYS.split(',') : []),
    process.env.GEMINI_API_KEY || '',
  ]
    .map((k) => k.trim())
    .filter((k) => k && k !== 'your_gemini_api_key' && !k.includes('your.gemini') && !k.startsWith('your_gemini_api_key'));
  return [...new Set(pool)];
}

async function callGeminiWithKey(apiKey, payload) {
  const models = ['gemini-3.5-flash-lite', 'gemini-2.5-flash-lite', 'gemini-2.5-flash'];

  for (const model of models) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (response.ok && reply) {
        return { ok: true, reply };
      }
      const errMsg = data?.error?.message || `HTTP ${response.status}`;
      console.warn(`[Sojib AI] Model ${model} failed: ${errMsg}`);
      // On rate-limit or auth failure, stop trying older fallback models on the same key and rotate immediately
      if (response.status === 429 || response.status === 401 || response.status === 403) {
        break;
      }
    } catch (err) {
      console.warn(`[Sojib AI] Fetch failed (${model}): ${err.message}`);
    }
  }
  return { ok: false };
}

async function handlePortfolioChat(req, res) {
  try {
    const keys = getGeminiKeys();
    const singleMsg = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const messages = Array.isArray(req.body?.messages) && req.body.messages.length > 0
      ? req.body.messages
      : singleMsg
      ? [{ role: 'user', content: singleMsg }]
      : [];

    if (messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required.' });
    }
    if (keys.length === 0) {
      return res.status(503).json({ error: 'AI API key not configured on server.' });
    }

    const systemPrompt = await getPortfolioSystemPrompt();
    const payload = {
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: messages.slice(-12).map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: String(m.content || '').slice(0, 2000) }],
      })),
      generationConfig: { temperature: 0.55, maxOutputTokens: 1200 },
    };

    for (const key of keys) {
      const result = await callGeminiWithKey(key, payload);
      if (result.ok) {
        return res.json({ reply: result.reply });
      }
    }

    return res.status(502).json({ error: 'Unable to get AI response right now.' });
  } catch {
    return res.status(502).json({ error: 'Unable to get AI response right now.' });
  }
}

app.post('/api/portfolio-chat', chatLimiter, handlePortfolioChat);
app.post('/api/chat', chatLimiter, handlePortfolioChat);

app.use('/api/admin', adminRoutes);
app.use('/api/admin/projects', adminProjectRoutes);
app.use('/api/admin/skills', adminSkillRoutes);
app.use('/api/admin/blogs', adminBlogRoutes);
app.use('/api/admin/upload', uploadRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  });
}

export default app;
