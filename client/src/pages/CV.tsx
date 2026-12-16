import { Link } from "wouter";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Braces,
  GraduationCap,
  Network,
} from "lucide-react";
import { RouteAxis } from "@/components/RouteAxis";
import {
  education,
  engineeringProjects,
  humanMotorIntelligence,
  lab,
  profile,
  profiles,
  programmes,
  researchProjects,
  softwareResources,
  technicalCategories,
  type PublicLink,
} from "@/content/portfolio";
import { StatusTag } from "@/components/StatusTag";
import { SEO } from "@/components/SEO";

const courseDistinction =
  "While enrolled in my B.Sc. programme, I completed the MSc-level course Sensor Technologies and Biological Sensing with the highest grade (5/5, Excellent).";

const languageStatement =
  "Arabic: native. English: used for university coursework, research reading, technical writing and academic communication, including an English-taught Erasmus+ semester. No standardised language certificate is claimed.";

function ExternalLinks({ items }: { items: readonly PublicLink[] }) {
  return (
    <div className="cv-links">
      {items.map((item) => (
        <a href={item.href} target="_blank" rel="noreferrer" key={item.href}>
          {item.label} <ArrowUpRight size={13} />
        </a>
      ))}
    </div>
  );
}

export default function CV() {
  const core = researchProjects
    .filter((project) => project.track === "core")
    .sort((a, b) => a.order.localeCompare(b.order));
  const extension = researchProjects
    .filter((project) => project.track === "extension")
    .sort((a, b) => a.order.localeCompare(b.order));

  const firstThree = core;
  const lastThree = extension;
  const researchSoftware = softwareResources.filter((resource) =>
    ["myocontrol", "myoadapt", "myosim", "biosignal-fm"].includes(resource.id),
  );

  return (
    <>
      <SEO path="/cv" />

      <section className="cv-hero">
        <div>
          <p className="section-kicker-v3">Academic curriculum vitae · December 2026</p>
          <h1>{profile.name}</h1>
          <h2>{profile.identity}</h2>
          <p>
            Biomedical engineering student and early-career researcher working on reliable
            biosignal decoding, cross-subject evaluation and reproducible research. My work
            combines computational studies of sEMG and EEG with engineering prototypes and
            simulation-based investigations, while keeping the limits of each result explicit.
          </p>
          <p className="cv-hero-note">
            {profile.cityCountry} · {profile.email}
          </p>
          <ExternalLinks items={profiles} />
        </div>
        <a href={profile.cvDownload} download className="action-primary">
          Download CV (PDF) <ArrowDownToLine size={16} />
        </a>
      </section>

      <section className="cv-body">
        <article className="cv-profile-v3">
          <span>RESEARCH PROFILE</span>
          <p>
            I initiated Reliable Biosignal Decoding to examine three connected questions:
            how biosignal-decoding performance should be measured, how well it generalises
            to people absent from model development, and whether decoder outputs translate
            into useful behaviour in a simulated control task. The programme comprises six
            separate studies using sEMG, EEG and EEG–EMG data. A second programme, SurgIntent,
            explores human–robot co-learning through a virtual-reality surgical-training
            graduation project. These are research and engineering activities; they are not
            clinical systems.
          </p>
        </article>

        <RouteAxis
          context="ACADEMIC AND RESEARCH RECORD"
          stages={[
            { label: "Education", detail: "undergraduate study and Erasmus+ mobility" },
            { label: "Research", detail: "six protocol-defined studies" },
            { label: "Engineering", detail: "software, instrumentation and simulation" },
          ]}
        />

        <div className="cv-section-v3">
          <div className="cv-section-label">
            <GraduationCap size={19} />
            <span>EDUCATION & INTERNATIONAL EXPERIENCE</span>
          </div>
          <div>
            {education.map((item) => (
              <article className="cv-entry" key={item.title}>
                <small>{item.date}</small>
                <h3>{item.title}</h3>
                <strong>{item.institution}</strong>
                <p>{item.description}</p>
                {item.coursework && (
                  <>
                    <p>
                      <b>Coursework:</b> {item.coursework.join(" · ")}
                    </p>
                    <p>
                      <b>Academic distinction:</b> {courseDistinction}
                    </p>
                    <p>
                      <b>Faculty:</b> Faculty of Information Technology and Bionics,
                      Pázmány Péter Catholic University.
                    </p>
                  </>
                )}
              </article>
            ))}
          </div>
        </div>

        <div className="cv-section-v3">
          <div className="cv-section-label">
            <Network size={19} />
            <span>RESEARCH AFFILIATION</span>
          </div>
          <div>
            <article className="cv-entry">
              <small>{lab.short} · {lab.tagline}</small>
              <h3>{lab.name}</h3>
              <strong>{lab.university}</strong>
              <p>{lab.role}</p>
              <p>
                <b>Research areas:</b> {lab.areas.join(" · ")}
              </p>
            </article>
          </div>
        </div>

        <div className="cv-section-v3">
          <div className="cv-section-label">
            <Network size={19} />
            <span>RESEARCH PROGRAMMES</span>
          </div>
          <div>
            <article className="cv-entry">
              <small>{programmes.one.label} · {programmes.one.status}</small>
              <h3>
                {programmes.one.title}: {programmes.one.subtitle}
              </h3>
              <p>{programmes.one.description}</p>
              <p><b>Scope:</b> sEMG evaluation and cross-subject generalisation (Papers 1–3),
                followed by EEG, multimodal comparison and simulated control utility
                (Papers 4–6).</p>
              <p><b>Research boundary:</b> {programmes.one.boundary}</p>
            </article>
            <article className="cv-entry">
              <small>{programmes.two.label} · {programmes.two.status}</small>
              <h3>
                {programmes.two.title}: {programmes.two.subtitle}
              </h3>
              <p>{programmes.two.summary}</p>
              <p><b>Research boundary:</b> {programmes.two.boundary}</p>
            </article>
          </div>
        </div>

        <div className="cv-section-v3">
          <div className="cv-section-label">
            <Network size={19} />
            <span>SELECTED RESEARCH STUDIES</span>
          </div>
          <div>
            <p><b>sEMG · Papers 1–3</b></p>
            {firstThree.map((project) => (
              <article className="cv-entry" key={project.slug}>
                <StatusTag status={project.status} />
                <small>Paper {Number(project.order)} · {project.shortTitle}</small>
                <h3>{project.title}</h3>
                <p><b>Authors:</b> {project.authors}</p>
                <p>
                  <Link href={`/research/${project.slug}`}>
                    Study question, methods, results and limitations <ArrowUpRight size={13} />
                  </Link>
                </p>
              </article>
            ))}
            <p><b>EEG · EEG–EMG · Simulated control · Papers 4–6</b></p>
            {lastThree.map((project) => (
              <article className="cv-entry" key={project.slug}>
                <StatusTag status={project.status} />
                <small>Paper {Number(project.order)} · {project.shortTitle}</small>
                <h3>{project.title}</h3>
                <p><b>Authors:</b> {project.authors}</p>
                <p>
                  <Link href={`/research/${project.slug}`}>
                    Study question, methods, results and limitations <ArrowUpRight size={13} />
                  </Link>
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="cv-section-v3">
          <div className="cv-section-label">
            <Network size={19} />
            <span>SELECTED FINDINGS</span>
          </div>
          <div>
            <article className="cv-entry">
              <p><b>Metric integrity:</b> on NinaPro DB3, XGBoost reached 43.46% accuracy but 4.01% macro-F1, showing how class imbalance can conceal poor active-gesture recognition.</p>
              <p><b>Domain adaptation:</b> CORAL reduced measured covariance distance by 81–90%, but the associated recognition gains were modest and varied by cohort.</p>
              <p><b>EEG–EMG fusion:</b> neither tested fusion pipeline outperformed EEG-only after Holm correction in the 24-participant, eleven-class study; all four pipelines remained below the stratified-dummy macro-F1 reference.</p>
              <p><b>Simulated control:</b> the decoder with the highest task-completion rate (66.48%) also produced false grasps in 43.94% of episodes. This was an offline simulation result, not a real-time control result.</p>
            </article>
          </div>
        </div>

        <div className="cv-section-v3">
          <div className="cv-section-label">
            <Braces size={19} />
            <span>RESEARCH INFRASTRUCTURE & APPLIED ENGINEERING</span>
          </div>
          <div>
            <article className="cv-entry">
              <StatusTag status={humanMotorIntelligence.status} />
              <h3>{humanMotorIntelligence.title}</h3>
              <p>{humanMotorIntelligence.programmeStatus}</p>
              <p><b>Scope:</b> {humanMotorIntelligence.description}</p>
              <p><b>Boundary:</b> {humanMotorIntelligence.boundary}</p>
              <ExternalLinks items={humanMotorIntelligence.links} />
            </article>
            {engineeringProjects.map((item) => (
              <article className="cv-entry" key={item.title}>
                <small>{item.type} · {item.status}</small>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <p><b>Limitations:</b> {item.boundary}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="cv-section-v3">
          <div className="cv-section-label">
            <Braces size={19} />
            <span>RESEARCH SOFTWARE & OPEN SCIENCE</span>
          </div>
          <div>
            {researchSoftware.map((resource) => (
              <article className="cv-entry cv-entry-compact" key={resource.id}>
                <StatusTag status={resource.status} />
                <h3>
                  {resource.title}{"version" in resource && resource.version
                    ? ` ${resource.version}`
                    : ""}
                </h3>
                <p>{resource.description}</p>
                <div className="cv-links">
                  {resource.links.map((item) => (
                    <a href={item.href} target="_blank" rel="noreferrer" key={item.href}>
                      {item.label} <ArrowUpRight size={13} />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="cv-section-v3">
          <div className="cv-section-label">
            <Braces size={19} />
            <span>TECHNICAL PROFILE</span>
          </div>
          <div className="skill-list">
            {technicalCategories.map(([title, skills]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{skills}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="cv-section-v3">
          <div className="cv-section-label">
            <Network size={19} />
            <span>LANGUAGES & PROFESSIONAL PROFILES</span>
          </div>
          <div className="cv-entry">
            <h3>Languages</h3>
            <p>{languageStatement}</p>
            <h3>Professional profiles</h3>
            <ExternalLinks items={profiles} />
          </div>
        </div>
      </section>
    </>
  );
}
