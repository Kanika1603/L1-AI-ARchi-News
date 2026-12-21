/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Newspaper } from 'lucide-react';

// ES imports ensure Vite bundles images with relative paths for GitHub Pages subpaths
import aiEducationImg from './assets/images/ai_education_classroom_1797896632635.jpg';
import greenEnergyImg from './assets/images/green_energy_landscape_1797896633503.jpg';
import spaceExplorationImg from './assets/images/space_exploration_observatory_1797896632301.jpg';

// Static shape for each sample news story
interface NewsStory {
  id: number;
  category: string;
  headline: string;
  description: string;
  dateLabel: string;
  isoDate: string;
  imageSrc: string;
  imageAlt: string;
}

// Exactly three static sample stories for the MyNews Latest News section
const NEWS_STORIES: NewsStory[] = [
  {
    id: 1,
    category: 'Technology',
    headline: 'Artificial Intelligence is Transforming the Future of Education',
    description:
      'Schools and universities are adopting adaptive learning tools that tailor lessons to each student’s pace and strengths. Educators report that these systems free up valuable classroom time for deeper discussion, mentorship, and creative problem-solving.',
    dateLabel: 'December 18, 2026',
    isoDate: '2026-12-18',
    imageSrc: aiEducationImg,
    imageAlt:
      'University students and an instructor collaborating with tablets inside a sunlit modern library classroom.',
  },
  {
    id: 2,
    category: 'Environment',
    headline: 'Green Energy Initiatives Gain Momentum Across the Globe',
    description:
      'Renewable energy capacity reached new milestones this year as coastal wind farms and utility-scale solar arrays expanded across multiple continents. Falling installation costs and stronger grid storage solutions are accelerating the shift away from fossil fuels.',
    dateLabel: 'December 15, 2026',
    isoDate: '2026-12-15',
    imageSrc: greenEnergyImg,
    imageAlt:
      'White wind turbines and rows of solar panels across green coastal hills at golden hour.',
  },
  {
    id: 3,
    category: 'Science',
    headline: 'Space Exploration Opens New Doors for Scientific Discovery',
    description:
      'Next-generation deep-space observatories are returning sharper images of distant galaxies and planetary atmospheres than ever before. Astronomers say the incoming data is refining our understanding of how stars, worlds, and life-supporting chemistry emerge.',
    dateLabel: 'December 12, 2026',
    isoDate: '2026-12-12',
    imageSrc: spaceExplorationImg,
    imageAlt:
      'A next-generation deep-space telescope with gold thermal shielding inside an aerospace cleanroom hall.',
  },
];

// Resilient image wrapper: shows a clean fallback if an image fails to load
function NewsCardImage({ story }: { story: NewsStory }) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="news-card-media">
      {hasError ? (
        <div className="news-card-fallback" role="img" aria-label={story.imageAlt}>
          <Newspaper size={28} aria-hidden="true" />
          <span className="small fw-semibold">{story.category}</span>
        </div>
      ) : (
        <img
          src={story.imageSrc}
          alt={story.imageAlt}
          className="card-img-top news-card-img"
          referrerPolicy="no-referrer"
          loading="eager"
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
}

// Main component rendering ONLY the Latest News section
export default function App() {
  return (
    <section
      id="latest-news"
      className="latest-news-section"
      aria-labelledby="latest-news-heading"
    >
      <div className="container latest-news-container">
        {/* Section Title */}
        <div className="section-header">
          <h2 id="latest-news-heading" className="section-heading">
            Latest News
          </h2>
        </div>

        {/* Responsive Bootstrap 5 Three-Column Card Grid */}
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {NEWS_STORIES.map((story) => (
            <div className="col" key={story.id}>
              {/* Equal-height Bootstrap card using flexbox */}
              <article className="card h-100 d-flex flex-column news-card">
                {/* 1. Story Image */}
                <NewsCardImage story={story} />

                {/* Card Body */}
                <div className="card-body d-flex flex-column news-card-body">
                  {/* 2. News Category (clean unboxed text in deep red) */}
                  <p className="news-category">{story.category}</p>

                  {/* 3. Headline */}
                  <h3 className="card-title news-headline">{story.headline}</h3>

                  {/* 4. Short Description (2-3 sentences) */}
                  <p className="card-text news-description">{story.description}</p>

                  {/* 5. Publication Date aligned at the bottom of every card */}
                  <div className="news-date-row">
                    <time className="news-date" dateTime={story.isoDate}>
                      {story.dateLabel}
                    </time>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
