import IssueForm from "../components/IssueForm";

export default function Citizen() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Citizen Portal</h2>
      <p>Report any issues you observe at your polling booth.</p>
      <IssueForm />
    </div>
  );
}
