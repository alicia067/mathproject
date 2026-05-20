import React, { useState, useEffect } from 'react';
import { exercisesData } from './data.js';
import { auth, provider, signInWithPopup, signOut } from './firebase.js';
import { getFirestore, collection, getDocs, doc, setDoc } from "firebase/firestore";

const TeacherDashboard = ({ goBack }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const db = getFirestore();
        const querySnapshot = await getDocs(collection(db, "student_progress"));
        const studentsData = [];
        querySnapshot.forEach((doc) => {
          studentsData.push({ id: doc.id, ...doc.data() });
        });
        setStudents(studentsData);
      } catch (error) {
        console.error("Error fetching students:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  return (
    <div className="p-8 md:p-12 animate-fade-in max-w-6xl mx-auto w-full text-white">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-black text-emerald-400">Teacher Dashboard</h1>
        <button 
          onClick={goBack}
          className="bg-slate-800 hover:bg-slate-700 border border-slate-600 px-6 py-3 rounded-xl font-bold transition-colors flex items-center gap-2"
        >
          <span>←</span> Return to Hub
        </button>
      </div>

      <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-xl overflow-hidden">
        <h2 className="text-2xl font-bold mb-6 border-b border-slate-700 pb-4">Student Progress Overview</h2>
        
        {loading ? (
          <div className="text-center p-10 text-slate-400">Loading database...</div>
        ) : students.length === 0 ? (
          <div className="text-center p-10 text-slate-400">No student records found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-700 text-slate-400 uppercase tracking-wider text-xs">
                  <th className="pb-4 px-4 font-bold">Student</th>
                  <th className="pb-4 px-4 font-bold">Email</th>
                  <th className="pb-4 px-4 font-bold">Score</th>
                  <th className="pb-4 px-4 font-bold">Status</th>
                  <th className="pb-4 px-4 font-bold">Last Updated</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student.id} className="border-b border-slate-750 hover:bg-slate-750/50 transition-colors">
                    <td className="py-4 px-4 font-bold text-white">{student.username}</td>
                    <td className="py-4 px-4 text-slate-300">{student.email}</td>
                    <td className="py-4 px-4 font-black text-amber-400">{student.lastScore || '-'}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                        student.lastStatus === 'Mastered' ? 'bg-emerald-950/50 text-emerald-400 border-emerald-900' : 
                        student.lastStatus ? 'bg-amber-950/50 text-amber-400 border-amber-900' : 'bg-slate-800 text-slate-500 border-slate-700'
                      }`}>
                        {student.lastStatus || 'Unknown'}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-slate-500 text-sm font-mono">
                      {student.updatedAt ? new Date(student.updatedAt).toLocaleString() : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
const chaptersMenu = [
  {
    chapterId: '3',
    chapterName: 'Decimals, percentages and rounding',
    subtopics: [
      { id: '3.1', title: 'Multiplying and dividing by powers of 10' },
      { id: '3.2', title: 'Multiplying and dividing decimals' },
      { id: '3.3', title: 'Understanding compound percentages' },
      { id: '3.4', title: 'Understanding upper and lower bounds' }
    ]
  },
  {
    chapterId: '4',
    chapterName: 'Equations and inequalities',
    subtopics: [
      { id: '4.1', title: 'Constructing and solving equations' },
      { id: '4.2', title: 'Simultaneous equations' },
      { id: '4.3', title: 'Inequalities' }
    ]
  },
  {
    chapterId: '5',
    chapterName: 'Angles and constructions',
    subtopics: [
      { id: '5.1', title: 'Calculating angles' },
      { id: '5.2', title: 'Interior angles of polygons' },
      { id: '5.3', title: 'Exterior angles of polygons' },
      { id: '5.4', title: 'Constructions' },
      { id: '5.5', title: 'Pythagoras\' theorem' }
    ]
  }
];

const globalReportingEngine = {
  calculateGlobalStats: (userChapters) => {
    let totalAttemptedQuestions = 0;
    let totalCorrectAnswers = 0;
    
    Object.keys(userChapters).forEach(chapterId => {
      const chapterData = userChapters[chapterId];
      Object.keys(chapterData.subChapters || {}).forEach(subChapterId => {
        const subData = chapterData.subChapters[subChapterId];
        Object.keys(subData.difficultyBreakdown || {}).forEach(level => {
          totalAttemptedQuestions += subData.difficultyBreakdown[level].total;
          totalCorrectAnswers += subData.difficultyBreakdown[level].correct;
        });
      });
    });

    return {
      globalPercentage: totalAttemptedQuestions > 0 ? (totalCorrectAnswers / totalAttemptedQuestions) * 100 : 0,
      activeChaptersTracked: Object.keys(userChapters),
      totalAttemptedQuestions,
      totalCorrectAnswers
    };
  }
};

function generateHierarchicalReport(answersLog, totalChapterQuestions) {
  const failedTasks = answersLog.filter(entry => !entry.isCorrect);
  const correctCount = answersLog.filter(entry => entry.isCorrect).length;
  
  const diagnosticLog = failedTasks.map(task => {
    return {
      id: task.questionId,
      label: `Ex ${task.subChapterId} - ${task.level} Q(${task.questionIndex + 1})`
    };
  });

  return {
    subChapterReport: {
      completed: answersLog.length,
      correct: correctCount,
      errorsCount: failedTasks.length,
      flaggedExercises: diagnosticLog
    },
    chapterMetrics: {
      totalCalculatedScore: totalChapterQuestions > 0 ? `${((correctCount / totalChapterQuestions) * 100).toFixed(1)}%` : "0%",
      status: totalChapterQuestions > 0 && (correctCount / totalChapterQuestions >= 0.85) ? "Mastered" : "Review Required"
    }
  };
}

const defaultUserState = {
  isGuest: true, 
  uid: null,
  role: 'student',
  profile: {
    username: "Guest_Student",
    email: "",
    avatar: "default_student",
    createdAt: new Date().toISOString().split('T')[0]
  },
  activeSession: null,
  chapters: {}
};

const PerformanceGraph = ({ attempts }) => {
  if (!attempts || attempts.length === 0) return null;
  const width = 800;
  const height = 180;
  const pad = 30;
  
  const points = attempts.map((att, i) => {
    const x = pad + (i / Math.max(attempts.length - 1, 1)) * (width - pad * 2);
    const y = height - pad - (att.score / 100) * (height - pad * 2);
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="mt-6 mb-4 p-5 bg-slate-950/80 rounded-2xl border border-slate-800 shadow-inner overflow-x-auto">
      <h4 className="text-amber-500 font-black mb-4 text-xs uppercase tracking-widest flex items-center gap-2">
        📈 Historical Timeline
      </h4>
      <div className="min-w-[400px]">
        <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
          {/* Grid lines */}
          <line x1={pad} y1={pad} x2={width-pad} y2={pad} stroke="#334155" strokeDasharray="4" />
          <line x1={pad} y1={height/2} x2={width-pad} y2={height/2} stroke="#334155" strokeDasharray="4" />
          <line x1={pad} y1={height-pad} x2={width-pad} y2={height-pad} stroke="#334155" strokeDasharray="4" />
          
          <polyline points={points} fill="none" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          
          {attempts.map((att, i) => {
            const x = pad + (i / Math.max(attempts.length - 1, 1)) * (width - pad * 2);
            const y = height - pad - (att.score / 100) * (height - pad * 2);
            return (
              <g key={i}>
                <circle cx={x} cy={y} r="6" fill="#f59e0b" className="transition-all hover:r-8 cursor-pointer" />
                <circle cx={x} cy={y} r="3" fill="#0f172a" />
                <text x={x} y={y - 15} fill="#fbbf24" fontSize="12" fontWeight="bold" textAnchor="middle">{att.score}%</text>
                <text x={x} y={height - 5} fill="#64748b" fontSize="10" fontWeight="bold" textAnchor="middle">Att {i+1}</text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

export default function App() {
  const [appUserState, setAppUserState] = useState(() => {
    const saved = localStorage.getItem('antigravity_user_progress');
    return saved ? JSON.parse(saved) : defaultUserState;
  });

  useEffect(() => {
    localStorage.setItem('antigravity_user_progress', JSON.stringify(appUserState));
  }, [appUserState]);

  const [expandedChapter, setExpandedChapter] = useState('5');
  const [activeSubtopic, setActiveSubtopic] = useState(chaptersMenu[2].subtopics[0]);
  const [currentSub, setCurrentSub] = useState('Focus');
  const [mode, setMode] = useState('Light');

  const [currentView, setCurrentView] = useState('hub'); 

  const [currentIndex, setCurrentIndex] = useState(0); 
  const [subtaskAnswers, setSubtaskAnswers] = useState({});
  const [subtaskTyped, setSubtaskTyped] = useState({});
  const [answersLog, setAnswersLog] = useState([]);

  const toggleChapter = (chapId) => {
    setExpandedChapter(expandedChapter === chapId ? null : chapId);
  };

  const selectSubtopic = (subtopic) => {
    setActiveSubtopic(subtopic);
    setCurrentView('setup');
  };

  const handleAuthAction = async () => {
    if (!appUserState.isGuest) {
      // Logout
      if (auth) signOut(auth);
      setAppUserState(defaultUserState);
      return;
    }

    if (!auth) {
      // Mock OAuth Flow
      setAppUserState(prev => ({
        ...prev,
        isGuest: false,
        uid: "mock-uid-123",
        profile: {
          username: "Demo_Student",
          email: "demo@gmail.com",
          avatar: "default_student",
          createdAt: new Date().toISOString().split('T')[0]
        }
      }));
      return;
    }

    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      const userRole = user.email && user.email.endsWith('@akylman.edu') ? 'teacher' : 'student';

      setAppUserState(prev => ({
        ...prev,
        isGuest: false,
        uid: user.uid,
        role: userRole,
        profile: {
          username: user.displayName || "Student",
          email: user.email,
          avatar: user.photoURL || "default_student",
          createdAt: prev.profile.createdAt
        }
      }));
    } catch (error) {
      console.error("Auth failed", error);
      alert("Authentication failed. (Are your Firebase keys valid?)");
    }
  };

  const startNewTrack = () => {
    setCurrentIndex(0);
    setSubtaskAnswers({});
    setSubtaskTyped({});
    setAnswersLog([]);
    setAppUserState(prev => ({ ...prev, activeSession: null }));
    setCurrentView('training');
  };

  const resumeSession = () => {
    if (appUserState.activeSession) {
      const sess = appUserState.activeSession;
      const subtopic = chaptersMenu.flatMap(c => c.subtopics).find(s => s.id === sess.subChapterId);
      if (subtopic) setActiveSubtopic(subtopic);
      setCurrentSub(sess.level);
      setCurrentIndex(sess.currentQuestionIndex);
      setAnswersLog(sess.answersLog);
      
      const reconstructedAnswers = {};
      sess.answersLog.forEach(log => {
        reconstructedAnswers[log.questionId] = { selected: log.userAttempt, isCorrect: log.isCorrect };
      });
      setSubtaskAnswers(reconstructedAnswers);
      setCurrentView('training');
    }
  };

  const saveAndExit = () => {
    setAppUserState(prev => ({
      ...prev,
      activeSession: {
        chapterId: activeSubtopic.id.split('.')[0],
        subChapterId: activeSubtopic.id,
        level: currentSub,
        currentQuestionIndex: currentIndex,
        answersLog: answersLog
      }
    }));
    setCurrentView('hub');
  };

  const handleOptionClick = (subtaskId, option, correctAnswer) => {
    if (subtaskAnswers[subtaskId]) return;
    const isCorrect = option === correctAnswer;
    setSubtaskAnswers(prev => ({ ...prev, [subtaskId]: { selected: option, isCorrect } }));
    setAnswersLog(prev => [...prev, {
      questionId: subtaskId,
      userAttempt: option,
      isCorrect,
      subChapterId: activeSubtopic.id,
      level: currentSub,
      questionIndex: currentIndex
    }]);
  };

  const handleHardSubmit = (subtaskId, correctAnswer) => {
    if (subtaskAnswers[subtaskId]) return;
    const typedValue = subtaskTyped[subtaskId] || '';
    if (!typedValue.trim()) return;
    const isCorrect = typedValue.trim().toLowerCase() === correctAnswer.trim().toLowerCase();
    
    setSubtaskAnswers(prev => ({ ...prev, [subtaskId]: { selected: typedValue, isCorrect } }));
    setAnswersLog(prev => [...prev, {
      questionId: subtaskId,
      userAttempt: typedValue,
      isCorrect,
      subChapterId: activeSubtopic.id,
      level: currentSub,
      questionIndex: currentIndex
    }]);
  };

  const filteredExercises = exercisesData.filter(
    e => e.chapter === activeSubtopic.id && e.sub_chapter === currentSub
  );
  const currentExercise = filteredExercises[currentIndex];

  const handleNextExercise = () => {
    if (currentIndex + 1 < filteredExercises.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentView('report');
    }
  };

  const isCurrentExerciseComplete = currentExercise 
    ? currentExercise.sub_tasks.every((st, subIdx) => {
        const chapterId = currentExercise.chapter.split('.')[0];
        const subChapterId = currentExercise.chapter.replace('.', '_');
        const uniqueId = `q_${chapterId}_${subChapterId}_${currentIndex}_${subIdx}`;
        return subtaskAnswers[uniqueId] !== undefined;
      })
    : false;

  const finishAndReturnToHub = () => {
    const chapterQuestions = exercisesData
      .filter(e => e.chapter === activeSubtopic.id && e.sub_chapter === currentSub)
      .reduce((acc, ex) => acc + ex.sub_tasks.length, 0);
    
    const correctCount = answersLog.filter(entry => entry.isCorrect).length;
    const scoreVal = chapterQuestions > 0 ? Math.round((correctCount / chapterQuestions) * 100) : 0;
    
    const chapterId = activeSubtopic.id.split('.')[0];
    const subChapterId = activeSubtopic.id;

    setAppUserState(prev => {
      const newChapters = JSON.parse(JSON.stringify(prev.chapters || {}));
      
      if (!newChapters[chapterId]) newChapters[chapterId] = { subChapters: {} };
      if (!newChapters[chapterId].subChapters[subChapterId]) {
        newChapters[chapterId].subChapters[subChapterId] = {
          difficultyBreakdown: {},
          attempts: [],
          subChapterScore: "0%"
        };
      }

      const subChapData = newChapters[chapterId].subChapters[subChapterId];
      
      subChapData.difficultyBreakdown[currentSub] = {
        correct: correctCount,
        total: chapterQuestions,
        failedIds: answersLog.filter(entry => !entry.isCorrect).map(e => `Q${e.questionIndex+1}`)
      };

      subChapData.attempts.push({
        timestamp: new Date().toISOString(),
        score: scoreVal,
        level: currentSub
      });

      const highest = Math.max(...subChapData.attempts.map(a => a.score));
      subChapData.subChapterScore = `${highest}%`;

      return {
        ...prev,
        activeSession: null,
        chapters: newChapters
      };
    });

    if (!appUserState.isGuest && appUserState.uid) {
      try {
        const db = getFirestore();
        const totalChapterQuestions = exercisesData
          .filter(e => e.chapter.startsWith(activeSubtopic.id.split('.')[0] + '.'))
          .reduce((acc, ex) => acc + ex.sub_tasks.length, 0);
          
        const report = generateHierarchicalReport(answersLog, totalChapterQuestions);
        
        setDoc(doc(db, "student_progress", appUserState.uid), {
          username: appUserState.profile.username,
          email: appUserState.profile.email,
          lastScore: report.chapterMetrics.totalCalculatedScore,
          lastStatus: report.chapterMetrics.status,
          updatedAt: new Date().toISOString()
        }, { merge: true });
      } catch (err) {
        console.error("Ошибка сохранения в Firebase:", err);
      }
    }

    setCurrentView('hub');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans flex overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-80 bg-slate-800 border-r border-slate-700 flex flex-col h-screen overflow-y-auto shrink-0 z-20 shadow-2xl">
        <div className="p-6 border-b border-slate-700 bg-slate-850 sticky top-0 z-10 cursor-pointer hover:bg-slate-800 transition-colors" onClick={() => setCurrentView('hub')}>
          <h1 className="text-xl font-bold text-amber-400 flex items-center gap-2">
            📘 Cambridge Mathematics
          </h1>
          <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest font-bold flex items-center gap-1">
            <span>←</span> Return to Global Dashboard
          </p>
        </div>

        <div className="flex flex-col p-4 gap-2">
          {chaptersMenu.map(chap => (
            <div key={chap.chapterId} className="flex flex-col rounded-xl overflow-hidden transition-all bg-slate-850 border border-slate-750">
              <button
                onClick={() => toggleChapter(chap.chapterId)}
                className="flex items-center p-4 hover:bg-slate-750 transition-colors text-left"
              >
                <span className="text-3xl font-black text-amber-500 mr-3 opacity-90">{chap.chapterId}</span>
                <span className="text-sm font-bold text-slate-200 leading-tight flex-1">{chap.chapterName}</span>
                <span className={`text-slate-400 transform transition-transform duration-300 ${expandedChapter === chap.chapterId ? 'rotate-90' : ''}`}>
                  ▶
                </span>
              </button>

              {expandedChapter === chap.chapterId && (
                <div className="bg-slate-900 flex flex-col py-2 px-3 border-t border-slate-750/50">
                  {chap.subtopics.map(sub => (
                    <button
                      key={sub.id}
                      onClick={() => selectSubtopic(sub)}
                      className={`text-left text-xs px-3 py-2.5 rounded-lg transition-all my-0.5 border ${
                        activeSubtopic.id === sub.id && currentView !== 'hub'
                          ? 'bg-amber-500/10 border-amber-500/50 text-amber-400 font-semibold shadow-inner'
                          : 'border-transparent text-slate-400 hover:bg-slate-800 hover:text-slate-300'
                      }`}
                    >
                      <span className="font-mono font-medium mr-1">{sub.id}</span> {sub.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 flex flex-col bg-slate-900 h-screen overflow-y-auto relative">
        
        {currentView === 'teacher-dashboard' && (
          <TeacherDashboard goBack={() => setCurrentView('hub')} />
        )}

        {currentView === 'hub' && (() => {
          const globalStats = globalReportingEngine.calculateGlobalStats(appUserState.chapters || {});

          return (
            <div className="p-8 md:p-12 animate-fade-in max-w-6xl mx-auto w-full">
              {/* Profile Card */}
              <div className="flex justify-between items-center bg-slate-800 p-8 rounded-3xl mb-8 border border-slate-700 shadow-xl">
                <div className="flex items-center gap-5">
                  <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-4xl shadow-inner border-4 border-slate-900 overflow-hidden">
                    {appUserState.profile.avatar !== "default_student" ? <img src={appUserState.profile.avatar} alt="avatar" /> : "🎓"}
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-white">{appUserState.profile.username}</h2>
                    {appUserState.profile.email && <p className="text-slate-400 text-sm font-medium">{appUserState.profile.email}</p>}
                    <p className="text-slate-500 text-sm font-medium mt-1">Joined: {appUserState.profile.createdAt}</p>
                    {appUserState.isGuest && (
                      <span className="inline-block mt-2 bg-rose-950/50 text-xs font-bold text-rose-400 px-3 py-1 rounded-full uppercase tracking-wider border border-rose-900">
                        Guest Mode (Local Storage Only)
                      </span>
                    )}
                  </div>
                </div>
                <button 
                  onClick={handleAuthAction}
                  className={`font-bold py-3 px-6 rounded-xl transition-colors shadow-lg flex items-center gap-2 ${
                    appUserState.isGuest ? 'bg-amber-500 hover:bg-amber-400 text-slate-950' : 'bg-slate-700 hover:bg-slate-600 text-white'
                  }`}
                >
                  {appUserState.isGuest ? (
                    <><span>🔗</span> Sign In / Link Account</>
                  ) : (
                    <><span>👋</span> Sign Out</>
                  )}
                </button>
              </div>

              {appUserState.role === 'teacher' && (
                <div className="bg-emerald-900 border border-emerald-700 p-6 rounded-3xl mb-8 shadow-xl flex items-center justify-between animate-fade-in">
                  <div>
                    <h3 className="text-xl font-black text-white">Teacher Control Panel</h3>
                    <p className="text-emerald-200/70 text-sm">Access student progress and chapter metrics.</p>
                  </div>
                  <button 
                    onClick={() => setCurrentView('teacher-dashboard')}
                    className="bg-white text-emerald-900 font-bold py-3 px-6 rounded-xl hover:bg-emerald-50 transition-colors shadow-lg"
                  >
                    Open Dashboard
                  </button>
                </div>
              )}

              {appUserState.activeSession && (
                <div className="bg-gradient-to-r from-amber-500/20 to-amber-600/5 border border-amber-500/50 p-8 rounded-3xl mb-12 flex justify-between items-center shadow-lg">
                  <div>
                    <h3 className="text-2xl font-black text-amber-400 mb-1">Session in Progress 🚀</h3>
                    <p className="text-slate-300 font-medium text-lg">Chapter {appUserState.activeSession.subChapterId} - {appUserState.activeSession.level}</p>
                  </div>
                  <button onClick={resumeSession} className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-black text-lg py-3 px-8 rounded-xl shadow-[0_0_20px_rgba(245,158,11,0.2)] transition-transform hover:-translate-y-1">
                    RESUME SAVED SESSION
                  </button>
                </div>
              )}

              {/* LEVEL 1: GLOBAL DASHBOARD */}
              <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl p-8 mb-10 shadow-2xl relative overflow-hidden">
                <div className="relative z-10">
                  <h2 className="text-amber-950 font-black uppercase tracking-widest text-sm mb-2 opacity-80">Level 1: Global General Report</h2>
                  <div className="flex items-end gap-4">
                    <div className="text-7xl font-black text-slate-950 tracking-tighter">
                      {globalStats.globalPercentage.toFixed(1)}%
                    </div>
                    <div className="text-xl text-amber-950 font-bold mb-2">Mastery Rate</div>
                  </div>
                  <p className="text-amber-950 font-bold mt-4 bg-white/20 inline-block px-4 py-2 rounded-xl">
                    Accuracy across {globalStats.totalAttemptedQuestions} attempted tasks
                  </p>
                </div>
                <div className="absolute -right-10 -bottom-10 text-[200px] opacity-10">🌍</div>
              </div>

              {/* LEVEL 2 & 3: MAIN CHAPTER BLOCKS & ACCORDIONS */}
              <div className="space-y-8">
                {Object.keys(appUserState.chapters || {}).sort().map(chapId => {
                  const chapterData = appUserState.chapters[chapId];
                  
                  let chapCorrect = 0; let chapTotal = 0;
                  Object.keys(chapterData.subChapters).forEach(subId => {
                    Object.keys(chapterData.subChapters[subId].difficultyBreakdown).forEach(lvl => {
                      chapCorrect += chapterData.subChapters[subId].difficultyBreakdown[lvl].correct;
                      chapTotal += chapterData.subChapters[subId].difficultyBreakdown[lvl].total;
                    });
                  });
                  const chapScore = chapTotal > 0 ? Math.round((chapCorrect/chapTotal)*100) : 0;
                  const chapName = chaptersMenu.find(c => c.chapterId === chapId)?.chapterName || "Chapter";

                  return (
                    <div key={chapId} className="bg-slate-800 rounded-3xl border border-slate-700 shadow-xl overflow-hidden">
                      {/* LEVEL 2 HEADER */}
                      <div className="p-6 bg-slate-850 border-b border-slate-750 flex justify-between items-center relative overflow-hidden">
                        <div className="relative z-10 flex items-center gap-4">
                          <div className="bg-slate-950 text-amber-500 text-3xl font-black w-14 h-14 flex items-center justify-center rounded-xl shadow-inner">
                            {chapId}
                          </div>
                          <div>
                            <h3 className="text-2xl font-black text-white">{chapName}</h3>
                            <p className="text-slate-400 text-sm font-bold mt-1">Level 2: Main Chapter Block</p>
                          </div>
                        </div>
                        <div className="relative z-10 flex flex-col items-end">
                          <span className="bg-emerald-500/10 text-emerald-400 px-5 py-2 rounded-xl font-black text-2xl border border-emerald-500/20 shadow-inner">
                            {chapScore}%
                          </span>
                        </div>
                      </div>
                      
                      {/* LEVEL 3 & 4: SUB-CHAPTERS & DIFFICULTY NODES */}
                      <div className="p-6 space-y-6 bg-slate-900/50">
                        {Object.keys(chapterData.subChapters).sort().map(subId => {
                          const subData = chapterData.subChapters[subId];
                          const subName = chaptersMenu.flatMap(c => c.subtopics).find(s => s.id === subId)?.title || "Section";

                          return (
                            <div key={subId} className="bg-slate-900 rounded-2xl border border-slate-750 p-6 shadow-md">
                              <div className="flex justify-between items-start mb-2">
                                <div>
                                  <h4 className="text-xl font-bold text-amber-400">{subId} - {subName}</h4>
                                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Level 3: Sub-Chapter Branch</p>
                                </div>
                                <div className="text-right">
                                  <span className="text-slate-400 font-bold text-sm uppercase block mb-1">High Score</span>
                                  <span className="text-2xl font-black text-white bg-slate-800 px-3 py-1 rounded-lg border border-slate-700 shadow-inner">{subData.subChapterScore}</span>
                                </div>
                              </div>
                              
                              {subData.attempts && subData.attempts.length > 1 && (
                                <PerformanceGraph attempts={subData.attempts} />
                              )}

                              <h5 className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-6 mb-3">Level 4: Difficulty Nodes</h5>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {Object.keys(subData.difficultyBreakdown).map(lvl => {
                                  const diffData = subData.difficultyBreakdown[lvl];
                                  return (
                                    <div key={lvl} className="bg-slate-850 p-5 rounded-xl border border-slate-750 shadow-inner flex flex-col justify-between">
                                      <div className="flex justify-between items-center mb-3 border-b border-slate-750 pb-3">
                                        <div className="text-sm text-slate-300 font-black uppercase tracking-widest">{lvl}</div>
                                        <div className="text-xs font-bold text-slate-500">{Math.round((diffData.correct/diffData.total)*100)}%</div>
                                      </div>
                                      <div className="text-3xl font-black text-white mb-2">{diffData.correct} <span className="text-xl text-slate-600">/ {diffData.total}</span></div>
                                      
                                      {diffData.failedIds && diffData.failedIds.length > 0 ? (
                                        <div className="mt-2 text-xs text-rose-400 bg-rose-950/30 p-2 rounded-lg border border-rose-900 font-mono">
                                          Mistakes: {diffData.failedIds.join(', ')}
                                        </div>
                                      ) : (
                                        <div className="mt-2 text-xs text-emerald-400 bg-emerald-950/30 p-2 rounded-lg border border-emerald-900 font-bold uppercase text-center">
                                          Flawless ✨
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
                {Object.keys(appUserState.chapters || {}).length === 0 && (
                  <div className="col-span-full p-16 text-center border-2 border-dashed border-slate-700 rounded-3xl bg-slate-800/30">
                    <div className="text-6xl mb-6 opacity-40">📈</div>
                    <h3 className="text-2xl font-bold text-slate-300 mb-2">No Active Data</h3>
                    <p className="text-slate-500 text-lg">Select a topic from the sidebar on the left and start a track to generate your adaptive reports.</p>
                  </div>
                )}
              </div>
            </div>
          );
        })()}

        {currentView === 'setup' && (
          <div className="flex-1 flex flex-col justify-center items-center p-12 animate-fade-in">
            <div className="max-w-3xl w-full">
              <h2 className="text-4xl font-black text-white mb-2 tracking-tight">
                {activeSubtopic.id} <span className="text-amber-400">{activeSubtopic.title}</span>
              </h2>
              <p className="text-slate-400 mb-10 text-lg">Configure your training session below before starting.</p>

              <div className="grid md:grid-cols-2 gap-6 mb-10">
                <div className="bg-slate-850 p-6 rounded-2xl border border-slate-700 shadow-xl">
                  <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
                    📚 Choose Level
                  </h3>
                  <div className="flex flex-col gap-3">
                    {['Focus', 'Practice', 'Challenge'].map(sec => (
                      <button
                        key={sec}
                        onClick={() => setCurrentSub(sec)}
                        className={`p-4 rounded-xl border text-left transition-all ${
                          currentSub === sec
                            ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md transform scale-[1.02]'
                            : 'bg-slate-900 text-slate-400 border-slate-750 hover:bg-slate-800'
                        }`}
                      >
                        {sec}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-850 p-6 rounded-2xl border border-slate-700 shadow-xl">
                  <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
                    ⚙️ Choose Difficulty
                  </h3>
                  <div className="flex flex-col gap-3">
                    <button
                      onClick={() => setMode('Light')}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        mode === 'Light'
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold shadow-md transform scale-[1.02]'
                          : 'bg-slate-900 text-slate-400 border-slate-750 hover:bg-slate-800'
                      }`}
                    >
                      <div className="font-bold mb-1">Light Mode</div>
                      <div className="text-xs opacity-80 font-normal">Multiple choice options provided</div>
                    </button>
                    <button
                      onClick={() => setMode('Hard')}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        mode === 'Hard'
                          ? 'bg-rose-500 text-slate-950 border-rose-400 font-bold shadow-md transform scale-[1.02]'
                          : 'bg-slate-900 text-slate-400 border-slate-750 hover:bg-slate-800'
                      }`}
                    >
                      <div className="font-bold mb-1">Hard Mode</div>
                      <div className="text-xs opacity-80 font-normal">Strict manual text input required</div>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={startNewTrack}
                  className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xl py-6 px-6 rounded-2xl transition-all shadow-[0_0_40px_rgba(245,158,11,0.2)] transform hover:-translate-y-1"
                >
                  🚀 START NEW TRACK
                </button>
              </div>
            </div>
          </div>
        )}

        {currentView === 'training' && (
          <div className="flex-1 p-6 md:p-12 pb-32 animate-fade-in relative">
            
            <div className="absolute top-6 right-8 z-10">
              <button 
                onClick={saveAndExit} 
                className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-6 rounded-xl border border-slate-600 shadow-lg flex items-center gap-3 transition-colors"
              >
                💾 Save & Exit
              </button>
            </div>

            {filteredExercises.length === 0 ? (
              <div className="flex items-center justify-center h-full mt-20">
                <div className="text-center p-12 bg-slate-800 rounded-3xl border border-slate-700 shadow-xl max-w-md w-full">
                  <div className="text-5xl mb-6">🚧</div>
                  <h3 className="text-2xl font-bold text-slate-200 mb-3">No Exercises Found</h3>
                  <p className="text-slate-400 mb-8">
                    There are no exercises currently available for {activeSubtopic.id} - {currentSub}.
                  </p>
                  <button
                    onClick={() => setCurrentView('setup')}
                    className="bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold py-3 px-8 rounded-xl transition-all"
                  >
                    Go Back
                  </button>
                </div>
              </div>
            ) : (
              <div className="max-w-6xl mx-auto w-full flex flex-col gap-8 pt-10">
                <div className="flex justify-between items-center bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-md">
                  <div className="flex items-center gap-4">
                    <span className="bg-amber-500 text-slate-950 font-black px-4 py-2 rounded-xl text-lg">
                      Q{currentExercise.exercise_number}
                    </span>
                    <div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                        {currentExercise.chapter} {currentExercise.sub_chapter}
                      </div>
                      <h2 className="text-xl md:text-2xl font-medium text-white leading-tight">
                        {currentExercise.instruction}
                      </h2>
                    </div>
                  </div>
                  <div className="text-sm font-bold text-slate-500 hidden md:block">
                    Exercise {currentIndex + 1} of {filteredExercises.length}
                  </div>
                </div>

                {currentExercise.drawings && (
                  <div className="mb-6 p-4 bg-slate-950/50 border border-slate-800 rounded-2xl flex justify-center shadow-inner overflow-x-auto">
                    <svg width="300" height="200" viewBox="0 0 300 200" className="bg-slate-900/50 rounded-xl ring-1 ring-slate-800">
                      {currentExercise.drawings.map((d, i) => {
                        if (d.type === 'polygon') return <polygon key={i} points={d.points} stroke="#64748b" fill="none" strokeWidth="2" strokeLinejoin="round"/>;
                        if (d.type === 'text') return <text key={i} x={d.x} y={d.y} fill="#f8fafc" fontSize="16" fontFamily="monospace" fontWeight="bold">{d.text}</text>;
                        if (d.type === 'path') return <path key={i} d={d.d} stroke="#64748b" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>;
                        if (d.type === 'line') return <line key={i} x1={d.x1} y1={d.y1} x2={d.x2} y2={d.y2} stroke="#64748b" strokeWidth="2" strokeLinecap="round"/>;
                        return null;
                      })}
                    </svg>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {currentExercise.sub_tasks.map((sub, subIdx) => {
                    const chapterId = currentExercise.chapter.split('.')[0];
                    const subChapterId = currentExercise.chapter.replace('.', '_');
                    const uniqueId = `q_${chapterId}_${subChapterId}_${currentIndex}_${subIdx}`;
                    const answerData = subtaskAnswers[uniqueId];
                    const isAnswered = !!answerData;

                    return (
                      <div key={uniqueId} className="bg-slate-850 rounded-2xl border border-slate-750 shadow-lg overflow-hidden flex flex-col">
                        <div className="task-card-container border-b border-slate-750 bg-slate-800/50 flex-col gap-2 min-h-[100px] justify-center items-start p-5">
                          <span className="inline-block bg-slate-700 text-amber-400 font-bold px-3 py-1 rounded-lg text-sm w-max mb-2">
                            {sub.label}
                          </span>
                          <span className="text-lg font-medium text-slate-200 leading-relaxed font-mono whitespace-normal overflow-wrap-break-word">
                            {sub.text}
                          </span>
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                          {mode === 'Light' ? (
                            <div className="grid grid-cols-2 gap-3">
                              {sub.options.map((opt, idx) => {
                                let btnStyle = "bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500";
                                
                                if (isAnswered) {
                                  if (opt === sub.correct_answer) {
                                    btnStyle = "bg-emerald-500/20 border-emerald-500 text-emerald-400 font-bold ring-1 ring-emerald-500";
                                  } else if (opt === answerData.selected) {
                                    btnStyle = "bg-rose-500/10 border-rose-500 text-rose-400 opacity-80";
                                  } else {
                                    btnStyle = "bg-slate-900/40 text-slate-600 border-slate-800 pointer-events-none opacity-50";
                                  }
                                }

                                return (
                                  <button
                                    key={idx}
                                    disabled={isAnswered}
                                    onClick={() => handleOptionClick(uniqueId, opt, sub.correct_answer)}
                                    className={`answer-option-button rounded-xl border transition-all ${btnStyle}`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                          ) : (
                            <div className="flex flex-col gap-3">
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  disabled={isAnswered}
                                  value={subtaskTyped[uniqueId] || ''}
                                  onChange={(e) => setSubtaskTyped(prev => ({ ...prev, [uniqueId]: e.target.value }))}
                                  onKeyDown={(e) => e.key === 'Enter' && handleHardSubmit(uniqueId, sub.correct_answer)}
                                  placeholder="Type answer..."
                                  className={`flex-1 p-3 rounded-xl border font-mono text-sm bg-slate-900 text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500 ${
                                    isAnswered
                                      ? answerData.isCorrect
                                        ? 'border-emerald-500 bg-emerald-950/30 text-emerald-400'
                                        : 'border-rose-500 bg-rose-950/30 text-rose-400'
                                      : 'border-slate-700'
                                  }`}
                                />
                                <button
                                  disabled={isAnswered || !subtaskTyped[uniqueId]?.trim()}
                                  onClick={() => handleHardSubmit(uniqueId, sub.correct_answer)}
                                  className={`px-4 rounded-xl font-bold text-xs uppercase ${
                                    isAnswered || !subtaskTyped[uniqueId]?.trim()
                                      ? 'bg-slate-800 text-slate-500'
                                      : 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                                  }`}
                                >
                                  Submit
                                </button>
                              </div>
                            </div>
                          )}

                          {isAnswered && (
                            <div className={`mt-2 p-4 rounded-xl text-sm border-l-4 shadow-inner ${answerData.isCorrect ? 'bg-emerald-950/30 border-emerald-500 text-emerald-100' : 'bg-rose-950/30 border-rose-500 text-rose-100'}`}>
                              <div className="font-black mb-3 text-base flex items-center gap-2">
                                {answerData.isCorrect ? '✅ Correct' : '❌ Incorrect'}
                              </div>
                              
                              <div className="mb-3">
                                <span className="text-slate-400 text-xs uppercase tracking-wider font-bold block mb-1">Correct Answer</span>
                                <span className="font-mono font-bold text-white bg-slate-900/80 px-3 py-1.5 rounded-lg inline-block border border-slate-700 whitespace-normal word-break-all">{sub.correct_answer}</span>
                              </div>
                              
                              {sub.explanation && (
                                <div className="mt-4 pt-3 border-t border-slate-700/50">
                                  <span className="text-amber-400/80 text-xs uppercase tracking-wider font-bold block mb-1">Explanation</span>
                                  <span className="leading-relaxed text-slate-300 block whitespace-normal word-break-all">{sub.explanation}</span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {isCurrentExerciseComplete && (
                  <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 ml-40 z-50 animate-slide-up">
                    <button
                      onClick={handleNextExercise}
                      className="bg-white text-slate-900 hover:bg-amber-400 font-black text-lg py-4 px-10 rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition-all transform hover:-translate-y-1 flex items-center gap-3"
                    >
                      {currentIndex + 1 === filteredExercises.length ? 'VIEW FINAL RESULTS 🏆' : 'NEXT EXERCISE ➡️'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {currentView === 'report' && (() => {
          const totalChapterQuestions = exercisesData
            .filter(e => e.chapter.startsWith(activeSubtopic.id.split('.')[0] + '.'))
            .reduce((acc, ex) => acc + ex.sub_tasks.length, 0);
            
          const report = generateHierarchicalReport(answersLog, totalChapterQuestions);

          return (
            <div className="flex-1 p-6 md:p-12 overflow-y-auto bg-slate-900 animate-fade-in">
              <div className="max-w-4xl mx-auto bg-slate-800 p-8 md:p-12 rounded-3xl border border-slate-700 shadow-2xl">
                <div className="text-center mb-10">
                  <div className="text-6xl mb-4">🏆</div>
                  <h2 className="text-4xl font-black text-amber-400 mb-2">Track Completed!</h2>
                  <p className="text-slate-400 text-lg">You have finished {activeSubtopic.id} - {currentSub}</p>
                </div>

                <div className="mb-10">
                  <h3 className="text-2xl font-bold text-white mb-4 border-b border-slate-700 pb-3">Tier 1: Sub-Chapter Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-750 shadow-inner flex flex-col items-center justify-center">
                      <span className="text-slate-400 font-bold uppercase tracking-wider mb-2 text-sm">Completed Tasks</span>
                      <span className="text-5xl font-black text-white">{report.subChapterReport.completed}</span>
                    </div>
                    <div className="bg-emerald-950/20 p-6 rounded-2xl border border-emerald-500/30 shadow-inner flex flex-col items-center justify-center">
                      <span className="text-emerald-500 font-bold uppercase tracking-wider mb-2 text-sm">Correct</span>
                      <span className="text-5xl font-black text-emerald-400">{report.subChapterReport.correct}</span>
                    </div>
                    <div className="bg-rose-950/20 p-6 rounded-2xl border border-rose-500/30 shadow-inner flex flex-col items-center justify-center">
                      <span className="text-rose-500 font-bold uppercase tracking-wider mb-2 text-sm">Errors</span>
                      <span className="text-5xl font-black text-rose-400">{report.subChapterReport.errorsCount}</span>
                    </div>
                  </div>

                  {report.subChapterReport.flaggedExercises.length > 0 && (
                    <div className="mt-6 p-6 bg-rose-950/30 border border-rose-900/50 rounded-2xl">
                      <h4 className="text-lg font-bold text-rose-400 mb-3 flex items-center gap-2">
                        ⚠️ Flagged Exercises (Mistakes)
                      </h4>
                      <p className="text-slate-400 text-sm mb-4">You made mistakes in the following areas. Review them to improve your mastery.</p>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {report.subChapterReport.flaggedExercises.map((err, i) => (
                          <li key={i} className="bg-rose-900/20 border border-rose-800 text-rose-200 px-4 py-3 rounded-xl font-mono text-sm">
                            {err.label}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mb-12">
                  <h3 className="text-2xl font-bold text-white mb-4 border-b border-slate-700 pb-3">Tier 2: Chapter-Wide Metrics</h3>
                  <div className="bg-slate-900 p-8 rounded-2xl border border-slate-750 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div>
                      <div className="text-slate-400 font-bold uppercase tracking-wider mb-1">Total Calculated Score</div>
                      <div className="text-5xl font-black text-amber-400">{report.chapterMetrics.totalCalculatedScore}</div>
                      <div className="text-slate-500 text-sm mt-2">Based on {totalChapterQuestions} total questions in Chapter {activeSubtopic.id.split('.')[0]}</div>
                    </div>
                    <div className={`px-6 py-4 rounded-2xl font-black text-2xl uppercase tracking-widest ${
                      report.chapterMetrics.status === 'Mastered' ? 'bg-emerald-500 text-emerald-950 shadow-[0_0_20px_rgba(16,185,129,0.3)]' : 'bg-amber-500 text-amber-950 shadow-[0_0_20px_rgba(245,158,11,0.3)]'
                    }`}>
                      {report.chapterMetrics.status}
                    </div>
                  </div>
                </div>

                <button 
                  onClick={finishAndReturnToHub} 
                  className="w-full bg-slate-700 hover:bg-slate-600 border border-slate-500 text-white font-black text-xl py-6 rounded-2xl transition-all"
                >
                  COMPLETE & RETURN TO HUB
                </button>
              </div>
            </div>
          );
        })()}

      </main>
    </div>
  );
}
