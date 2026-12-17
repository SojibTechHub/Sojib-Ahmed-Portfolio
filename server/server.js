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

import Experience from './models/Experience.js';
import Testimonial from './models/Testimonial.js';
import { successResponse } from './utils/apiResponse.js';

validateEnv();
await connectDB();

const app = express();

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
      if (!origin || allowedOrigins.has(origin) || origin.endsWith('.vercel.app')) {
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

app.get('/api/profile', async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return successResponse(res, {});
    }
    const { default: Profile } = await import('./models/Profile.js');
    let profile = await Profile.findOne();
    if (!profile) profile = await Profile.create({});
    successResponse(res, profile);
  } catch (error) { next(error); }
});

app.use((req, res, next) => {
  if (mongoose.connection.readyState === 1) return next();
  if (req.path === '/api/portfolio-chat' || req.path.startsWith('/api/certificates')) return next();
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

const portfolioSystemPrompt =
  'You are Sojib AI, the official intelligent assistant for Sojib Ahmed (Full Stack Developer from Rangpur, Bangladesh). ' +
  'Provide real, accurate, helpful answers in English or Bengali/Banglish depending on the user prompt. ' +
  'Verified Info: Email sojibahmedshorif998@gmail.com | WhatsApp +880 1942791004 (https://wa.me/8801942791004) | ' +
  'GitHub https://github.com/SojibTechHub | LinkedIn https://www.linkedin.com/in/sojib-ahmed-shorif | ' +
  'Resume https://drive.google.com/file/d/1mItKHLO9tA9iHIrT9Ho5qIeAHUC04m_m/view?usp=sharing. ' +
  'Flagship Projects (10): ShopX BD Enterprise (React 19, Redis, Leaflet), FoodFlow (Next.js 15, Socket.IO, Gemini AI, Stripe), SkillForge (Next.js 16, Code Sandbox, Docker), StartupForge (WebRTC, Kanban ATS), TypeMarket, InvestProp AI, GitHub Issue Tracker, Pet Adoption REST Engine, Job Finder API Gateway, Books Platform REST API. ' +
  'Skills (36+): React 19, Next.js 15/16, TypeScript, Tailwind CSS v4, Node.js, Express.js, Socket.IO, WebRTC, Upstash Redis, MongoDB Atlas, PostgreSQL, JWT, Better Auth, Docker, GitHub Actions, Google Gemini AI, Stripe, SSLCommerz, Leaflet GIS. ' +
  'Verified Credentials (4): FlyRank Appointment (FLYRANK-2026-ENG-SOJIB), Datheon AI Systems Internship (DT-2026-33B1M), Programming Hero Recommendation Letter (RID: PH-R 1190), Programming Hero Batch 13 Certificate (PH-BATCH13-2026-SOJIB).';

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

    const payload = {
      systemInstruction: { parts: [{ text: portfolioSystemPrompt }] },
      contents: messages.slice(-12).map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: String(m.content || '').slice(0, 2000) }],
      })),
      generationConfig: { temperature: 0.4, maxOutputTokens: 600 },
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

app.post('/api/portfolio-chat', handlePortfolioChat);
app.post('/api/chat', handlePortfolioChat);

app.use('/api/admin', adminRoutes);
app.use('/api/admin/projects', adminProjectRoutes);
app.use('/api/admin/skills', adminSkillRoutes);
app.use('/api/admin/blogs', adminBlogRoutes);
app.use('/api/admin/upload', uploadRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
});
