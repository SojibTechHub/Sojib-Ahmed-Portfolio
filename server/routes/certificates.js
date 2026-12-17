import { Router } from 'express';
import mongoose from 'mongoose';
import Certificate from '../models/Certificate.js';
import defaultCertificates from '../data/certificatesData.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

const ensureSeeded = async () => {
  try {
    const count = await Certificate.countDocuments();
    if (count === 0) {
      const seeded = defaultCertificates.map((c, index) => ({
        customId: c.id,
        title: c.title,
        issuer: c.issuer,
        issuerLogo: c.issuerLogo || '📜',
        badgeText: c.badgeText,
        date: c.date,
        duration: c.duration,
        skills: c.skills || [],
        verifyUrl: c.verifyUrl,
        downloadUrl: c.downloadUrl || c.verifyUrl,
        credentialId: c.credentialId,
        color: c.color || '#06B6D4',
        image: c.image || '/certificates/certificate.png',
        featured: c.featured ?? true,
        category: c.category || 'ph-certification',
        sectorLabel: c.sectorLabel || '',
        order: index + 1,
      }));
      await Certificate.insertMany(seeded);
    }
  } catch (err) {
    console.log('Certificates seed check skipped:', err.message);
  }
};

router.get('/', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ success: true, data: defaultCertificates, total: defaultCertificates.length });
    }
    await ensureSeeded();
    let data = await Certificate.find().sort({ order: 1, createdAt: 1 });
    if (!data || data.length === 0) {
      data = defaultCertificates;
    }
    const normalized = data.map((c) => {
      const obj = c.toObject ? c.toObject() : { ...c };
      const id = (obj.customId || obj.id || '').toLowerCase();
      const issuer = (obj.issuer || '').toLowerCase();
      if (!obj.category) {
        if (id.includes('flyrank') || id.includes('datheon') || issuer.includes('flyrank') || issuer.includes('datheon')) {
          obj.category = 'internship';
          obj.sectorLabel = obj.sectorLabel || 'Industry Appointment & Offer Letter';
        } else {
          obj.category = 'ph-certification';
          obj.sectorLabel = obj.sectorLabel || 'Programming Hero Credential';
        }
      }
      return obj;
    });
    res.json({ success: true, data: normalized, total: normalized.length });
  } catch {
    res.json({ success: true, data: defaultCertificates, total: defaultCertificates.length });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const cert = req.params.id.match(/^[0-9a-fA-F]{24}$/) ? await Certificate.findById(req.params.id) : null;
    if (!cert) {
      const fallback = defaultCertificates.find((c) => c.id === req.params.id);
      if (!fallback) return res.status(404).json({ success: false, message: 'Certificate not found' });
      return res.json({ success: true, data: fallback });
    }
    res.json({ success: true, data: cert });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', protect, async (req, res) => {
  try {
    const {
      title,
      issuer,
      issuerLogo,
      badgeText,
      date,
      duration,
      skills,
      verifyUrl,
      downloadUrl,
      credentialId,
      color,
      image,
      featured,
      category,
      sectorLabel,
      order,
    } = req.body;

    if (!title || !issuer) {
      return res.status(400).json({ success: false, message: 'Title and issuer are required' });
    }

    const newCert = await Certificate.create({
      customId: req.body.id || req.body.customId || `cert-${Date.now()}`,
      title,
      issuer,
      issuerLogo: issuerLogo || '📜',
      badgeText: badgeText || 'Verified Credential',
      date: date || '2026',
      duration: duration || '',
      skills: Array.isArray(skills) ? skills : skills ? String(skills).split(',').map((s) => s.trim()).filter(Boolean) : [],
      verifyUrl: verifyUrl || '',
      downloadUrl: downloadUrl || verifyUrl || '',
      credentialId: credentialId || '',
      color: color || '#06B6D4',
      image: image || '/certificates/certificate.png',
      featured: featured !== undefined ? !!featured : true,
      category: category || (issuer.toLowerCase().includes('hero') ? 'ph-certification' : 'internship'),
      sectorLabel: sectorLabel || '',
      order: order !== undefined ? Number(order) : 99,
    });

    res.status(201).json({ success: true, data: newCert, message: 'Certificate added successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id', protect, async (req, res) => {
  try {
    const {
      title,
      issuer,
      issuerLogo,
      badgeText,
      date,
      duration,
      skills,
      verifyUrl,
      downloadUrl,
      credentialId,
      color,
      image,
      featured,
      category,
      sectorLabel,
      order,
    } = req.body;

    const updateData = {
      ...(title && { title }),
      ...(issuer && { issuer }),
      ...(issuerLogo !== undefined && { issuerLogo }),
      ...(badgeText !== undefined && { badgeText }),
      ...(date !== undefined && { date }),
      ...(duration !== undefined && { duration }),
      ...(skills !== undefined && {
        skills: Array.isArray(skills) ? skills : String(skills).split(',').map((s) => s.trim()).filter(Boolean),
      }),
      ...(verifyUrl !== undefined && { verifyUrl }),
      ...(downloadUrl !== undefined && { downloadUrl }),
      ...(credentialId !== undefined && { credentialId }),
      ...(color !== undefined && { color }),
      ...(image !== undefined && { image }),
      ...(featured !== undefined && { featured }),
      ...(category !== undefined && { category }),
      ...(sectorLabel !== undefined && { sectorLabel }),
      ...(order !== undefined && { order: Number(order) }),
    };

    let cert = null;
    if (req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      cert = await Certificate.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
    }
    if (!cert) {
      cert = await Certificate.findOneAndUpdate({ customId: req.params.id }, updateData, { new: true });
    }

    if (!cert) {
      return res.status(404).json({ success: false, message: 'Certificate not found to update' });
    }

    res.json({ success: true, data: cert, message: 'Certificate updated successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    let deleted = null;
    if (req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      deleted = await Certificate.findByIdAndDelete(req.params.id);
    }
    if (!deleted) {
      deleted = await Certificate.findOneAndDelete({ customId: req.params.id });
    }

    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Certificate not found' });
    }

    res.json({ success: true, message: 'Certificate deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/reset', protect, async (req, res) => {
  try {
    await Certificate.deleteMany({});
    const seeded = defaultCertificates.map((c, index) => ({
      customId: c.id,
      title: c.title,
      issuer: c.issuer,
      issuerLogo: c.issuerLogo || '📜',
      badgeText: c.badgeText,
      date: c.date,
      duration: c.duration,
      skills: c.skills || [],
      verifyUrl: c.verifyUrl,
      downloadUrl: c.downloadUrl || c.verifyUrl,
      credentialId: c.credentialId,
      color: c.color || '#06B6D4',
      image: c.image || '/certificates/certificate.png',
      featured: c.featured ?? true,
      category: c.category || 'ph-certification',
      sectorLabel: c.sectorLabel || '',
      order: index + 1,
    }));
    await Certificate.insertMany(seeded);
    res.json({ success: true, data: seeded, message: 'Certificates reset to defaults' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
