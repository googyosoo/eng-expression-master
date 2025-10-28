import React, { useState } from 'react';
import { Unit } from '../../types';
import { getSentenceFeedback } from '../../services/geminiService';
import { SparklesIcon, LoadingIcon } from '../icons';

interface StepSpeakingProps {
  unit: Unit;
}

const StepSpeaking: React.FC<StepSpeakingProps> = ({ unit }) => {
  const [userSentence, setUserSentence] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGetFeedback = async () => {
    if (!userSentence.trim()) {
        setError("문장을 입력해주세요.");
        return;
    }
    setError('');
    setIsLoading(true);
    setFeedback('');
    try {
      const result = await getSentenceFeedback(unit.expression, userSentence);
      setFeedback(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
      setError(`피드백을 받아오는 중 오류가 발생했습니다: ${errorMessage}`);
      setFeedback('');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">문장 만들기 (Practice)</h3>
        <p className="text-slate-600">
            이제 <span className="font-bold text-sky-600">"{unit.expression}"</span> 표현을 사용해서 직접 문장을 만들어보세요. AI가 자연스러운지 피드백을 해줄 거예요.
        </p>
      </div>
      
      <div className="space-y-4">
        <textarea
          value={userSentence}
          onChange={(e) => setUserSentence(e.target.value)}
          placeholder="여기에 문장을 입력하세요..."
          className="w-full h-28 p-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
          disabled={isLoading}
        />
        <button
          onClick={handleGetFeedback}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 bg-sky-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-sky-600 transition-colors disabled:bg-sky-300 disabled:cursor-wait"
        >
          {isLoading ? (
            <>
              <LoadingIcon />
              피드백 받는 중...
            </>
          ) : (
            <>
              <SparklesIcon />
              AI 피드백 받기
            </>
          )}
        </button>
      </div>

      {error && (
          <p className="text-red-600 text-center">{error}</p>
      )}

      {feedback && (
        <div className="p-4 bg-slate-50 border-l-4 border-sky-400 rounded-r-lg animate-fade-in">
          <h4 className="font-semibold text-slate-800">AI Teacher's Feedback</h4>
          <p className="text-slate-700 mt-2 whitespace-pre-wrap">{feedback}</p>
        </div>
      )}
    </div>
  );
};

export default StepSpeaking;
