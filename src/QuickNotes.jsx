import { useState } from "react";
function QuickNotes() {
  const [notes, setNotes] = useState("");
  const handleInputChange = () => {};
  return (
    <div className="quick-notes">
      <textarea
        className="text-area"
        onChange={handleInputChange}
        placeholder="Type Notes"
      ></textarea>
    </div>
  );
}
export default QuickNotes;
