import { useState, useRef } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Globe,
  Briefcase,
  Save,
  Plus,
  CheckCircle2,
  ExternalLink,
  Code,
  Camera
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../contexts/ToastContext";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Textarea from "../components/common/Textarea";
import ProgressBar from "../components/common/ProgressBar";

export const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { toastSuccess } = useToast();

  const [formData, setFormData] = useState({
    name: user?.name || "Prince Gupta",
    role: user?.role || "Flutter Developer",
    email: user?.email || "prince.gupta@example.com",
    phone: user?.phone || "+91 98765 43210",
    location: user?.location || "Bangalore, India",
    github: user?.github || "https://github.com/princegupta",
    linkedin: user?.linkedin || "https://linkedin.com/in/princegupta",
    portfolio: user?.portfolio || "https://princegupta.dev",
    bio:
      user?.bio ||
      "Passionate Flutter & Frontend Developer with 2+ years of experience crafting cross-platform applications, clean UI/UX, and state management using GetX & BLoC.",
    skills: user?.skills || ["Flutter", "Dart", "React.js", "GetX", "REST APIs", "Firebase", "Git"],
    experienceYears: user?.experienceYears || "2+ Years",
    avatar: user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200"
  });

  const [newSkill, setNewSkill] = useState("");
  const avatarInputRef = useRef(null);

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result;
      if (dataUrl) {
        setFormData((prev) => ({ ...prev, avatar: dataUrl }));
        updateProfile({ avatar: dataUrl });
        toastSuccess("Profile photo updated!");
      }
    };
    reader.readAsDataURL(file);
  };

  const calculateCompletion = () => {
    const fields = [
      formData.name,
      formData.role,
      formData.email,
      formData.phone,
      formData.location,
      formData.github,
      formData.linkedin,
      formData.portfolio,
      formData.bio,
      formData.skills.length > 0
    ];
    const filled = fields.filter(Boolean).length;
    return Math.round((filled / fields.length) * 100);
  };

  const completionPercent = calculateCompletion();

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(formData);
    toastSuccess("Profile updated successfully!");
  };

  const handleAddSkill = (e) => {
    e?.preventDefault();
    const clean = newSkill.trim();
    if (clean && !formData.skills.includes(clean)) {
      setFormData((prev) => ({ ...prev, skills: [...prev.skills, clean] }));
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skillToRemove)
    }));
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center border-b border-gray-200 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-600">
            <User className="h-4 w-4" />
            <span>Candidate Profile</span>
          </div>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-[#1E3A8A] sm:text-2xl">
            My Career Profile
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-gray-500">
            Manage your personal bio, contact channels, and core technical skills.
          </p>
        </div>

        <Button variant="primary" size="md" onClick={handleSave} icon={Save}>
          Save Profile
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-5">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs text-center space-y-3.5">
            <div className="relative mx-auto h-20 w-20">
              <img
                src={formData.avatar}
                alt={formData.name}
                className="h-20 w-20 rounded-full object-cover border-2 border-gray-200 shadow-xs"
              />
              <button
                type="button"
                onClick={() => avatarInputRef.current?.click()}
                className="absolute bottom-0 right-0 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white shadow-2xs hover:bg-blue-700 cursor-pointer"
                title="Change photo"
              >
                <Camera className="h-3.5 w-3.5" />
              </button>
              <input
                ref={avatarInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </div>
            <div className="flex items-center justify-center gap-1 text-[11px] text-blue-600 font-medium">
              <CheckCircle2 className="h-3 w-3" />
              <span>Verified Candidate</span>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900">
                {formData.name}
              </h3>
              <p className="text-xs text-blue-600 font-medium">
                {formData.role}
              </p>
              <p className="text-[11px] text-gray-400 mt-0.5">
                {formData.location}
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-3.5 border border-gray-200 text-left space-y-2">
              <ProgressBar
                label="Profile Completion"
                value={completionPercent}
                color="blue"
              />
              <p className="text-[11px] text-gray-500">
                {completionPercent === 100
                  ? "Profile is 100% complete!"
                  : "Fill in all social links and contact details to achieve 100%."}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-5">
          <form onSubmit={handleSave} className="space-y-5">
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 border-b border-gray-100 pb-2">
                General Information
              </h3>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <Input
                  label="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  icon={User}
                  required
                />

                <Input
                  label="Primary Job Title"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  icon={Briefcase}
                  required
                />

                <Input
                  label="Email Address"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  icon={Mail}
                  required
                />

                <Input
                  label="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  icon={Phone}
                />

                <Input
                  label="Location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  icon={MapPin}
                />

                <Input
                  label="Experience Level"
                  value={formData.experienceYears}
                  onChange={(e) =>
                    setFormData({ ...formData, experienceYears: e.target.value })
                  }
                />
              </div>

              <Textarea
                label="Professional Bio"
                rows={3}
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              />
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 border-b border-gray-100 pb-2">
                Online Profiles & Links
              </h3>

              <div className="grid gap-3.5 sm:grid-cols-3">
                <Input
                  label="GitHub Profile"
                  value={formData.github}
                  onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                  icon={Code}
                />

                <Input
                  label="LinkedIn Profile"
                  value={formData.linkedin}
                  onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                  icon={ExternalLink}
                />

                <Input
                  label="Personal Portfolio"
                  value={formData.portfolio}
                  onChange={(e) =>
                    setFormData({ ...formData, portfolio: e.target.value })
                  }
                  icon={Globe}
                />
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 border-b border-gray-100 pb-2">
                Primary Skills & Technologies
              </h3>

              <div className="flex gap-2">
                <Input
                  placeholder="Add skill (e.g. Flutter, GraphQL, Kotlin)..."
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddSkill(e);
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={handleAddSkill}
                  icon={Plus}
                >
                  Add
                </Button>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {formData.skills.map((skill, idx) => (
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

            <div className="flex justify-end">
              <Button type="submit" variant="primary" size="md" icon={Save}>
                Save Changes
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
