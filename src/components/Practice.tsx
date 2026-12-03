// Practice questions: the question, four options, then the answer behind a
// "Show the answer" button (a <details>, so it works without JavaScript and
// search engines can read it), with why each wrong option is wrong.
import type { ReactNode } from "react";

export type Question = {
  q: ReactNode;
  options: ReactNode[];
  answer: number; // index into options
  why: ReactNode;
  learn?: ReactNode;
};

const letters = ["A", "B", "C", "D", "E"];

export default function Practice({ start, questions }: { start: number; questions: Question[] }) {
  return (
    <>
      {questions.map((x, i) => (
        <div key={i} className="pq">
          <h3>Question {start + i}</h3>
          <p>{x.q}</p>
          <ol className="pq-options">
            {x.options.map((o, j) => (
              <li key={j}><span className="pq-letter">{letters[j]}</span><span>{o}</span></li>
            ))}
          </ol>
          <details className="answer">
            <summary>Show the answer</summary>
            <p><strong>{letters[x.answer]}.</strong> {x.why}</p>
            {x.learn && <p className="note">{x.learn}</p>}
          </details>
        </div>
      ))}
    </>
  );
}
