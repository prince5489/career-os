import { useState } from "react";
import Modal from "../common/Modal";
import Input from "../common/Input";
import Textarea from "../common/Textarea";
import Button from "../common/Button";
import { useToast } from "../../contexts/ToastContext";

const statusOptions = ["Wishlist", "Applied", "Interview", "Offer", "Rejected"];

const JobFormInner = ({ initialData, onSave, onClose }) => {
  const { toastError } = useToast();
  const [formData, setFormData] = useState(() => initialData || {
    company: "",
    role: "",
    location: "",
    salary: "",
    status: "Applied",
    appliedDate: new Date().toISOString().split("T")[0],
    url: "",
    notes: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.company.trim() || !formData.role.trim()) {
      toastError("Company name and job role are required.");
      return;
    }
    onSave({ ...formData, company: formData.company.trim(), role: formData.role.trim() });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5 pt-1">
      <div className="grid gap-3.5 sm:grid-cols-2">
        <Input
          label="Company Name"
          placeholder="e.g. Google, Uber, Razorpay"
          value={formData.company}
          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
          required
        />

        <Input
          label="Job Role"
          placeholder="e.g. Senior Flutter Developer"
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          required
        />

        <Input
          label="Location"
          placeholder="e.g. Bangalore, India (Remote)"
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
        />

        <Input
          label="Salary Range / CTC"
          placeholder="e.g. ₹18 - ₹24 LPA or $120K"
          value={formData.salary}
          onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
        />

        <div>
          <label className="mb-1.5 block text-xs font-medium text-gray-700">
            Pipeline Status
          </label>
          <select
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          >
            {statusOptions.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <Input
          label="Application Date"
          type="date"
          value={formData.appliedDate}
          onChange={(e) => setFormData({ ...formData, appliedDate: e.target.value })}
        />
      </div>

      <Input
        label="Job Posting URL"
        placeholder="https://company.com/careers/..."
        value={formData.url}
        onChange={(e) => setFormData({ ...formData, url: e.target.value })}
      />

      <Textarea
        label="Notes & Interview Contacts"
        rows={3}
        placeholder="Recruiter names, interview round topics, salary negotiation notes..."
        value={formData.notes}
        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
      />

      <div className="flex justify-end gap-2.5 pt-3 border-t border-gray-100">
        <Button variant="secondary" size="sm" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" size="sm">
          {formData.id ? "Save Changes" : "Add Opportunity"}
        </Button>
      </div>
    </form>
  );
};

export const JobModal = ({ isOpen, onClose, jobToEdit, onSave }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={jobToEdit ? "Edit Job Opportunity" : "Track New Job Application"}
      subtitle="Keep track of your application status, interviews, and offers."
    >
      <JobFormInner
        key={jobToEdit?.id || (isOpen ? "open-new" : "closed")}
        initialData={jobToEdit}
        onSave={onSave}
        onClose={onClose}
      />
    </Modal>
  );
};

export default JobModal;
