import { useEffect } from 'react';
import { Hero } from '../components/sections/Hero';
import { TrustBar } from '../components/sections/TrustBar';
import { About } from '../components/sections/About';
import { Skills } from '../components/sections/Skills';
import { Projects } from '../components/sections/Projects';
import { Services } from '../components/sections/Services';
import { Certificates } from '../components/sections/Certificates';
import { Education } from '../components/sections/Education';
import { GitHubSection } from '../components/sections/GitHubSection';
import { BlogSection } from '../components/sections/BlogSection';
import { Testimonials } from '../components/sections/Testimonials';
import { CV } from '../components/sections/CV';
import { Contact } from '../components/sections/Contact';
import { FinalCTA } from '../components/sections/FinalCTA';
import { SEO } from '../components/common/SEO';
import { StackingSection } from '../components/ui/StackingSection';
import { useProfile } from '../hooks/useProfile';
import { trackEvent } from '../api/analyticsApi';

export const Home = () => {
  const { profile } = useProfile();
  const vis = profile.sectionVisibility;

  useEffect(() => {
    const key = 'portfolio_viewed_session';
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, '1');
      trackEvent('pageView');
    }
  }, []);

  const sections = [
    <Hero key="hero" />,
    vis.trustBar !== false && <TrustBar key="trustBar" />,
    vis.about !== false && <About key="about" />,
    vis.skills !== false && <Skills key="skills" />,
    vis.projects !== false && <Projects key="projects" />,
    vis.services !== false && <Services key="services" />,
    vis.certificates !== false && <Certificates key="certificates" />,
    vis.education !== false && <Education key="education" />,
    vis.github === true && <GitHubSection key="github" />,
    vis.blog === true && <BlogSection key="blog" />,
    vis.testimonials === true && <Testimonials key="testimonials" />,
    vis.resume !== false && <CV key="resume" />,
    vis.contact !== false && <Contact key="contact" />,
    vis.finalCta !== false && <FinalCTA key="finalCta" />,
  ].filter(Boolean);

  return (
    <>
      <SEO title={`${profile.name} | ${profile.role}`} description={profile.bio} />
      <div className="flex flex-col">
        {sections.map((section, idx) => (
          <StackingSection key={idx} index={idx}>
            {section}
          </StackingSection>
        ))}
      </div>
    </>
  );
};
