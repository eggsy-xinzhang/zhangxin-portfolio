
import { useEffect, useRef, useState } from "react";

import { siteContent } from "./data/content";

import Education from "./sections/Education";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

import "./index.css";
import "./styles/education.css";
import "./styles/experience.css";
import "./styles/projects.css";
import "./styles/contact.css";

function App() {
  const { name, navigation, hero, abilities } = siteContent;

  // 记录当前选中的能力卡片
  const [selectedAbility, setSelectedAbility] = useState<string | null>(null);
  const lastViewedProject = useRef<Record<string, string>>({});

  // 点击能力卡片后，切换项目并滚动到项目区域
  function handleAbilityClick(abilityId: string) {
    if (selectedAbility === abilityId) {
      const projectId = lastViewedProject.current[abilityId];
      const target = projectId
        ? document.getElementById(`details-${projectId}`)
        : null;

      (target ?? document.getElementById("projects"))?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }

    setSelectedAbility(abilityId);
  }

  function handleProjectViewChange(projectId: string | null) {
    if (selectedAbility === null) return;

    if (projectId === null) {
      delete lastViewedProject.current[selectedAbility];
      return;
    }

    lastViewedProject.current[selectedAbility] = projectId;
  }

  useEffect(() => {
    if (selectedAbility === null) return;

    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [selectedAbility]);


  return (
    <>
      <header className="site-header">
        <nav className="container navigation">
          <a className="site-name" href="#home">
            {name}
          </a>

          <div className="nav-links">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main>
        {/* 首页封面 */}
        <section id="home" className="hero screen-section">
          <div className="container">
            <div className="hero-layout">
              <div className="hero-intro">
                <h1>{hero.title}</h1>
                {hero.subtitle && <h2>{hero.subtitle}</h2>}
                <p className="hero-positioning">{hero.description}</p>
              </div>
              <aside className="hire-card" aria-labelledby="hire-card-title">
                <h2 id="hire-card-title">Hire me</h2>
                <dl>
                  <div><dt>姓名</dt><dd>张馨</dd></div>
                  <div><dt>年龄</dt><dd>24</dd></div>
                  <div><dt>身份</dt><dd>2027届应届生（硕士）</dd></div>
                  <div><dt>工作语言</dt><dd>中文（母语）、英文（IELTS 7.5）</dd></div>
                  <div><dt>籍贯</dt><dd>内蒙古自治区呼和浩特市</dd></div>
                  <div><dt>状态</dt><dd>可随时到岗</dd></div>
                </dl>
              </aside>
            </div>
          </div>
        </section>

        {/* 五张能力卡片 */}
        <section id="abilities" className="abilities-section screen-section">
          <div className="container">
            <h2 className="section-title">功能索引｜点击查看项目案例</h2>

            <div className="abilities-grid">
              {abilities.map((ability) => (
                <button
                  type="button"
                  className="ability-card"
                  key={ability.id}
                  aria-pressed={selectedAbility === ability.id}
                  onClick={() => handleAbilityClick(ability.id)}
                >
                  <span className="ability-number">{ability.id}</span>

                  <div>
                    <h3>{ability.title}</h3>
                    <p>{ability.skills.join(" · ")}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 对应能力的项目展示 */}
        {selectedAbility && (
          <Projects
            selectedAbility={selectedAbility}
            onProjectViewChange={handleProjectViewChange}
          />
        )}

        {/* 教育背景 */}
        <Education />

        {/* 工作经验时间轴 */}
        <Experience />

        {/* 联络方式 */}
        <Contact />
      </main>
    </>
  );
}

export default App;


