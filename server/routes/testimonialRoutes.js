import express from 'express';
import { getTestimonials } from '../controllers/testimonialController.js';

const router = express.Router();

router.get('/testimonials', getTestimonials);

export const testimonialRoutes = router;
export const adminTestimonialRoutes = router;
export default router;
