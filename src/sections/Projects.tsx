
import { useState } from "react";
import { siteContent } from "../data/content";
import OolongProject from "./OolongProject";

function ThreadsCarousel({ images, index, setIndex }: { images: string[]; index: number; setIndex: (index: number) => void }) {
  return <div className="threads-carousel" aria-label="Threads 内容图片轮播">{images.map((src, i) => { const offset = (i - index + images.length) % images.length; const signed = offset > images.length / 2 ? offset - images.length : offset; return <button type="button" className="threads-slide" key={src} style={{ "--offset": signed } as React.CSSProperties} onMouseEnter={() => setIndex(i)} onFocus={() => setIndex(i)} onClick={() => setIndex(i)} aria-label={`查看第 ${i + 1} 张图片`}><img src={src} alt={`Threads 帖子截图 ${i + 1}`} /></button>; })}</div>;
}

const compactNumberedSpacing = (text: string) =>
  text.replace(/\n\s*\n(?=\d+\.\s)/g, "\n");

type ProjectsProps = {
  selectedAbility: string | null;
  onProjectViewChange: (projectId: string | null) => void;
};

export default function Projects({
  selectedAbility,
  onProjectViewChange,
}: ProjectsProps) {
  const [expandedProject, setExpandedProject] =
    useState<string | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(3);

  
const { abilities } = siteContent;

// 如果 projects 数据不存在，先使用空数组，防止白屏
const projects = siteContent.projects ?? [];

const selected = abilities.find(
  (ability) => ability.id === selectedAbility
);

const visibleProjects = selectedAbility
  ? projects.filter((project) =>
      project.abilityIds?.includes(selectedAbility)
    )
  : [];


  return (
    <section
      id="projects"
      className="content-section projects-section"
    >
      <div className="container">
        <div className="projects-heading">
          <h2>{selected ? selected.title : "项目展示"}</h2>
          <span>PROJECTS</span>
        </div>

        {!selected && (
          <p className="projects-empty">
            请点击首页的能力卡片，查看对应项目。
          </p>
        )}

        {selected && (
          <div className="projects-list">
            {selectedAbility === "03" && (
              <article className="project-item">
                <div className="project-row"><div className="project-info"><h3>Oolong | 门店库存与供应链运营管理</h3><p>库存监控 · 采购订货 · 供应商协调 · 门店运营</p></div><button type="button" className="project-toggle" aria-expanded={expandedProject === "oolong"} aria-controls="details-oolong" onClick={() => { const next = expandedProject === "oolong" ? null : "oolong"; setExpandedProject(next); onProjectViewChange(next); }}>{expandedProject === "oolong" ? "收起详情 ↑" : "查看详情 ↗"}</button></div>
                {expandedProject === "oolong" && <div id="details-oolong" className="project-details"><OolongProject /></div>}
              </article>
            )}
            {visibleProjects.map((project) => {
              const isExpanded =
                expandedProject === project.id;
              const featuredCase =
                "featuredCase" in project
                  ? project.featuredCase
                  : undefined;
              const portfolioByIndustry =
                "portfolioByIndustry" in project
                  ? project.portfolioByIndustry
                  : undefined;
              const articleGroups =
                "articleGroups" in project
                  ? project.articleGroups
                  : undefined;
              const linkGroups =
                "linkGroups" in project
                  ? project.linkGroups
                  : undefined;
              const overallResults =
                "overallResults" in project
                  ? project.overallResults
                  : undefined;
              const outcomeSections =
                "outcomeSections" in project
                  ? project.outcomeSections
                  : undefined;
              const projectDetails =
                "projectDetails" in project
                  ? project.projectDetails
                  : undefined;
              const overview =
                "overview" in project
                  ? project.overview
                  : undefined;
              const catalogMeta =
                "catalogMeta" in project
                  ? project.catalogMeta
                  : "按行业分类 · 25篇";
              const hidePortfolioGroupLabels =
                "hidePortfolioGroupLabels" in project
                  ? project.hidePortfolioGroupLabels
                  : false;

              return (
                <article
                  className="project-item"
                  key={project.id}
                >
                  <div className="project-row">
                    <div className="project-info">
                      <h3>{project.title}</h3>
                      <p>{project.summary}</p>
                    </div>
        <button
                      type="button"
                      className="project-toggle"
                      aria-expanded={isExpanded}
                      aria-controls={`details-${project.id}`}
                      onClick={() => {
                        const nextProject = isExpanded
                          ? null
                          : project.id;
                        setExpandedProject(nextProject);
                        onProjectViewChange(nextProject);
                      }}
                    >
                      {isExpanded
                        ? "收起详情 ↑"
                        : "查看详情 ↗"}
                    </button>
                  </div>

                  {isExpanded && (
                    <div
                      id={`details-${project.id}`}
                      className="project-details"
                    >
                      {"description" in project && project.description ? (
                        <div>
                          <h4>项目说明</h4>
                        <p className="project-description-bordered">{project.description}</p>
                        </div>
                      ) : null}
                      {"analysisSections" in project && project.analysisSections ? (
                        <div className="threads-analysis-sections">
                          {project.analysisSections.map((section) => (
                            <section key={section.title}>
                              <h4>{section.title}</h4>
                              {"table" in section && section.table ? <div className="threads-analysis-table-wrap"><table className="threads-analysis-table"><thead><tr>{section.table.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row, rowIndex) => <tr key={`${section.title}-${rowIndex}`}>{row.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>)}</tr>)}</tbody></table></div> : null}
                              {"cards" in section && section.cards ? <div className="threads-analysis-cards">{section.cards.map((card) => <article className="threads-analysis-card" key={card.title}><h5>{card.title}</h5><ul>{card.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div> : null}
                              {section.body.split("\n").map((line, index) => line ? <p key={`${section.title}-${index}`}>{section.title.startsWith("传播方式：") && (line.startsWith("算法推荐传播") || line.startsWith("社交互动传播") || line.startsWith("跨平台传播")) ? <strong>{line}</strong> : line}</p> : <div className="threads-analysis-space" key={`${section.title}-${index}`} />)}
                            </section>
                          ))}
                        </div>
                      ) : (
                      <>
                      {overview ? (
                        <dl className="project-overview">
                          <div>
                            <dt>时间</dt>
                            <dd>{overview.period}</dd>
                          </div>
                          <div>
                            <dt>角色</dt>
                            <dd>{overview.role}</dd>
                          </div>
                          <div>
                            <dt>工作内容</dt>
                            <dd>{overview.scope}</dd>
                          </div>
                          <div>
                            <dt>交付成果</dt>
                            <dd>{overview.deliverables}</dd>
                          </div>
                        </dl>
                      ) : null}

                      {"background" in project && project.background ? <div><h4>项目背景</h4><p>{project.background}</p></div> : null}

                      {"objective" in project && project.objective ? <div><h4>项目目标</h4><p>{compactNumberedSpacing(project.objective)}</p></div> : null}

                      <div>
                        <h4>我的职责与工作内容</h4>
                        <p>{compactNumberedSpacing(project.contribution ?? "")}</p>
                      </div>

                      {"technologyStack" in project && project.technologyStack ? (
                        <div>
                          <h4>技术栈</h4>
                          <p>{project.technologyStack}</p>
                        </div>
                      ) : null}

                      <div>
                        <div className="project-outcome-heading">
                          <h4>项目成果</h4>
                          {(featuredCase && portfolioByIndustry) || articleGroups || linkGroups ? (
                            <span>点击名称查看完整案例</span>
                          ) : null}
                        </div>
                        {outcomeSections ? (
                          <div className="project-outcome outcome-sections">
                            {outcomeSections.map((section) => (
                              <section
                                className={`outcome-section ${
                                  "image" in section && section.image ? "has-figure" : ""
                                }`}
                                key={section.title}
                              >
                                <div className="outcome-section-copy">
                                  <h5>{section.title}</h5>
                                  <p>{section.description}</p>
                                  <ul>
                                    {section.bullets.map((item) => (
                                      <li key={item}>{item}</li>
                                    ))}
                                  </ul>
                                </div>

                                {"image" in section && section.image ? (
                                  <figure className="outcome-figure">
                                    <img
                                      src={section.image}
                                      alt={section.imageAlt}
                                      loading="lazy"
                                    />
                                    <figcaption>{section.imageCaption}</figcaption>
                                  </figure>
                                ) : null}
                              </section>
                            ))}
                          </div>
                        ) : featuredCase && portfolioByIndustry ? (
                          <div className="project-outcome">
                            <section className="featured-case">
                              <p className="outcome-eyebrow">代表案例</p>
                              <div className="featured-case-heading">
                                {featuredCase.url ? (
                                  <a
                                    className="featured-case-title"
                                    href={featuredCase.url}
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    {featuredCase.title}
                                  </a>
                                ) : (
                                  <span className="featured-case-title">
                                    {featuredCase.title}
                                  </span>
                                )}
                              </div>

                              <div className="featured-case-details">
                                <p>{featuredCase.summary}</p>
                                <div className="case-tags">
                                  {featuredCase.tags.map((tag) => (
                                    <span key={tag}>{tag}</span>
                                  ))}
                                </div>
                                <p className="case-performance">
                                  {featuredCase.performance}
                                </p>
                              </div>

                            </section>

                            <section className="portfolio-catalog">
                              <div className="catalog-heading">
                                <p className="outcome-eyebrow">完整作品目录</p>
                                <span>{catalogMeta}</span>
                              </div>

                              <div
                                className={`industry-grid${hidePortfolioGroupLabels ? " is-flat" : ""}`}
                              >
                                {portfolioByIndustry.map((group) => (
                                  <section className="industry-group" key={group.industry}>
                                    {!hidePortfolioGroupLabels && <h5>{group.industry}</h5>}
                                    <ul>
                                      {group.articles.map((article) => (
                                        <li
                                          className="catalog-article"
                                          key={`${article.url}-${article.title}`}
                                        >
                                          <a
                                            href={article.url}
                                            target="_blank"
                                            rel="noreferrer"
                                          >
                                            {article.title}
                                          </a>
                                          {"performance" in article &&
                                          typeof article.performance === "string" &&
                                          article.performance ? (
                                            <span className="catalog-performance">
                                              {article.performance}
                                            </span>
                                          ) : null}
                                        </li>
                                      ))}
                                    </ul>
                                  </section>
                                ))}
                              </div>
                            </section>
                          </div>
                        ) : articleGroups ? (
                          <div className="article-outcome">
                            {articleGroups.map((group) => (
                              <section className="article-category" key={group.category}>
                                <h5>{group.category}</h5>
                                <div className="insight-articles">
                                  {group.articles.map((article) => (
                                    <article className="insight-article" key={article.url}>
                                      <a
                                        className="insight-article-title"
                                        href={article.url}
                                        target="_blank"
                                        rel="noreferrer"
                                      >
                                        {article.title}
                                      </a>

                                      <div className="case-tags insight-tags">
                                        {article.tags.map((tag) => (
                                          <span key={tag}>{tag}</span>
                                        ))}
                                      </div>

                                      <dl className="insight-summary">
                                        <div>
                                          <dt>传播目标</dt>
                                          <dd>{article.communicationGoal}</dd>
                                        </div>
                                        <div>
                                          <dt>研究议题</dt>
                                          <dd>{article.researchTopic}</dd>
                                        </div>
                                        <div>
                                          <dt>核心观点</dt>
                                          <dd>{article.coreViewpoint}</dd>
                                        </div>
                                      </dl>
                                    </article>
                                  ))}
                                </div>
                              </section>
                            ))}
                          </div>
                        ) : linkGroups ? (
                          <div className="link-outcome">
                            {linkGroups.map((group) => (
                              <section className="result-link-group" key={group.category}>
                                <h5>{group.category}</h5>
                                <ul>
                                  {group.articles.map((article) => (
                                    <li key={article.url}>
                                      <a
                                        href={article.url}
                                        target="_blank"
                                        rel="noreferrer"
                                      >
                                        {article.title}
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </section>
                            ))}
                          </div>
                        ) : overallResults ? (
                          <section className="social-results">
                            <h5>整体传播成果</h5>

                            <div className="result-metrics">
                              {overallResults.summaryStats.map((stat) => (
                                <div className="result-metric" key={stat.label}>
                                  <strong>
                                    {stat.value}
                                    <small>{stat.unit}</small>
                                  </strong>
                                  <span>{stat.label}</span>
                                </div>
                              ))}
                            </div>

                            <div className="peak-result">
                              <div className="peak-result-total">
                                <span>{overallResults.peak.label}</span>
                                <strong>
                                  {overallResults.peak.value}
                                  <small>{overallResults.peak.unit}</small>
                                </strong>
                              </div>
                              <ul>
                                {overallResults.peak.breakdown.map((stat) => (
                                  <li key={stat.label}>
                                    <span>{stat.label}</span>
                                    <strong>
                                      {stat.value}<small>{stat.unit}</small>
                                    </strong>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <p className="result-date">{overallResults.asOf}</p>

                            {"portfolio" in overallResults && overallResults.portfolio ? (
                              <div className="portfolio-cta">
                                <div className="portfolio-cta-copy">
                                  <strong>完整作品目录</strong>
                                  <span>{overallResults.portfolio.description}</span>
                                </div>
                                <a
                                  className="portfolio-cta-button"
                                  href={overallResults.portfolio.url}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  {overallResults.portfolio.label}
                                </a>
                              </div>
                            ) : null}
                          </section>
                        ) : projectDetails ? (
                          <div className="project-outcome project-details-outcome">
                            <p>{compactNumberedSpacing(project.outcome ?? "")}</p>

                            <section className="project-research-details">
                              <h5>项目细节</h5>
                              <div className="project-detail-sections">
                                {projectDetails.map((detail) => (
                                  <section className="project-detail-section" key={detail.title}>
                                    <h6>{detail.title}</h6>

                                    {"description" in detail && detail.description ? (
                                      <p>{detail.description}</p>
                                    ) : null}

                                    {"bullets" in detail && detail.bullets ? (
                                      <ul className="project-detail-list">
                                        {detail.bullets.map((item) => (
                                          <li key={item}>{item}</li>
                                        ))}
                                      </ul>
                                    ) : null}

                                    {"table" in detail && detail.table ? (
                                      <div className="project-detail-table-wrap">
                                        <table className="project-detail-table">
                                          <thead>
                                            <tr>
                                              {detail.table.headers.map((header) => (
                                                <th key={header} scope="col">{header}</th>
                                              ))}
                                            </tr>
                                          </thead>
                                          <tbody>
                                            {detail.table.rows.map((row, rowIndex) => (
                                              <tr key={`${detail.title}-${rowIndex}`}>
                                                {row.map((cell, cellIndex) => (
                                                  <td key={`${detail.title}-${rowIndex}-${cellIndex}`}>
                                                    {cell}
                                                  </td>
                                                ))}
                                              </tr>
                                            ))}
                                          </tbody>
                                        </table>
                                      </div>
                                    ) : null}

                                    {"conclusion" in detail &&
                                    typeof detail.conclusion === "string" &&
                                    detail.conclusion ? (
                                      <p>{detail.conclusion}</p>
                                    ) : null}
                                  </section>
                                ))}
                              </div>
                            </section>
                          </div>
                        ) : (
                          <>
                            {project.id === "project-4" ? <p className="threads-outcome">{(project.outcome ?? "").split("\n").map((part, i) => <span key={i}>{part.split(/(\*\*.*?\*\*)/g).map((chunk, j) => chunk.startsWith("**") && chunk.endsWith("**") ? <strong key={j}>{chunk.slice(2, -2)}</strong> : chunk)}</span>)}</p> : <p>{compactNumberedSpacing(project.outcome ?? "")}</p>}
                            {"carouselImages" in project && Array.isArray(project.carouselImages) && <ThreadsCarousel images={project.carouselImages} index={carouselIndex} setIndex={setCarouselIndex} />}
                          </>
                        )}
                      </div>
                      </>
                      )}

                      {"githubUrl" in project && project.githubUrl ? (
                        <a
                          className="project-github-link"
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          查看 GitHub 项目 ↗
                        </a>
                      ) : null}
                    </div>
                  )}
                </article>
              );
            })}

            {visibleProjects.length === 0 && (
              <p className="projects-empty">
                该能力方向的项目暂未添加。
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
