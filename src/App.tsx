/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Static shape for each sample news story
interface NewsStory {
  id: number;
  category: string;
  headline: string;
  description: string;
  dateLabel: string;
  isoDate: string;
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
  },
  {
    id: 2,
    category: 'Environment',
    headline: 'Green Energy Initiatives Gain Momentum Across the Globe',
    description:
      'Renewable energy capacity reached new milestones this year as coastal wind farms and utility-scale solar arrays expanded across multiple continents. Falling installation costs and stronger grid storage solutions are accelerating the shift away from fossil fuels.',
    dateLabel: 'December 15, 2026',
    isoDate: '2026-12-15',
  },
  {
    id: 3,
    category: 'Science',
    headline: 'Space Exploration Opens New Doors for Scientific Discovery',
    description:
      'Next-generation deep-space observatories are returning sharper images of distant galaxies and planetary atmospheres than ever before. Astronomers say the incoming data is refining our understanding of how stars, worlds, and life-supporting chemistry emerge.',
    dateLabel: 'December 12, 2026',
    isoDate: '2026-12-12',
  },
];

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
                <div className="card-body d-flex flex-column news-card-body">
                  {/* 1. News Category (clean unboxed text in deep red) */}
                  <p className="news-category">{story.category}</p>

                  {/* 2. Headline */}
                  <h3 className="card-title news-headline">{story.headline}</h3>

                  {/* 3. Short Description (2-3 sentences) */}
                  <p className="card-text news-description">{story.description}</p>

                  {/* 4. Publication Date aligned at the bottom of every card */}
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
