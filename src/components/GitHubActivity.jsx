import { useEffect, useMemo, useState } from "react";
import { Code2, ExternalLink } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const priorityRepositories = [
  "LawGyan-AI-Chatbot-for-Legal-Help",
  "CloudStorage",
  "vighnesh-storehub",
];

function getActivityDays(events) {
  const today = new Date();
  const end = Date.UTC(
    today.getUTCFullYear(),
    today.getUTCMonth(),
    today.getUTCDate(),
  );
  const weekday = new Date(end).getUTCDay();
  const daysSinceMonday = (weekday + 6) % 7;
  const start = end - (12 * 7 + daysSinceMonday) * 24 * 60 * 60 * 1000;
  const counts = new Map();

  events.forEach((event) => {
    const date = event.created_at?.slice(0, 10);
    if (date) counts.set(date, (counts.get(date) ?? 0) + 1);
  });

  return Array.from({ length: 91 }, (_, index) => {
    const date = new Date(start + index * 24 * 60 * 60 * 1000);
    const key = date.toISOString().slice(0, 10);
    const count = counts.get(key) ?? 0;
    return {
      date: key,
      count,
      level: count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : count <= 6 ? 3 : 4,
    };
  });
}

function getContributionDays(contributions) {
  return contributions.map(({ date, count, level }) => ({
    date,
    count,
    level,
  }));
}

function selectRepositories(repositories) {
  const byName = new Map(
    repositories.map((repository) => [repository.name.toLowerCase(), repository]),
  );
  const featured = priorityRepositories
    .map((name) => byName.get(name.toLowerCase()))
    .filter(Boolean);

  for (const repository of repositories) {
    if (
      featured.length >= 3 ||
      repository.name.toLowerCase() === "kapil-portfolio" ||
      featured.some((item) => item.id === repository.id)
    ) {
      continue;
    }
    featured.push(repository);
  }

  return featured.slice(0, 3);
}

function fallbackRepositories() {
  return portfolioData.repositoryFallbacks.map((repository) => ({
    id: repository.name,
    name: repository.name,
    description: repository.description,
    html_url: repository.html_url,
    language: null,
  }));
}

export default function GitHubActivity() {
  const [repositories, setRepositories] = useState(null);
  const [events, setEvents] = useState(null);
  const [contributionData, setContributionData] = useState(null);
  const [repositoryUnavailable, setRepositoryUnavailable] = useState(false);
  const [activityUnavailable, setActivityUnavailable] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const options = {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      signal: controller.signal,
    };
    const fetchJson = async (url) => {
      const response = await fetch(url, options);
      if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
      return response.json();
    };

    Promise.allSettled([
      fetchJson(
        "https://api.github.com/users/KapilUgale/repos?sort=updated&per_page=100",
      ),
      fetchJson(
        "https://api.github.com/users/KapilUgale/events/public?per_page=100",
      ),
      fetch("https://github-contributions-api.jogruber.de/v4/KapilUgale?y=last", {
        signal: controller.signal,
      }).then(async (response) => {
        if (!response.ok) {
          throw new Error(`Contribution API returned ${response.status}`);
        }
        return response.json();
      }),
    ]).then(([repositoryResult, activityResult, contributionResult]) => {
      if (controller.signal.aborted) return;

      if (
        repositoryResult.status === "fulfilled" &&
        Array.isArray(repositoryResult.value)
      ) {
        setRepositories(
          selectRepositories(
            repositoryResult.value.filter((repository) => !repository.fork),
          ),
        );
      } else {
        setRepositories(fallbackRepositories());
        setRepositoryUnavailable(true);
      }

      if (
        activityResult.status === "fulfilled" &&
        Array.isArray(activityResult.value)
      ) {
        setEvents(activityResult.value);
      } else {
        setActivityUnavailable(true);
      }

      if (
        contributionResult.status === "fulfilled" &&
        Array.isArray(contributionResult.value?.contributions) &&
        contributionResult.value.contributions.length > 0
      ) {
        setContributionData({
          days: getContributionDays(contributionResult.value.contributions),
          total: contributionResult.value.total?.lastYear ?? null,
        });
      } else {
        setActivityUnavailable(true);
      }
    });

    return () => controller.abort();
  }, []);

  const activityDays = useMemo(() => {
    if (contributionData) return contributionData.days;
    return events ? getActivityDays(events) : [];
  }, [contributionData, events]);
  const weekCount = Math.ceil(activityDays.length / 7);
  const usesContributions = Boolean(contributionData);
  const chartAvailable = activityDays.length > 0;
  const activityDescription = usesContributions
    ? "GitHub contributions over the last year"
    : "Recent public GitHub event activity, day by day";
  const activityTitle = usesContributions
    ? "GitHub contributions"
    : "Recent public activity";
  const activitySubtitle = usesContributions
    ? `${contributionData.total ?? "Recent"} contribution${
        contributionData.total === 1 ? "" : "s"
      } in the last year`
    : "Public events over the last 13 weeks";

  const renderWeek = (weekIndex) => {
    const days = activityDays.slice(weekIndex * 7, weekIndex * 7 + 7);
    return (
      <div className="activity-week" key={weekIndex}>
        {days.map((day) => (
          <span
            key={day.date}
            className="activity-cell"
            data-level={day.level}
            title={`${day.date}: ${day.count} ${
              usesContributions
                ? day.count === 1
                  ? "contribution"
                  : "contributions"
                : day.count === 1
                  ? "public event"
                  : "public events"
            }`}
          />
        ))}
        {Array.from({ length: 7 - days.length }, (_, index) => (
          <span
            key={`empty-${weekIndex}-${index}`}
            className="activity-cell is-empty"
            aria-hidden="true"
          />
        ))}
      </div>
    );
  };

  return (
    <section
      id="github"
      className="github-section"
      aria-labelledby="github-heading"
    >
      <div className="section-wrap section-space">
        <div className="section-heading">
          <p className="eyebrow">05 / OPEN SOURCE</p>
          <div className="flex flex-wrap justify-between items-end gap-4">
            <h2 id="github-heading" className="section-title">
              Around GitHub<span className="text-accent">.</span>
            </h2>
            <a
              href={portfolioData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Visit my profile
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
          <p className="section-intro">
            Contribution activity and selected repositories, loaded from
            GitHub and community-maintained APIs.
          </p>
        </div>

        <div className="activity-card">
          <div className="activity-heading">
            <div className="activity-icon">
              <Code2 size={19} aria-hidden="true" />
            </div>
            <div>
              <h3>{activityTitle}</h3>
              <p>{activitySubtitle}</p>
            </div>
          </div>

          {chartAvailable ? (
            <div
              className="activity-chart"
              role="img"
              aria-label={activityDescription}
              tabIndex={0}
            >
              <div className="activity-weekdays" aria-hidden="true">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>
              <div
                className="activity-weeks"
                style={{ "--activity-weeks": weekCount }}
              >
                {Array.from({ length: weekCount }, (_, weekIndex) =>
                  renderWeek(weekIndex),
                )}
              </div>
            </div>
          ) : (
            <p className="activity-fallback" role="status">
              {activityUnavailable
                ? "Contribution data is unavailable. The GitHub profile remains available above."
                : "Loading GitHub activity…"}
            </p>
          )}

          {chartAvailable && (
            <div className="activity-legend" aria-hidden="true">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((level) => (
                <span
                  className="activity-cell"
                  data-level={level}
                  key={level}
                />
              ))}
              <span>More</span>
            </div>
          )}

          <p className="activity-note">
            {usesContributions
              ? "Contribution data comes from the GitHub Contributions API; its coverage depends on the data available for this profile."
              : events
                ? "Fallback view shows only public GitHub events; it is not a full contribution count."
                : "If activity data is unavailable, you can still explore the public profile and repositories."}
          </p>
        </div>

        <div className="github-repositories">
          <h3 className="repository-heading">Featured repositories</h3>
          {repositoryUnavailable && (
            <p className="activity-fallback" role="status">
              Live repository details are unavailable; showing project links
              already in this portfolio.
            </p>
          )}
          <div className="repository-grid">
            {(repositories ?? []).map((repository) => (
              <article className="repository-card" key={repository.id}>
                <div className="repository-card-top">
                  <h4>{repository.name}</h4>
                  <a
                    href={repository.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${repository.name} on GitHub`}
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                </div>
                <p>
                  {repository.description ||
                    "Open the repository to explore its source and documentation."}
                </p>
                {repository.language && (
                  <span className="repository-language">
                    <span aria-hidden="true" />
                    {repository.language}
                  </span>
                )}
              </article>
            ))}
            {repositories === null && (
              <p className="activity-fallback" role="status">
                Loading repository details…
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
