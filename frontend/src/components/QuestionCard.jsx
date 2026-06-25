import { useState } from "react";
import axios from "axios";

function QuestionCard({ question, index }) {
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
const getFeedback = async () => {
  setFeedback(`
Score: 8/10

Strengths:
• Good understanding of concepts
• Clear explanation

Improvements:
• Add more practical examples
• Mention real projects
`);
};

  return (
    <div className="card">
      <h3>{index + 1}. {question}</h3>

      <textarea
        placeholder="Write your answer here..."
        rows="4"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      ></textarea>

      <button onClick={getFeedback}>
        Get AI Feedback
      </button>
      <button
  onClick={() => alert("Answer Saved Successfully")}
>
  Save Answer
</button>

      {feedback && (
        <div>
          <h4>AI Feedback:</h4>
          <p>{feedback}</p>
        </div>
      )}
    </div>
  );
}

export default QuestionCard;