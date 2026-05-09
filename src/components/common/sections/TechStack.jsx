import React from 'react';
import LogoLoop from '../LogoLoop';
import ScrollFloat from '../ScrollFloat';
import {
  SiReact,
  SiSupabase,
  SiFirebase,
  SiTypescript,
  SiOpenjdk,
  SiPostgresql,
  SiPython,
  SiExpo,
  SiCss,
  SiHtml5,
  SiJavascript,
} from 'react-icons/si';
import '../../styles/TechStack.css';

const techLogos = [
  { node: <SiSupabase />, title: 'Supabase', href: 'https://supabase.io' },
  { node: <SiFirebase />, title: 'Firebase', href: 'https://firebase.google.com' },
  { node: <SiTypescript />, title: 'TypeScript', href: 'https://www.typescriptlang.org' },
  { node: <SiOpenjdk />, title: 'Java', href: 'https://www.java.com' },
  { node: <SiPostgresql />, title: 'SQL', href: 'https://www.postgresql.org' },
  { node: <SiPython />, title: 'Python', href: 'https://www.python.org' },
  { node: <SiReact />, title: 'React', href: 'https://react.dev' },
  { node: <SiExpo />, title: 'React Native', href: 'https://reactnative.dev' },
  { node: <SiCss />, title: 'CSS3', href: 'https://www.w3.org/Style/CSS/Overview.en.html' },
  { node: <SiHtml5 />, title: 'HTML5', href: 'https://html.spec.whatwg.org/' },
  { node: <SiJavascript />, title: 'JavaScript', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
];

const TechStack = () => {
  return (
    <section id="tech-stack" className="tech-stack-section">
      <ScrollFloat containerClassName="tech-stack-title">
      </ScrollFloat>
      <div className="tech-stack-container">
        <LogoLoop
          logos={techLogos}
          speed={150}
          direction="left"
          logoSize={64}
          logoColor="#ff0000"
          gap={80}
          hoverSpeed={150}
          fadeOut
          fadeOutColor="#0a0a0a"
          ariaLabel="Technology Stack"
        />
      </div>
    </section>
  );
};

export default TechStack;