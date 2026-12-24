import { useState, useEffect, useRef } from "react";
import {
  FileText,
  User,
  AlignLeft,
  Wrench,
  Briefcase,
  GraduationCap,
  FolderGit2,
  Award,
  Eye,
  Plus,
  Trash2,
  Sparkles,
  Save,
  Printer,
  Check,
  ChevronRight,
  ChevronLeft
} from "lucide-react";
import {
  getStoredResumeData,
  setStoredResumeData
} from "../utils/storage";
import { generateAISummary } from "../utils/mockAI";
import { useToast } from "../contexts/ToastContext";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Textarea from "../components/common/Textarea";
import {
  ModernTemplate,
  ClassicTemplate,
  MinimalTemplate
} from "../components/resume/ResumeTemplates";

const steps = [
  { id: "personal", label: "Personal", icon: User },
  { id: "summary", label: "Summary", icon: AlignLeft },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "certifications", label: "Certs", icon: Award },
  { id: "preview", label: "Preview", icon: Eye }
];

export const ResumeBuilder = () => {
  const [resumeData, setResumeData] = useState(() => getStoredResumeData());
  const [activeStep, setActiveStep] = useState(0);
  const [template, setTemplate] = useState("modern");
  const [newSkill, setNewSkill] = useState("");
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  const { toastSuccess } = useToast();
  const isFirstRender = useRef(true);

  // Auto-save draft changes to localStorage
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const timer = setTimeout(() => {
      setStoredResumeData(resumeData);
    }, 400);
    return () => clearTimeout(timer);
  }, [resumeData]);

  const handleSave = () => {
    setStoredResumeData(resumeData);
    toastSuccess("Resume saved to local storage!");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleAISummary = async () => {
    setIsAiGenerating(true);
    await new Promise((res) => setTimeout(res, 500));
    const aiText = generateAISummary(
      resumeData.personalInfo.jobTitle || "Flutter Developer",
      resumeData.skills || []
    );
    setResumeData((prev) => ({ ...prev, summary: aiText }));
    setIsAiGenerating(false);
    toastSuccess("AI generated targeted professional summary!");
  };

  const handleAddSkill = (e) => {
    e?.preventDefault();
    const clean = newSkill.trim();
    if (clean && !resumeData.skills.includes(clean)) {
      setResumeData((prev) => ({
        ...prev,
        skills: [...prev.skills, clean]
      }));
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setResumeData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skillToRemove)
    }));
  };

  const handleAddExperience = () => {
    const newExp = {
      id: `exp_${Date.now()}`,
      role: "Software Developer",
      company: "Company Name",
      location: "City, Country",
      startDate: "2023",
      endDate: "Present",
      current: true,
      description: "• Engineered robust frontend components and integrated RESTful APIs.\n• Improved user response latency by 20%."
    };
    setResumeData((prev) => ({
      ...prev,
      experience: [newExp, ...prev.experience]
    }));
  };

  const handleUpdateExperience = (idx, field, value) => {
    const updated = [...resumeData.experience];
    updated[idx] = { ...updated[idx], [field]: value };
    setResumeData((prev) => ({ ...prev, experience: updated }));
  };

  const handleDeleteExperience = (idx) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== idx)
    }));
  };

  const handleAddEducation = () => {
    const newEdu = {
      id: `edu_${Date.now()}`,
      degree: "B.Tech in Computer Science",
      institution: "University / Institute Name",
      location: "City, Country",
      startDate: "2020",
      endDate: "2024",
      grade: "First Class"
    };
    setResumeData((prev) => ({
      ...prev,
      education: [...prev.education, newEdu]
    }));
  };

  const handleUpdateEducation = (idx, field, value) => {
    const updated = [...resumeData.education];
    updated[idx] = { ...updated[idx], [field]: value };
    setResumeData((prev) => ({ ...prev, education: updated }));
  };

  const handleDeleteEducation = (idx) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== idx)
    }));
  };

  const handleAddProject = () => {
    const newProj = {
      id: `proj_${Date.now()}`,
      title: "New Project Title",
      tech: "Tech Stack (e.g. React, Node.js)",
      link: "",
      description: "Developed an application solving real user pain points."
    };
    setResumeData((prev) => ({
      ...prev,
      projects: [...prev.projects, newProj]
    }));
  };

  const handleUpdateProject = (idx, field, value) => {
    const updated = [...resumeData.projects];
    updated[idx] = { ...updated[idx], [field]: value };
    setResumeData((prev) => ({ ...prev, projects: updated }));
  };

  const handleDeleteProject = (idx) => {
    setResumeData((prev) => ({
      ...prev,
      projects: prev.projects?.filter((_, i) => i !== idx) || []
    }));
  };

  const handleAddCertification = () => {
    const newCert = {
      id: `cert_${Date.now()}`,
      title: "Certification Name",
      issuer: "Issuing Organization",
      date: new Date().getFullYear().toString(),
      link: ""
    };
    setResumeData((prev) => ({
      ...prev,
      certifications: [...(prev.certifications || []), newCert]
    }));
  };

  const handleUpdateCertification = (idx, field, value) => {
    const updated = [...(resumeData.certifications || [])];
    updated[idx] = { ...updated[idx], [field]: value };
    setResumeData((prev) => ({ ...prev, certifications: updated }));
  };

  const handleDeleteCertification = (idx) => {
    setResumeData((prev) => ({
      ...prev,
      certifications: (prev.certifications || []).filter((_, i) => i !== idx)
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center border-b border-gray-200 pb-5 no-print">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-600">
            <FileText className="h-4 w-4" />
            <span>ATS Resume Designer</span>
          </div>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-[#1E3A8A] sm:text-2xl">
            Resume Builder & PDF Export
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-gray-500">
            Create an ATS-optimized professional resume with real-time live preview.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleSave}
            icon={Save}
          >
            Save Draft
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handlePrint}
            icon={Printer}
          >
            Download / Print PDF
          </Button>
        </div>
      </div>

      <div className="flex overflow-x-auto rounded-xl border border-gray-200 bg-white p-1 shadow-2xs no-print">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isActive = activeStep === idx;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition cursor-pointer ${
                isActive
                  ? "bg-blue-600 text-white shadow-2xs font-semibold"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{step.label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-5 no-print">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs">
            {activeStep === 0 && (
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 border-b border-gray-100 pb-2">
                  Personal & Contact Details
                </h3>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <Input
                    label="Full Name"
                    value={resumeData.personalInfo.fullName}
                    onChange={(e) =>
                      setResumeData({
                        ...resumeData,
                        personalInfo: { ...resumeData.personalInfo, fullName: e.target.value }
                      })
                    }
                  />

                  <Input
                    label="Professional Job Title"
                    value={resumeData.personalInfo.jobTitle}
                    onChange={(e) =>
                      setResumeData({
                        ...resumeData,
                        personalInfo: { ...resumeData.personalInfo, jobTitle: e.target.value }
                      })
                    }
                  />

                  <Input
                    label="Email Address"
                    type="email"
                    value={resumeData.personalInfo.email}
                    onChange={(e) =>
                      setResumeData({
                        ...resumeData,
                        personalInfo: { ...resumeData.personalInfo, email: e.target.value }
                      })
                    }
                  />

                  <Input
                    label="Phone Number"
                    value={resumeData.personalInfo.phone}
                    onChange={(e) =>
                      setResumeData({
                        ...resumeData,
                        personalInfo: { ...resumeData.personalInfo, phone: e.target.value }
                      })
                    }
                  />

                  <Input
                    label="Location (City, Country)"
                    value={resumeData.personalInfo.location}
                    onChange={(e) =>
                      setResumeData({
                        ...resumeData,
                        personalInfo: { ...resumeData.personalInfo, location: e.target.value }
                      })
                    }
                  />

                  <Input
                    label="Website / Portfolio URL"
                    value={resumeData.personalInfo.website}
                    onChange={(e) =>
                      setResumeData({
                        ...resumeData,
                        personalInfo: { ...resumeData.personalInfo, website: e.target.value }
                      })
                    }
                  />

                  <Input
                    label="LinkedIn URL"
                    value={resumeData.personalInfo.linkedin || ""}
                    onChange={(e) =>
                      setResumeData({
                        ...resumeData,
                        personalInfo: { ...resumeData.personalInfo, linkedin: e.target.value }
                      })
                    }
                  />

                  <Input
                    label="GitHub URL"
                    value={resumeData.personalInfo.github || ""}
                    onChange={(e) =>
                      setResumeData({
                        ...resumeData,
                        personalInfo: { ...resumeData.personalInfo, github: e.target.value }
                      })
                    }
                  />
                </div>
              </div>
            )}

            {activeStep === 1 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700">
                    Professional Summary
                  </h3>
                  <Button
                    variant="lightBlue"
                    size="sm"
                    loading={isAiGenerating}
                    onClick={handleAISummary}
                    icon={Sparkles}
                    className="text-xs"
                  >
                    AI Suggest Summary
                  </Button>
                </div>

                <Textarea
                  rows={8}
                  value={resumeData.summary}
                  onChange={(e) =>
                    setResumeData({ ...resumeData, summary: e.target.value })
                  }
                  placeholder="Summarize your key qualifications, technical domain, and achievements..."
                  showCount
                  maxLength={500}
                />
              </div>
            )}

            {activeStep === 2 && (
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 border-b border-gray-100 pb-2">
                  Technical & Professional Skills
                </h3>

                <form onSubmit={handleAddSkill} className="flex gap-2">
                  <Input
                    placeholder="e.g. Flutter, GraphQL, Docker, TypeScript"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                  />
                  <Button type="submit" variant="primary" size="md" icon={Plus}>
                    Add
                  </Button>
                </form>

                <div className="flex flex-wrap gap-2 pt-2">
                  {resumeData.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        className="text-blue-500 hover:text-red-600 transition"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeStep === 3 && (
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700">
                    Work Experience
                  </h3>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleAddExperience}
                    icon={Plus}
                  >
                    Add Position
                  </Button>
                </div>

                <div className="space-y-4">
                  {resumeData.experience.map((exp, idx) => (
                    <div
                      key={exp.id || idx}
                      className="rounded-lg border border-gray-200 p-4 space-y-3 bg-gray-50/50"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-blue-700">
                          Role #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteExperience(idx)}
                          className="text-gray-400 hover:text-red-600 text-xs"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <Input
                          label="Job Title / Role"
                          value={exp.role}
                          onChange={(e) =>
                            handleUpdateExperience(idx, "role", e.target.value)
                          }
                        />
                        <Input
                          label="Company Name"
                          value={exp.company}
                          onChange={(e) =>
                            handleUpdateExperience(idx, "company", e.target.value)
                          }
                        />
                        <Input
                          label="Start Date"
                          value={exp.startDate}
                          onChange={(e) =>
                            handleUpdateExperience(idx, "startDate", e.target.value)
                          }
                        />
                        <Input
                          label="End Date (or Present)"
                          value={exp.current ? "Present" : exp.endDate}
                          disabled={exp.current}
                          onChange={(e) =>
                            handleUpdateExperience(idx, "endDate", e.target.value)
                          }
                        />
                        <Input
                          label="Location"
                          value={exp.location || ""}
                          onChange={(e) =>
                            handleUpdateExperience(idx, "location", e.target.value)
                          }
                        />
                        <label className="flex items-center gap-2 text-xs text-gray-600 pt-5 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={!!exp.current}
                            onChange={(e) =>
                              handleUpdateExperience(idx, "current", e.target.checked)
                            }
                            className="h-4 w-4 rounded accent-blue-600"
                          />
                          Currently working here
                        </label>
                      </div>

                      <Textarea
                        label="Responsibilities & Impact"
                        rows={4}
                        value={exp.description}
                        onChange={(e) =>
                          handleUpdateExperience(idx, "description", e.target.value)
                        }
                        helperText="Use bullet points starting with strong action verbs."
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeStep === 4 && (
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700">
                    Education & Degrees
                  </h3>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleAddEducation}
                    icon={Plus}
                  >
                    Add Degree
                  </Button>
                </div>

                <div className="space-y-3.5">
                  {resumeData.education.map((edu, idx) => (
                    <div
                      key={edu.id || idx}
                      className="rounded-lg border border-gray-200 p-4 space-y-3 bg-gray-50/50"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-semibold text-blue-700">
                          Degree #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteEducation(idx)}
                          className="text-gray-400 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <Input
                          label="Degree / Major"
                          value={edu.degree}
                          onChange={(e) =>
                            handleUpdateEducation(idx, "degree", e.target.value)
                          }
                        />
                        <Input
                          label="University / Institution"
                          value={edu.institution}
                          onChange={(e) =>
                            handleUpdateEducation(idx, "institution", e.target.value)
                          }
                        />
                        <Input
                          label="Start Year"
                          value={edu.startDate || ""}
                          onChange={(e) =>
                            handleUpdateEducation(idx, "startDate", e.target.value)
                          }
                        />
                        <Input
                          label="End Year"
                          value={edu.endDate}
                          onChange={(e) =>
                            handleUpdateEducation(idx, "endDate", e.target.value)
                          }
                        />
                        <Input
                          label="Location"
                          value={edu.location || ""}
                          onChange={(e) =>
                            handleUpdateEducation(idx, "location", e.target.value)
                          }
                        />
                        <Input
                          label="Grade / CGPA"
                          value={edu.grade}
                          onChange={(e) =>
                            handleUpdateEducation(idx, "grade", e.target.value)
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeStep === 5 && (
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700">
                    Projects & Key Highlights
                  </h3>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleAddProject}
                    icon={Plus}
                  >
                    Add Project
                  </Button>
                </div>

                <div className="space-y-3.5">
                  {resumeData.projects.map((proj, idx) => (
                    <div
                      key={proj.id || idx}
                      className="rounded-lg border border-gray-200 p-4 space-y-3 bg-gray-50/50"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-semibold text-blue-700">
                          Project #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(idx)}
                          className="text-gray-400 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <Input
                          label="Project Title"
                          value={proj.title}
                          onChange={(e) =>
                            handleUpdateProject(idx, "title", e.target.value)
                          }
                        />
                        <Input
                          label="Tech Stack"
                          value={proj.tech}
                          onChange={(e) =>
                            handleUpdateProject(idx, "tech", e.target.value)
                          }
                        />
                      </div>

                      <Input
                        label="Project Link (GitHub / Live Demo)"
                        placeholder="https://github.com/..."
                        value={proj.link || ""}
                        onChange={(e) =>
                          handleUpdateProject(idx, "link", e.target.value)
                        }
                      />

                      <Textarea
                        label="Description & Outcomes"
                        rows={3}
                        value={proj.description}
                        onChange={(e) =>
                          handleUpdateProject(idx, "description", e.target.value)
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeStep === 6 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700">
                    Certifications & Accreditations
                  </h3>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleAddCertification}
                    icon={Plus}
                  >
                    Add Certification
                  </Button>
                </div>

                {(!resumeData.certifications || resumeData.certifications.length === 0) ? (
                  <p className="text-xs text-gray-500 py-4 text-center">
                    No certifications added yet. Click "Add Certification" to include credentials.
                  </p>
                ) : (
                  <div className="space-y-3.5">
                    {resumeData.certifications.map((cert, idx) => (
                      <div key={cert.id || idx} className="rounded-lg border border-gray-200 bg-gray-50/50 p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-blue-700">
                            Certification #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDeleteCertification(idx)}
                            className="text-gray-400 hover:text-red-600"
                            title="Delete certification"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <Input
                            label="Certificate Title"
                            value={cert.title}
                            onChange={(e) => handleUpdateCertification(idx, "title", e.target.value)}
                          />
                          <Input
                            label="Issuer / Platform"
                            value={cert.issuer}
                            onChange={(e) => handleUpdateCertification(idx, "issuer", e.target.value)}
                          />
                          <Input
                            label="Year / Date"
                            value={cert.date || ""}
                            onChange={(e) => handleUpdateCertification(idx, "date", e.target.value)}
                          />
                          <Input
                            label="Credential URL (Optional)"
                            placeholder="https://..."
                            value={cert.link || ""}
                            onChange={(e) => handleUpdateCertification(idx, "link", e.target.value)}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeStep === 7 && (
              <div className="space-y-3 text-center py-6">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-600 border border-blue-200">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Resume Ready for Export
                </h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Select a template on the right side and click "Download / Print PDF" to generate your formatted resume.
                </p>
              </div>
            )}

            <div className="mt-6 flex justify-between pt-4 border-t border-gray-100">
              <Button
                variant="outline"
                size="sm"
                disabled={activeStep === 0}
                onClick={() => setActiveStep(activeStep - 1)}
                icon={ChevronLeft}
              >
                Previous Step
              </Button>

              <Button
                variant="primary"
                size="sm"
                disabled={activeStep === steps.length - 1}
                onClick={() => setActiveStep(activeStep + 1)}
                icon={ChevronRight}
                iconPosition="right"
              >
                Next Step
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4 print-reset">
          <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-3 shadow-2xs no-print">
            <span className="text-xs font-semibold text-gray-700">
              Template:
            </span>

            <div className="flex gap-1.5">
              {["modern", "classic", "minimal"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTemplate(t)}
                  className={`rounded-lg px-3 py-1 text-xs capitalize transition cursor-pointer ${
                    template === t
                      ? "bg-blue-600 text-white font-semibold shadow-2xs"
                      : "bg-gray-100 text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 overflow-x-auto shadow-2xs max-h-[800px] overflow-y-auto print-reset">
            {template === "modern" && <ModernTemplate data={resumeData} />}
            {template === "classic" && <ClassicTemplate data={resumeData} />}
            {template === "minimal" && <MinimalTemplate data={resumeData} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
