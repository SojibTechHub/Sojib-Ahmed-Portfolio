import Project from '../models/Project.js';
import Message from '../models/Message.js';
import Blog from '../models/Blog.js';
import Skill from '../models/Skill.js';
import Certificate from '../models/Certificate.js';
import Experience from '../models/Experience.js';
import Testimonial from '../models/Testimonial.js';
import Analytics from '../models/Analytics.js';
import { successResponse } from '../utils/apiResponse.js';

export const getStats = async (req, res, next) => {
  try {
    const [
      totalProjects,
      unreadMessages,
      totalBlogPosts,
      totalSkills,
      totalCertificates,
      totalExperience,
      totalTestimonials,
      analyticsDoc,
    ] = await Promise.all([
      Project.countDocuments(),
      Message.countDocuments({ read: false }),
      Blog.countDocuments(),
      Skill.countDocuments(),
      Certificate.countDocuments(),
      Experience.countDocuments(),
      Testimonial.countDocuments(),
      Analytics.findOne({ key: 'global' }).lean(),
    ]);

    const breakdownEntries = analyticsDoc?.projectBreakdown
      ? Object.entries(analyticsDoc.projectBreakdown)
          .sort((a, b) => Number(b[1]) - Number(a[1]))
          .slice(0, 5)
          .map(([slug, count]) => ({ slug, count: Number(count) }))
      : [];

    successResponse(res, {
      totalProjects,
      unreadMessages,
      totalBlogPosts,
      totalSkills,
      totalCertificates,
      totalExperience,
      totalTestimonials,
      analytics: {
        pageViews: analyticsDoc?.pageViews || 0,
        projectViews: analyticsDoc?.projectViews || 0,
        resumeClicks: analyticsDoc?.resumeClicks || 0,
        certificateViews: analyticsDoc?.certificateViews || 0,
        topProjects: breakdownEntries,
      },
    });
  } catch (error) { next(error); }
};

export const getRecentMessages = async (req, res, next) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 }).limit(5);
    successResponse(res, messages);
  } catch (error) { next(error); }
};
