import { Mail, Phone, MapPin, Globe, ExternalLink, Code2 } from "lucide-react";

export const ModernTemplate = ({ data }) => {
  const { personalInfo = {}, summary = "", skills = [], experience = [], education = [], projects = [], certifications = [] } = data;

  return (
    <div className="resume-preview bg-white text-slate-900 p-8 shadow-sm rounded-xl font-sans text-xs leading-relaxed max-w-[800px] mx-auto border border-slate-200">
      <div className="border-b-2 border-blue-600 pb-5 mb-5">
        <h1 className="text-2xl font-black tracking-tight text-slate-900">
          {personalInfo.fullName || "Your Full Name"}
        </h1>
        <p className="text-sm font-bold text-blue-600 mt-0.5">
          {personalInfo.jobTitle || "Target Job Role"}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-600">
          {personalInfo.email && (
            <span className="flex items-center gap-1">
              <Mail className="w-3 h-3 text-blue-600" /> {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-1">
              <Phone className="w-3 h-3 text-blue-600" /> {personalInfo.phone}
            </span>
          )}
          {personalInfo.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3 text-blue-600" /> {personalInfo.location}
            </span>
          )}
          {personalInfo.website && (
            <span className="flex items-center gap-1">
              <Globe className="w-3 h-3 text-blue-600" /> {personalInfo.website}
            </span>
          )}
          {personalInfo.linkedin && (
            <span className="flex items-center gap-1">
              <ExternalLink className="w-3 h-3 text-blue-600" /> {personalInfo.linkedin.replace(/^https?:\/\/(www\.)?/, "")}
            </span>
          )}
          {personalInfo.github && (
            <span className="flex items-center gap-1">
              <Code2 className="w-3 h-3 text-blue-600" /> {personalInfo.github.replace(/^https?:\/\/(www\.)?/, "")}
            </span>
          )}
        </div>
      </div>

      {summary && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-800 border-b border-slate-100 pb-1 mb-2">
            Professional Summary
          </h2>
          <p className="text-slate-700 leading-normal">{summary}</p>
        </div>
      )}

      {experience.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-800 border-b border-slate-100 pb-1 mb-2.5">
            Work Experience
          </h2>
          <div className="space-y-3">
            {experience.map((exp, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-slate-900 text-xs">
                    {exp.role}{" "}
                    <span className="font-normal text-slate-600">
                      • {exp.company}
                    </span>
                  </h3>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                {exp.location && (
                  <p className="text-[10px] text-slate-500">{exp.location}</p>
                )}
                <p className="mt-1 text-slate-700 whitespace-pre-line text-[11px] leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {projects.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-800 border-b border-slate-100 pb-1 mb-2.5">
            Key Projects
          </h2>
          <div className="space-y-2.5">
            {projects.map((proj, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-slate-900 text-xs">
                    {proj.title}
                    {proj.link && (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-1.5 text-[10px] font-normal text-blue-600 hover:underline"
                      >
                        ({proj.link.replace(/^https?:\/\/(www\.)?/, "")})
                      </a>
                    )}
                  </h3>
                  {proj.tech && (
                    <span className="text-[10px] text-blue-600 font-medium">
                      {proj.tech}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-slate-700 text-[11px] leading-relaxed">
                  {proj.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {skills.length > 0 && (
        <div className="mb-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-800 border-b border-slate-100 pb-1 mb-2">
            Technical Skills
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((skill, idx) => (
              <span
                key={idx}
                className="bg-slate-100 text-slate-800 px-2 py-0.5 rounded text-[10px] font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        {education.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-blue-800 border-b border-slate-100 pb-1 mb-2">
              Education
            </h2>
            {education.map((edu, idx) => (
              <div key={idx} className="mb-2">
                <p className="font-bold text-slate-900 text-xs">{edu.degree}</p>
                <p className="text-[10px] text-slate-600">
                  {edu.institution} • {edu.endDate}
                </p>
                {edu.grade && (
                  <p className="text-[10px] text-slate-500">Grade: {edu.grade}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {certifications.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-blue-800 border-b border-slate-100 pb-1 mb-2">
              Certifications
            </h2>
            {certifications.map((cert, idx) => (
              <div key={idx} className="mb-1.5">
                <p className="font-bold text-slate-900 text-xs">{cert.title}</p>
                <p className="text-[10px] text-slate-600">
                  {cert.issuer} {cert.date ? `(${cert.date})` : ""}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const ClassicTemplate = ({ data }) => {
  const { personalInfo = {}, summary = "", skills = [], experience = [], education = [], projects = [], certifications = [] } = data;

  return (
    <div className="resume-preview bg-white text-slate-900 p-8 shadow-sm rounded-xl font-serif text-xs leading-relaxed max-w-[800px] mx-auto border border-slate-200">
      <div className="text-center border-b border-slate-300 pb-4 mb-5">
        <h1 className="text-2xl font-bold tracking-normal uppercase">
          {personalInfo.fullName || "Your Full Name"}
        </h1>
        <p className="text-xs italic text-slate-600 mt-1 font-sans">
          {personalInfo.jobTitle || "Software Engineer"}
        </p>
        <p className="text-[10px] text-slate-600 mt-2 font-sans">
          {[personalInfo.email, personalInfo.phone, personalInfo.location, personalInfo.website, personalInfo.linkedin?.replace(/^https?:\/\/(www\.)?/, ""), personalInfo.github?.replace(/^https?:\/\/(www\.)?/, "")]
            .filter(Boolean)
            .join("  |  ")}
        </p>
      </div>

      {summary && (
        <div className="mb-4 font-sans">
          <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-1.5">
            Summary
          </h2>
          <p className="text-[11px] text-slate-800">{summary}</p>
        </div>
      )}

      {experience.length > 0 && (
        <div className="mb-4 font-sans">
          <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-2">
            Experience
          </h2>
          <div className="space-y-3">
            {experience.map((exp, idx) => (
              <div key={idx}>
                <div className="flex justify-between font-bold text-xs">
                  <span>{exp.company}</span>
                  <span className="text-[10px] font-normal text-slate-500">
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                <p className="text-[11px] italic text-slate-700">{exp.role}</p>
                <p className="text-[11px] text-slate-700 whitespace-pre-line mt-1">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {skills.length > 0 && (
        <div className="mb-4 font-sans">
          <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-1.5">
            Skills & Competencies
          </h2>
          <p className="text-[11px] text-slate-800">{skills.join(", ")}</p>
        </div>
      )}

      {projects.length > 0 && (
        <div className="mb-4 font-sans">
          <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-2">
            Projects
          </h2>
          <div className="space-y-2">
            {projects.map((proj, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-baseline text-[11px]">
                  <span className="font-bold text-slate-900">{proj.title}</span>
                  {proj.tech && <span className="text-[10px] italic text-slate-600">{proj.tech}</span>}
                </div>
                <p className="text-[11px] text-slate-700 mt-0.5">{proj.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {education.length > 0 && (
        <div className="mb-4 font-sans">
          <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-1.5">
            Education
          </h2>
          {education.map((edu, idx) => (
            <div key={idx} className="flex justify-between text-[11px] mb-1">
              <div>
                <span className="font-bold">{edu.institution}</span> — {edu.degree}
                {edu.grade ? ` (${edu.grade})` : ""}
              </div>
              <span className="text-slate-500">{edu.endDate}</span>
            </div>
          ))}
        </div>
      )}

      {certifications.length > 0 && (
        <div className="font-sans">
          <h2 className="text-[11px] font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-1.5">
            Certifications
          </h2>
          {certifications.map((cert, idx) => (
            <div key={idx} className="flex justify-between text-[11px] mb-1">
              <span>
                <span className="font-bold">{cert.title}</span> — {cert.issuer}
              </span>
              {cert.date && <span className="text-slate-500">{cert.date}</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const MinimalTemplate = ({ data }) => {
  const { personalInfo = {}, summary = "", skills = [], experience = [], education = [], projects = [], certifications = [] } = data;

  return (
    <div className="resume-preview bg-white text-slate-900 p-8 shadow-sm rounded-xl font-mono text-xs leading-relaxed max-w-[800px] mx-auto border border-slate-200">
      <div className="mb-6">
        <h1 className="text-xl font-black uppercase text-slate-900">
          # {personalInfo.fullName || "Your Name"}
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          // {personalInfo.jobTitle} • {personalInfo.email} • {personalInfo.location}
        </p>
      </div>

      {summary && (
        <div className="mb-5">
          <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">
            [ ABOUT ]
          </p>
          <p className="text-slate-700 font-sans text-xs">{summary}</p>
        </div>
      )}

      {experience.length > 0 && (
        <div className="mb-5">
          <p className="text-[10px] text-slate-400 font-bold uppercase mb-2">
            [ EXPERIENCE ]
          </p>
          <div className="space-y-3 font-sans text-xs">
            {experience.map((exp, idx) => (
              <div key={idx} className="border-l-2 border-slate-300 pl-3">
                <p className="font-bold text-slate-900">
                  {exp.role} @ {exp.company}
                </p>
                <p className="text-[10px] text-slate-400 font-mono">
                  {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                </p>
                <p className="text-slate-700 text-xs mt-1 whitespace-pre-line">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {skills.length > 0 && (
        <div className="mb-5">
          <p className="text-[10px] text-slate-400 font-bold uppercase mb-1.5">
            [ TECH_STACK ]
          </p>
          <p className="text-xs font-mono text-blue-600">{skills.join(" • ")}</p>
        </div>
      )}

      {projects.length > 0 && (
        <div className="mb-5">
          <p className="text-[10px] text-slate-400 font-bold uppercase mb-2">
            [ PROJECTS ]
          </p>
          <div className="space-y-2.5 font-sans text-xs">
            {projects.map((proj, idx) => (
              <div key={idx} className="border-l-2 border-slate-300 pl-3">
                <p className="font-bold text-slate-900">
                  {proj.title}{" "}
                  {proj.tech && <span className="text-[10px] font-mono text-blue-600 font-normal">({proj.tech})</span>}
                </p>
                <p className="text-slate-700 text-xs mt-0.5">{proj.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {education.length > 0 && (
        <div className="mb-5">
          <p className="text-[10px] text-slate-400 font-bold uppercase mb-1.5">
            [ EDUCATION ]
          </p>
          {education.map((edu, idx) => (
            <p key={idx} className="font-sans text-xs text-slate-700 mb-1">
              <strong className="font-bold">{edu.degree}</strong>, {edu.institution} ({edu.endDate})
              {edu.grade ? ` • ${edu.grade}` : ""}
            </p>
          ))}
        </div>
      )}

      {certifications.length > 0 && (
        <div>
          <p className="text-[10px] text-slate-400 font-bold uppercase mb-1.5">
            [ CERTIFICATIONS ]
          </p>
          {certifications.map((cert, idx) => (
            <p key={idx} className="font-sans text-xs text-slate-700 mb-1">
              <strong className="font-bold">{cert.title}</strong> — {cert.issuer}{cert.date ? ` (${cert.date})` : ""}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};
