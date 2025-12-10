import { Question } from '../types';

export const generateAndDownloadReport = (questions: Question[], answers: Record<number, string>, score: number, difficulty: string) => {
  const date = new Date().toLocaleDateString();
  const percentage = Math.round((score / questions.length) * 100);
  
  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Puffy Assessment Report</title>
      <style>
        body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 40px; background-color: #f8fafc; }
        .header { text-align: center; border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 40px; background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
        .score-card { background: white; border: 1px solid #e2e8f0; padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 40px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
        .score-card h2 { margin: 0; color: #475569; font-size: 18px; text-transform: uppercase; letter-spacing: 1px; }
        .score-big { font-size: 56px; font-weight: 800; margin: 10px 0; color: ${percentage >= 80 ? '#16a34a' : '#dc2626'}; }
        .status-text { font-weight: bold; color: #64748b; }
        
        .question-block { background: white; margin-bottom: 30px; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
        .question-header { background: #f8fafc; padding: 20px; border-bottom: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; }
        .question-title { font-weight: 700; color: #1e293b; font-size: 18px; }
        
        .status { font-size: 12px; text-transform: uppercase; font-weight: bold; padding: 6px 12px; border-radius: 20px; color: white; }
        .correct { background-color: #22c55e; }
        .incorrect { background-color: #ef4444; }
        .unanswered { background-color: #94a3b8; }
        
        .content { padding: 30px; }
        .scenario { white-space: pre-wrap; margin-bottom: 24px; color: #334155; font-size: 16px; }
        
        .option { padding: 12px 16px; margin-bottom: 8px; border-radius: 8px; border: 1px solid #e2e8f0; display: flex; align-items: center; }
        .option-id { font-weight: bold; margin-right: 12px; width: 24px; }
        
        .option.selected { border-color: #3b82f6; background-color: #eff6ff; color: #1e40af; }
        .option.correct-answer { border-color: #22c55e; background-color: #f0fdf4; color: #166534; font-weight: 600; }
        .option.wrong-selection { border-color: #ef4444; background-color: #fef2f2; color: #991b1b; }
        
        .explanation { background-color: #1e293b; color: #f1f5f9; padding: 20px; margin-top: 24px; border-radius: 8px; font-size: 14px; font-family: monospace; line-height: 1.8; }
        .explanation h4 { margin: 0 0 10px 0; color: #94a3b8; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; }
        
        @media print {
          body { padding: 0; background: white; }
          .question-block { break-inside: avoid; border: 1px solid #ccc; box-shadow: none; }
          .explanation { background: #f1f5f9; color: black; border: 1px solid #ddd; }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1 style="margin:0; margin-bottom: 10px;">Puffy Simulation Report</h1>
        <p style="margin:0; color: #64748b;">Candidate Assessment: Head of Infrastructure</p>
        <p style="margin:0; color: #94a3b8; font-size: 14px; margin-top: 10px;">Date: ${date} &bull; Difficulty: ${difficulty}</p>
      </div>

      <div class="score-card">
        <h2>Assessment Score</h2>
        <div class="score-big">${score} / ${questions.length}</div>
        <p class="status-text">${percentage}% - ${percentage >= 80 ? 'HIRED' : 'REJECTED'}</p>
      </div>

      ${questions.map((q, idx) => {
        const userAnswer = answers[q.id];
        const isCorrect = userAnswer === q.correctOptionId;
        const statusClass = userAnswer ? (isCorrect ? 'correct' : 'incorrect') : 'unanswered';
        const statusText = userAnswer ? (isCorrect ? 'Correct' : 'Incorrect') : 'Not Answered';

        return `
          <div class="question-block">
            <div class="question-header">
              <span class="question-title">Q${idx + 1}: ${q.title}</span>
              <span class="status ${statusClass}">${statusText}</span>
            </div>
            <div class="content">
              <div class="scenario">${q.scenario}</div>
              <div class="options">
                ${q.options.map(opt => {
                  let className = 'option';
                  let suffix = '';
                  
                  if (opt.id === q.correctOptionId) {
                    className += ' correct-answer';
                    suffix = ' (Correct Answer)';
                  } else if (opt.id === userAnswer) {
                    className += ' wrong-selection';
                    suffix = ' (Your Answer)';
                  } else {
                     // For non-selected, non-correct options, keep them plain
                     if(userAnswer === opt.id) className += ' selected'; // Fallback if correct is selected
                  }

                  return `<div class="${className}"><span class="option-id">${opt.id}</span> ${opt.text} ${suffix}</div>`;
                }).join('')}
              </div>
              <div class="explanation">
                <h4>Analysis & Solution</h4>
                ${q.explanation}
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </body>
    </html>
  `;

  const blob = new Blob([htmlContent], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `puffy-assessment-${difficulty.toLowerCase()}-${Date.now()}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};