import React, { useMemo, useState } from "react"; 

type Question = {
  id: string; 
  title: string; 
  options: string[]; 
  answerIndex: number; 
  explanation: string; 
};

const QUESTIONS: Question[] = [
  {
    id: "q1",
    title: "React에서 상태(State)를 관리할 때 주로 사용하는 Hook은?",
    options: ["useMemo", "useState", "useRef", "useContext"],
    answerIndex: 1,
    explanation: "useState는 컴포넌트 상태를 만들고 업데이트하는 Hook이에요."
  },
  {
    id: "q2",
    title: "TypeScript에서 문자열 타입을 표현하는 키워드는?",
    options: ["String", "string", "str", "text"],
    answerIndex: 1,
    explanation: "TypeScript 기본 타입 키워드는 소문자 string이에요."
  },
  {
    id: "q3",
    title: "배열을 렌더링할 때 map을 쓰고, 각 요소에 key를 주는 이유는?",
    options: ["스타일 적용", "성능 최적화 및 변경 추적", "라우팅 처리", "API 호출"],
    answerIndex: 1,
    explanation: "React가 변경을 효율적으로 추적하려면 안정적인 key가 필요해요."
  }
];

type AnswerMap = Record<string, number>;

export default function App() {
  const [step, setStep] = useState(0); 
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [showExplain, setShowExplain] = useState(false); 
  
  const current = QUESTIONS[step];
  const done = useMemo(() => Object.keys(answers).length === QUESTIONS.length, [answers]);

  const score = useMemo(() => {
    let s = 0; 
    for (const q of QUESTIONS) {
      if (answers[q.id] === q.answerIndex) s += 1; 
    }
    return s; 
  }, [answers]);

  const pick = (idx: number) => {
    setAnswers((p) => ({ ...p, [current.id]: idx }));
    setShowExplain(true);
  };

  const next = () => {
    setShowExplain(false);
    setStep((v) => Math.min(v + 1, QUESTIONS.length - 1));
  };

  const prev = () => {
    setShowExplain(false);
    setStep((v) => Math.max(v - 1, 0));
  };

  const restart = () => {
    setStep(0);
    setAnswers({});
    setShowExplain(false);
  };

  const selected = answers[current.id]; 

  return (
    <div className="wrap">
      <header className="top">
        <h1>Mini Quiz</h1>
        <span className="pill">
          진행 {step + 1}/{QUESTIONS.length}
        </span>
      </header>

      <section className="card">
        <h2 className="qtitle">{current.title}</h2>

        <div className="opts">
          {current.options.map((op, idx) => {
            const isSelected = selected === idx;
            const isCorrect = idx === current.answerIndex;
            const show = showExplain;

            let cls = "opt";
            if (show && isSelected && isCorrect) cls += " correct";
            if (show && isSelected && !isCorrect) cls += " wrong";
            if (show && !isSelected && isCorrect) cls += " answer";

            return (
              <button
                key={op}
                className={cls}
                onClick={() => pick(idx)}
                disabled={showExplain}
              >
                {op}
              </button>
            );
          })}
        </div>

        {showExplain && (
          <div className="explain">
            <b>해설:</b> {current.explanation}
          </div>
        )}

        <div className="row">
          <button className="btn ghost" onClick={prev} disabled={step === 0}>
            이전
          </button>
          <button className="btn" onClick={next} disabled={step === QUESTIONS.length - 1}>
            다음
          </button>
          <button className="btn ghost" onClick={() => setShowExplain(false)}>
            해설 닫기
          </button>
        </div>
      </section>

      <section className="card">
        <h2>결과</h2>
        <p className="muted">
          현재 점수: <b>{score}</b> / {QUESTIONS.length}
        </p>
        <p className="muted">
          완료 여부: <b>{done ? "완료" : "진행 중"}</b>
        </p>
        <button className="btn" onClick={restart}>다시풀기</button>
      </section>
    </div>
  );
};