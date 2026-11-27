import React from 'react';
import { SeoHead } from '@/components/common/SeoHead';
import { TechnologyUniverseSection } from '@/components/universe/TechnologyUniverseSection';

export function TechnologyUniversePage() {
  return (
    <>
      <SeoHead
        title="WEVAXIO — The Technology Universe | Interactive 3D Tech Stack"
        description="Engineered with technology. Built for what's next. Explore 19 interconnected technology categories across languages, frameworks, AI, databases, cloud, DevOps, and 3D WebGL."
      />
      <div className="pt-16 bg-[var(--wvx-canvas)]">
        <TechnologyUniverseSection />
      </div>
    </>
  );
}

