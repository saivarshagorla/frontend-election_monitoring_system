import React, { useState } from "react";
import partiesData from "../data/parties";  // NEW

// give safe defaults so it never crashes
const IssueForm = ({ onAddIssue = () => {}, parties = partiesData }) => {
  const [form, setForm] = useState({
    booth: "",
    issueType: "Malpractice",
    description: "",
    partyId: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.booth || !form.description) return;
    onAddIssue(form);                   // will be a no-op on Citizen page
    setForm({ booth: "", issueType: "Malpractice", description: "", partyId: "" });
  };

  return (
    <form className="issue-form" onSubmit={handleSubmit}>
      <label>
        Booth No:
        <input
          name="booth"
          value={form.booth}
          onChange={handleChange}
          placeholder="e.g. 123"
        />
      </label>

      <label>
        Issue Type:
        <select name="issueType" value={form.issueType} onChange={handleChange}>
          <option>Malpractice</option>
          <option>Technical Problem</option>
          <option>Long Queue</option>
          <option>Violence / Threat</option>
          <option>Other</option>
        </select>
      </label>

      <label>
        Related Party:
        <select name="partyId" value={form.partyId} onChange={handleChange}>
          <option value="">-- None --</option>
          {parties.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </label>

      <label>
        Description:
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          placeholder="Describe the issue..."
        />
      </label>

      <button type="submit">Submit Issue</button>
    </form>
  );
};

export default IssueForm;
