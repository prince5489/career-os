import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Bot,
  Mic,
  MicOff,
  Clock,
  ArrowRight,
  ArrowLeft,
  SkipForward,
  Sparkles
} from "lucide-react";
import { getQuestionsForInterview } from "../../data/interviewQuestions";
import { generateInterviewReport } from "../../utils/interviewEvaluator";
import { addInterviewHistoryItem, addNotificationItem } from "../../utils/storage";
import { useToast } from "../../contexts/ToastContext";
import Button from "../../components/common/Button";
import Modal from "../../components/common/Modal";
import ProgressBar from "../../components/common/ProgressBar";
import Badge from "../../components/common/Badge";

export const InterviewSession = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toastSuccess, toastError, toastInfo } = useToast();

  const config = location.state || {
    role: "Flutter Developer",
    experience: "1-3 Years",
    type: "Technical",
    difficulty: "Medium",
    count: 5
  };

  const [questions] = useState(() => getQuestionsForInterview(config));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [secondsRemaining, setSecondsRemaining] = useState(120);
  const [isRecording, setIsRecording] = useState(false);
  const [speechSupported] = useState(() =>
    typeof window !== "undefined" &&
    !!(window.SpeechRecognition || window.webkitSpeechRecognition)
  );
  const [showExitModal, setShowExitModal] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const recognitionRef = useRef(null);
  const timerRef = useRef(null);
  const timerWarnedRef = useRef(false);
  const toastErrorRef = useRef(toastError);
  const toastInfoRef = useRef(toastInfo);

  useEffect(() => {
    toastErrorRef.current = toastError;
    toastInfoRef.current = toastInfo;
  }, [toastError, toastInfo]);

  // Setup Web Speech API once
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onresult = (event) => {
        let finalChunk = "";
        let interimChunk = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const piece = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalChunk += piece;
          } else {
            interimChunk += piece;
          }
        }
        if (finalChunk.trim()) {
          setCurrentAnswer((prev) => {
            const trimmed = prev.trim();
            return trimmed ? `${trimmed} ${finalChunk.trim()}` : finalChunk.trim();
          });
        }
        setInterimTranscript(interimChunk.trim());
      };

      recognition.onerror = (event) => {
        console.warn("Speech recognition error:", event.error);
        setIsRecording(false);
        setInterimTranscript("");
        if (event.error === "not-allowed") {
          toastErrorRef.current("Microphone permission denied. Please enable microphone access in your browser.");
        }
      };

      recognition.onend = () => {
        setIsRecording(false);
        setInterimTranscript("");
      };

      recognitionRef.current = recognition;
    } catch (e) {
      console.warn("Speech API init error:", e);
    }

    return () => {
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore cleanup stop errors
      }
    };
  }, []);

  // Timer Countdown
  useEffect(() => {
    timerWarnedRef.current = false;
    timerRef.current = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          if (!timerWarnedRef.current) {
            timerWarnedRef.current = true;
            toastInfoRef.current("Time's up for this question — wrap up your answer and proceed when ready.");
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [currentIndex]);

  const toggleRecording = () => {
    if (!speechSupported) {
      toastInfo("Speech recognition is not supported in this browser. Please type your answer.");
      return;
    }

    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
      toastInfo("Voice recording stopped.");
    } else {
      try {
        recognitionRef.current?.start();
        setIsRecording(true);
        toastSuccess("Listening... Speak clearly into your microphone.");
      } catch (err) {
        console.warn(err);
      }
    }
  };

  const saveCurrentAnswer = (text = currentAnswer) => {
    const qId = questions[currentIndex]?.id;
    if (qId) {
      setAnswers((prev) => ({ ...prev, [qId]: text }));
    }
  };

  const stopRecordingSafely = () => {
    if (isRecording) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore stop errors
      }
      setIsRecording(false);
      setInterimTranscript("");
    }
  };

  const handleNext = () => {
    stopRecordingSafely();
    const qId = questions[currentIndex]?.id;
    const nextAnswers = { ...answers, [qId]: currentAnswer };
    setAnswers(nextAnswers);

    if (currentIndex < questions.length - 1) {
      const nextQId = questions[currentIndex + 1]?.id;
      setCurrentAnswer(nextAnswers[nextQId] || "");
      setSecondsRemaining(120);
      setCurrentIndex(currentIndex + 1);
    } else {
      finishInterview(nextAnswers);
    }
  };

  const handlePrevious = () => {
    stopRecordingSafely();
    const qId = questions[currentIndex]?.id;
    const nextAnswers = { ...answers, [qId]: currentAnswer };
    setAnswers(nextAnswers);

    if (currentIndex > 0) {
      const prevQId = questions[currentIndex - 1]?.id;
      setCurrentAnswer(nextAnswers[prevQId] || "");
      setSecondsRemaining(120);
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSkip = () => {
    stopRecordingSafely();
    const qId = questions[currentIndex]?.id;
    const nextAnswers = { ...answers, [qId]: "Skipped by candidate." };
    setAnswers(nextAnswers);

    if (currentIndex < questions.length - 1) {
      const nextQId = questions[currentIndex + 1]?.id;
      setCurrentAnswer(nextAnswers[nextQId] || "");
      setSecondsRemaining(120);
      setCurrentIndex(currentIndex + 1);
    } else {
      finishInterview(nextAnswers);
    }
  };

  const finishInterview = async (finalAnswers = answers) => {
    stopRecordingSafely();
    setIsEvaluating(true);

    const qId = questions[currentIndex]?.id;
    const answersToEvaluate = {
      ...finalAnswers,
      ...(qId ? { [qId]: currentAnswer || finalAnswers[qId] || "" } : {})
    };

    await new Promise((res) => setTimeout(res, 700));

    const report = generateInterviewReport({
      role: config.role,
      questions,
      answers: answersToEvaluate
    });

    const completedCount = Object.values(answersToEvaluate).filter(
      (val) => val && val.trim() && val !== "Skipped by candidate."
    ).length;

    addInterviewHistoryItem({
      id: `int_${Date.now()}`,
      date: new Date().toISOString(),
      role: config.role,
      experience: config.experience,
      type: config.type,
      difficulty: config.difficulty,
      overallScore: report.overallScore,
      technicalScore: report.technicalScore,
      communicationScore: report.communicationScore,
      problemSolvingScore: report.problemSolvingScore,
      confidenceScore: report.confidenceScore,
      totalQuestions: questions.length,
      completedQuestions: completedCount,
      report
    });

    addNotificationItem({
      title: "Interview Completed",
      message: `You scored ${report.overallScore}% in ${config.role} (${config.type}) simulation.`,
      type: report.overallScore >= 75 ? "success" : "info",
      link: "/interview"
    });

    setIsEvaluating(false);
    navigate("/interview/result", {
      state: {
        report,
        config
      }
    });
  };

  if (!questions.length) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-sm text-gray-500">Preparing question pool...</p>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  const wordCount = currentAnswer.trim() ? currentAnswer.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-5 max-w-5xl mx-auto">
      {/* Top Header Bar */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Badge variant="blue" size="md">
              {config.role}
            </Badge>
            <span className="text-xs font-medium text-gray-500">
              Question {currentIndex + 1} of {questions.length}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-mono font-medium ${
                secondsRemaining < 30
                  ? "bg-red-50 text-red-600 border border-red-200"
                  : "bg-gray-100 text-gray-700 border border-gray-200"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>
                {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
              </span>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowExitModal(true)}
              className="text-xs text-red-600 hover:bg-red-50 hover:text-red-700"
            >
              End Session
            </Button>
          </div>
        </div>

        <div className="mt-3">
          <ProgressBar
            value={currentIndex + 1}
            max={questions.length}
            showValue={false}
            size="sm"
            color="blue"
          />
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left AI Avatar & Question Display */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs text-center">
            <div className="relative mx-auto mb-3.5 flex h-20 w-20 items-center justify-center">
              <div
                className={`relative flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white shadow-xs ${
                  isRecording ? "animate-recording-pulse" : ""
                }`}
              >
                <Bot className="h-8 w-8 text-white" />
              </div>
            </div>

            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              AI Interviewer
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              {isRecording ? "Listening to your answer..." : "Awaiting candidate response"}
            </p>

            <div className="mt-4 border-t border-gray-100 pt-4 text-left">
              <div className="mb-2 flex items-center justify-between">
                <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700 border border-blue-200">
                  {currentQ?.category || "Technical Concept"}
                </span>
                <span className="text-xs font-mono text-gray-400">
                  {currentQ?.difficulty}
                </span>
              </div>

              <h2 className="text-sm sm:text-base font-semibold text-gray-900 leading-relaxed">
                "{currentQ?.question}"
              </h2>
            </div>
          </div>

          <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-blue-900">
              <Sparkles className="h-4 w-4 text-blue-600" />
              <span>Response Recommendation</span>
            </div>
            <p className="mt-1 text-xs text-blue-800/80 leading-relaxed">
              Define the core principle, explain production trade-offs, and mention performance or real-world use cases.
            </p>
          </div>
        </div>

        {/* Right Response Editor */}
        <div className="lg:col-span-7 space-y-3.5">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs">
            <div className="mb-2.5 flex items-center justify-between">
              <label
                htmlFor="answer-input"
                className="text-xs font-bold uppercase tracking-wider text-gray-700"
              >
                Your Response
              </label>

              <div className="flex items-center gap-2 text-xs text-gray-400">
                <span>{wordCount} words</span>
                <span>•</span>
                <span>{currentAnswer.length} chars</span>
              </div>
            </div>

            <textarea
              id="answer-input"
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              placeholder="Type your explanation here, or use 'Record Voice Answer' below to speak your response aloud..."
              rows={10}
              className="w-full resize-none rounded-lg border border-gray-300 bg-white p-3.5 text-xs sm:text-sm leading-relaxed text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

            {interimTranscript && (
              <p className="mt-2 rounded-md border border-blue-100 bg-blue-50/60 px-3 py-1.5 text-xs italic text-blue-700">
                Listening: "{interimTranscript}..."
              </p>
            )}

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-3.5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleRecording}
                  className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition cursor-pointer ${
                    isRecording
                      ? "bg-red-600 hover:bg-red-700 text-white shadow-xs"
                      : "bg-blue-600 hover:bg-blue-700 text-white shadow-xs"
                  }`}
                >
                  {isRecording ? (
                    <>
                      <MicOff className="h-3.5 w-3.5" />
                      <span>Stop Voice Recording</span>
                    </>
                  ) : (
                    <>
                      <Mic className="h-3.5 w-3.5" />
                      <span>Record Voice Answer</span>
                    </>
                  )}
                </button>

                {!speechSupported && (
                  <span className="text-[11px] text-gray-400">
                    (Microphone not supported)
                  </span>
                )}
              </div>

              {currentAnswer && (
                <button
                  type="button"
                  onClick={() => setCurrentAnswer("")}
                  className="text-xs text-gray-500 hover:text-gray-700 cursor-pointer"
                >
                  Clear text
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <Button
              variant="secondary"
              size="md"
              disabled={currentIndex === 0}
              onClick={handlePrevious}
              icon={ArrowLeft}
            >
              Previous
            </Button>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="md"
                onClick={handleSkip}
                icon={SkipForward}
                className="text-xs text-gray-500"
              >
                Skip
              </Button>

              <Button
                variant="primary"
                size="md"
                loading={isEvaluating}
                onClick={handleNext}
              >
                {currentIndex === questions.length - 1 ? (
                  <span>Submit & View Results</span>
                ) : (
                  <>
                    <span>Next Question</span>
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={showExitModal}
        onClose={() => setShowExitModal(false)}
        title="End Interview Session?"
        subtitle="Your answers provided so far will be evaluated."
      >
        <div className="space-y-4 pt-1">
          <p className="text-xs text-gray-600">
            Are you sure you want to exit? You have answered {currentIndex + 1} of {questions.length} questions.
          </p>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowExitModal(false)}
            >
              Resume Practice
            </Button>
            <Button
              variant="danger"
              size="sm"
              loading={isEvaluating}
              onClick={() => {
                setShowExitModal(false);
                const qId = questions[currentIndex]?.id;
                const updated = qId ? { ...answers, [qId]: currentAnswer } : answers;
                saveCurrentAnswer(currentAnswer);
                finishInterview(updated);
              }}
            >
              End & Evaluate Now
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default InterviewSession;
