import { useState } from "react";
import axios from "axios";
import QuestionCard from "./QuestionCard";

function InterviewForm() {
  const [role, setRole] = useState("");
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);

const handleSubmit = async (e) => {
  alert("Generate Button Clicked");
  
  e.preventDefault();
  setLoading(true);

  try {
    const response = await axios.post(
      "http://localhost:5000/generate",
      { role }
    );

    setQuestions(response.data);
    setLoading(false);
  } catch (error) {
    console.log(error);
  }
};
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Job Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <button type="submit">
          Generate Questions
        </button>
      </form>

      <br />
      {loading && <h3>Generating Questions...</h3>}

      {questions.map((question, index) => (
      <QuestionCard
  key={index}
  index={index}
  question={question}
/>
      ))}
    </div>
  );
}

export default InterviewForm;