import express from 'express';
import { getExperience } from '../controllers/experienceController.js';
import { getTestimonials } from '../controllers/testimonialController.js';

const router = express.Router();

router.get('/experience', getExperience);
router.get('/testimonials', getTestimonials);

export const experienceRoutes = router;
export const adminExperienceRoutes = router;
export default router;
