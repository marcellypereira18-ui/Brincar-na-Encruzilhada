import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Flame,
  Shield,
  Scale,
  Heart,
  Trophy,
  Star,
  ScrollText,
  Lock,
  Home,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const SURPRISE_CARDS = [
  { category: "Leitura", text: "Leia um trecho do livro da unidade e explique o que ele revela sobre memória e identidade." },
  { category: "Religiosidade", text: "Cite uma atitude concreta para combater a intolerância contra religiões afro-brasileiras na escola." },
  { category: "Protagonismo", text: "Diga o nome de uma pessoa negra inspiradora e explique por que ela é referência para você." },
  { category: "Reflexão", text: "Como o racismo pode aparecer de forma sutil no cotidiano escolar?" },
  { category: "Justiça social", text: "Proponha uma ação simples que sua turma poderia realizar para promover respeito e equidade." },
  { category: "Criativa", text: "Crie uma frase curta celebrando identidade, ancestralidade e resistência." },
];

const UNITS = [
  {
    id: 1,
    title: "Descoberta",
    subtitle: "Caminho da Descoberta",
    year: "6º ano",
    book: "Histórias da Preta",
    color: "unit-amber",
    icon: BookOpen,
    badge: "Semente da Ancestralidade",
    lessons: [
      {
        id: "1-1",
        title: "Ancestralidade",
        xp: 20,
        questions: [
          {
            type: "multiple",
            prompt: "O que significa ancestralidade?",
            options: [
              "Apenas pessoas muito antigas",
              "Conhecimentos, memórias e histórias de quem veio antes de nós",
              "Só parentes próximos",
              "Um tipo de brincadeira",
            ],
            answer: 1,
            explanation: "Ancestralidade envolve heranças culturais, memórias, saberes e vínculos que nos constituem.",
          },
          {
            type: "multiple",
            prompt: "Conhecer as próprias origens ajuda a:",
            options: [
              "Construir identidade e pertencimento",
              "Esquecer o passado",
              "Decorar conteúdos sem refletir",
              "Evitar o diálogo com outras culturas",
            ],
            answer: 0,
            explanation: "Conhecer origens fortalece identidade, autoestima e pertencimento.",
          },
        ],
      },
      {
        id: "1-2",
        title: "Respeito religioso",
        xp: 20,
        questions: [
          {
            type: "multiple",
            prompt: "Qual alternativa apresenta religiões afro-brasileiras?",
            options: [
              "Candomblé e Umbanda",
              "Budismo e Judaísmo",
              "Catolicismo e Islamismo",
              "Hinduísmo e Sikhismo",
            ],
            answer: 0,
            explanation: "Candomblé e Umbanda fazem parte das religiosidades afro-brasileiras e merecem respeito.",
          },
          {
            type: "reflection",
            prompt: "Como a escola pode demonstrar respeito às religiões afro-brasileiras?",
            minLength: 12,
            explanation: "A escola pode acolher diferentes tradições, combater preconceitos e ampliar repertórios culturais.",
          },
        ],
      },
    ],
  },
  {
    id: 2,
    title: "Coragem",
    subtitle: "Caminho da Coragem",
    year: "7º ano",
    book: "Heroínas Negras",
    color: "unit-rose",
    icon: Flame,
    badge: "Guardião da Memória",
    lessons: [
      {
        id: "2-1",
        title: "Heroínas negras",
        xp: 20,
        questions: [
          {
            type: "multiple",
            prompt: "Quem foi Dandara dos Palmares?",
            options: [
              "Uma rainha europeia",
              "Uma líder quilombola que lutou contra a escravidão",
              "Uma personagem fictícia",
              "Uma professora do século XX",
            ],
            answer: 1,
            explanation: "Dandara é símbolo de luta, liberdade e resistência negra no Brasil.",
          },
          {
            type: "multiple",
            prompt: "O que significa protagonismo negro?",
            options: [
              "Ausência de participação histórica",
              "Participação ativa de pessoas negras na construção da história",
              "Algo só ligado ao esporte",
              "Uma ideia sem relação com a escola",
            ],
            answer: 1,
            explanation: "Protagonismo negro é reconhecer autoria, presença e ação histórica de sujeitos negros.",
          },
        ],
      },
      {
        id: "2-2",
        title: "Memória e liderança",
        xp: 20,
        questions: [
          {
            type: "multiple",
            prompt: "Por que estudar heroínas negras é importante?",
            options: [
              "Para reconhecer mulheres negras como agentes de transformação",
              "Porque o passado não importa",
              "Para decorar nomes sem refletir",
              "Para apagar outros grupos",
            ],
            answer: 0,
            explanation: "Heroínas negras ampliam o repertório histórico e rompem silenciamentos.",
          },
          {
            type: "reflection",
            prompt: "Qual mulher negra da história te inspira mais e por quê?",
            minLength: 12,
            explanation: "Reconhecer referências negras fortalece repertório, autoestima e consciência histórica.",
          },
        ],
      },
    ],
  },
  {
    id: 3,
    title: "Resistência",
    subtitle: "Caminho da Resistência",
    year: "8º ano",
    book: "Um Defeito de Cor",
    color: "unit-green",
    icon: Shield,
    badge: "Guardião da Resistência",
    lessons: [
      {
        id: "3-1",
        title: "Quilombos e liberdade",
        xp: 20,
        questions: [
          {
            type: "multiple",
            prompt: "Os quilombos foram:",
            options: [
              "Espaços de resistência e liberdade",
              "Fazendas coloniais",
              "Escolas religiosas",
              "Locais sem importância histórica",
            ],
            answer: 0,
            explanation: "Os quilombos foram fundamentais na luta contra a escravidão e na preservação de vidas, culturas e estratégias de resistência.",
          },
          {
            type: "multiple",
            prompt: "Uma forma de resistência cultural negra foi:",
            options: [
              "Preservar saberes, cantos, religiosidades e modos de vida",
              "Abandonar toda herança cultural",
              "Apagar memórias coletivas",
              "Negar o pertencimento",
            ],
            answer: 0,
            explanation: "A cultura, a religiosidade e a memória são formas potentes de resistência.",
          },
        ],
      },
      {
        id: "3-2",
        title: "Memória histórica",
        xp: 20,
        questions: [
          {
            type: "multiple",
            prompt: "Estudar a escravidão hoje é importante porque:",
            options: [
              "Ajuda a compreender permanências do racismo no presente",
              "Não dialoga com o Brasil atual",
              "Serve apenas para provas",
              "Não contribui para a cidadania",
            ],
            answer: 0,
            explanation: "A memória histórica ajuda a interpretar desigualdades e a lutar por justiça social no presente.",
          },
          {
            type: "reflection",
            prompt: "Explique por que resistir também é preservar dignidade.",
            minLength: 12,
            explanation: "Resistir é afirmar humanidade, identidade, memória e direito à existência.",
          },
        ],
      },
    ],
  },
  {
    id: 4,
    title: "Consciência",
    subtitle: "Caminho da Consciência",
    year: "9º ano",
    book: "Quarto de Despejo",
    color: "unit-brown",
    icon: Scale,
    badge: "Guardião da Encruzilhada",
    lessons: [
      {
        id: "4-1",
        title: "Literatura e denúncia",
        xp: 20,
        questions: [
          {
            type: "multiple",
            prompt: "A escrita de Carolina Maria de Jesus pode ser lida como:",
            options: [
              "Uma denúncia social sobre pobreza e desigualdade",
              "Um texto sem importância pública",
              "Apenas ficção descolada da realidade",
              "Um diário sem valor histórico",
            ],
            answer: 0,
            explanation: "A escrita de Carolina tornou visíveis experiências, dores e desigualdades frequentemente silenciadas.",
          },
          {
            type: "multiple",
            prompt: "Quando falamos em consciência social, estamos falando de:",
            options: [
              "Compreender relações entre direitos, desigualdades e transformação coletiva",
              "Olhar apenas para a vida individual",
              "Ignorar o território onde vivemos",
              "Separar escola e realidade",
            ],
            answer: 0,
            explanation: "Consciência social envolve leitura crítica do mundo e compromisso com mudanças coletivas.",
          },
        ],
      },
      {
        id: "4-2",
        title: "Transformação social",
        xp: 20,
        questions: [
          {
            type: "multiple",
            prompt: "Combater o racismo no cotidiano escolar exige:",
            options: [
              "Ações concretas, escuta e responsabilidade coletiva",
              "Silêncio",
              "Neutralidade diante da injustiça",
              "Apenas um evento por ano",
            ],
            answer: 0,
            explanation: "O enfrentamento precisa ser contínuo, pedagógico e coletivo.",
          },
          {
            type: "reflection",
            prompt: "Proponha uma ação simples que a escola poderia realizar para promover respeito e justiça.",
            minLength: 12,
            explanation: "Pensar ações concretas aproxima o jogo da transformação da vida real.",
          },
        ],
      },
    ],
  },
];

function getLessonMap() {
  const map = {};
  UNITS.forEach((unit) => {
    unit.lessons.forEach((lesson) => {
      map[lesson.id] = lesson;
    });
  });
  return map;
}

const LESSON_MAP = getLessonMap();

function getInitialState() {
  return {
    hearts: 5,
    xp: 0,
    streak: 0,
    completedLessons: [],
    ranking: [],
  };
}

export default function App() {
  const [game, setGame] = useState(getInitialState());
  const [screen, setScreen] = useState("map");
  const [activeLesson, setActiveLesson] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [written, setWritten] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [teamName, setTeamName] = useState("");
  const [card, setCard] = useState(null);

  const lesson = activeLesson ? LESSON_MAP[activeLesson] : null;
  const question = lesson?.questions?.[questionIndex] ?? null;

  const unlockedUnits = useMemo(() => {
    const completedUnits = UNITS.filter((u) => u.lessons.every((l) => game.completedLessons.includes(l.id))).map((u) => u.id);
    return [1, ...completedUnits.map((id) => id + 1)].filter((v, i, a) => a.indexOf(v) === i);
  }, [game.completedLessons]);

  function isLessonUnlocked(unitId, lessonId, lessonPosition) {
    if (!unlockedUnits.includes(unitId)) return false;
    if (lessonPosition === 0) return true;
    const unit = UNITS.find((u) => u.id === unitId);
    return game.completedLessons.includes(unit.lessons[lessonPosition - 1].id);
  }

  function openLesson(lessonId) {
    setActiveLesson(lessonId);
    setQuestionIndex(0);
    setSelected(null);
    setWritten("");
    setFeedback(null);
    setScreen("lesson");
  }

  function openCard() {
    const picked = SURPRISE_CARDS[Math.floor(Math.random() * SURPRISE_CARDS.length)];
    setCard(picked);
  }

  function submitAnswer() {
    if (!question) return;

    if (question.type === "multiple") {
      if (selected === null) return;
      const correct = selected === question.answer;
      if (correct) {
        setGame((prev) => ({ ...prev, xp: prev.xp + 10, streak: prev.streak + 1 }));
      } else {
        setGame((prev) => ({ ...prev, hearts: Math.max(0, prev.hearts - 1), streak: 0 }));
      }
      setFeedback({
        correct,
        text: question.explanation,
      });
      return;
    }

    if ((written || "").trim().length < (question.minLength || 1)) return;
    setGame((prev) => ({ ...prev, xp: prev.xp + 10, streak: prev.streak + 1 }));
    setFeedback({
      correct: true,
      text: question.explanation,
    });
  }

  function nextQuestion() {
    setSelected(null);
    setWritten("");
    setFeedback(null);

    if (questionIndex < lesson.questions.length - 1) {
      setQuestionIndex((prev) => prev + 1);
      return;
    }

    if (!game.completedLessons.includes(lesson.id)) {
      setGame((prev) => ({
        ...prev,
        xp: prev.xp + lesson.xp,
        completedLessons: [...prev.completedLessons, lesson.id],
      }));
    }

    setScreen("result");
  }

  function finishLesson() {
    setScreen("map");
    setActiveLesson(null);
    setQuestionIndex(0);
    setFeedback(null);
  }

  function saveRanking() {
    const name = teamName.trim() || "Equipe sem nome";
    const entry = { name, xp: game.xp };
    setGame((prev) => {
      const ranking = [...prev.ranking, entry].sort((a, b) => b.xp - a.xp).slice(0, 10);
      return { ...prev, ranking };
    });
  }

  function resetGame() {
    setGame(getInitialState());
    setScreen("map");
    setActiveLesson(null);
    setQuestionIndex(0);
    setSelected(null);
    setWritten("");
    setFeedback(null);
    setCard(null);
    setTeamName("");
  }

  const completedUnitsCount = UNITS.filter((u) => u.lessons.every((l) => game.completedLessons.includes(l.id))).length;
  const allDone = completedUnitsCount === UNITS.length;

  return (
    <div className="app-shell">
      <div className="topbar">
        <div className="brand">
          <Sparkles size={18} />
          <span>Brincar na Encruzilhada</span>
        </div>
        <div className="status-group">
          <div className="status-pill hearts"><Heart size={16} fill="currentColor" /> {game.hearts}</div>
          <div className="status-pill xp"><Star size={16} fill="currentColor" /> {game.xp} XP</div>
          <div className="status-pill streak"><Trophy size={16} /> {game.streak} sequência</div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {screen === "map" && (
          <motion.div
            key="map"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            className="page-grid"
          >
            <section className="main-card hero-card">
              <div className="hero-header">
                <div>
                  <div className="eyebrow">Duolingo + ancestralidade</div>
                  <h1>Aprenda por trilhas, lições e conquistas.</h1>
                  <p>
                    Um app gamificado com literatura negra, protagonismo negro, religiosidades
                    afro-brasileiras, cartas-surpresa, corações, XP e ranking por equipe.
                  </p>
                </div>
                <button className="btn secondary" onClick={openCard}>
                  <ScrollText size={18} /> Carta-surpresa
                </button>
              </div>

              <div className="path-wrap">
                {UNITS.map((unit) => {
                  const Icon = unit.icon;
                  const unitDone = unit.lessons.every((l) => game.completedLessons.includes(l.id));
                  const unitLocked = !unlockedUnits.includes(unit.id);

                  return (
                    <div key={unit.id} className={`unit-block ${unit.color}`}>
                      <div className="unit-title-row">
                        <div className="unit-title-left">
                          <div className="unit-icon"><Icon size={22} /></div>
                          <div>
                            <div className="unit-overline">{unit.year} • {unit.book}</div>
                            <h2>{unit.subtitle}</h2>
                          </div>
                        </div>
                        {unitDone ? (
                          <span className="mini done"><CheckCircle2 size={14} /> concluída</span>
                        ) : unitLocked ? (
                          <span className="mini locked"><Lock size={14} /> bloqueada</span>
                        ) : (
                          <span className="mini open"><ChevronRight size={14} /> disponível</span>
                        )}
                      </div>

                      <div className="lesson-row">
                        {unit.lessons.map((lsn, idx) => {
                          const done = game.completedLessons.includes(lsn.id);
                          const unlocked = isLessonUnlocked(unit.id, lsn.id, idx);
                          return (
                            <button
                              key={lsn.id}
                              className={`lesson-node ${done ? "done" : unlocked ? "open" : "locked"}`}
                              disabled={!unlocked}
                              onClick={() => openLesson(lsn.id)}
                            >
                              {done ? <CheckCircle2 size={22} /> : unlocked ? <Star size={22} /> : <Lock size={20} />}
                              <span>{lsn.title}</span>
                              <small>{lsn.xp} XP</small>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <aside className="side-column">
              <div className="panel-card">
                <div className="panel-title">Progresso</div>
                <div className="metric-grid">
                  <div className="metric-box">
                    <strong>{completedUnitsCount}/4</strong>
                    <span>unidades</span>
                  </div>
                  <div className="metric-box">
                    <strong>{game.completedLessons.length}</strong>
                    <span>lições</span>
                  </div>
                </div>
                {allDone && <div className="celebration">🏆 Você concluiu toda a trilha.</div>}
              </div>

              <div className="panel-card">
                <div className="panel-title">Equipe / ranking</div>
                <input
                  className="text-input"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Digite o nome da equipe"
                />
                <div className="button-row">
                  <button className="btn" onClick={saveRanking}>Salvar ranking</button>
                  <button className="btn ghost" onClick={resetGame}>Reiniciar</button>
                </div>
                <div className="ranking-list">
                  {game.ranking.length === 0 ? (
                    <div className="empty-note">Nenhuma equipe salva ainda.</div>
                  ) : (
                    game.ranking.map((item, index) => (
                      <div key={`${item.name}-${index}`} className="ranking-item">
                        <span>{index + 1}. {item.name}</span>
                        <strong>{item.xp} XP</strong>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {card && (
                <div className="panel-card card-highlight">
                  <div className="panel-title">{card.category}</div>
                  <p>{card.text}</p>
                  <button className="btn secondary" onClick={openCard}>Nova carta</button>
                </div>
              )}
            </aside>
          </motion.div>
        )}

        {screen === "lesson" && lesson && question && (
          <motion.div
            key="lesson"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            className="lesson-page"
          >
            <div className="lesson-header">
              <button className="btn ghost" onClick={() => setScreen("map")}><Home size={16} /> trilha</button>
              <div className="progress-line">
                <div
                  className="progress-fill"
                  style={{ width: `${((questionIndex + (feedback ? 1 : 0)) / lesson.questions.length) * 100}%` }}
                />
              </div>
              <div className="lesson-xp">{lesson.xp} XP</div>
            </div>

            <div className="lesson-card">
              <div className="lesson-title">{lesson.title}</div>
              <h2>{question.prompt}</h2>

              {question.type === "multiple" && (
                <div className="answers">
                  {question.options.map((option, idx) => {
                    const isSelected = selected === idx;
                    const showState = feedback !== null;
                    const isCorrect = idx === question.answer;
                    return (
                      <button
                        key={option}
                        className={`answer-btn ${
                          showState ? (isCorrect ? "correct" : isSelected ? "wrong" : "") : isSelected ? "selected" : ""
                        }`}
                        disabled={feedback !== null}
                        onClick={() => setSelected(idx)}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              )}

              {question.type === "reflection" && (
                <textarea
                  className="reflection"
                  value={written}
                  onChange={(e) => setWritten(e.target.value)}
                  placeholder="Escreva sua resposta aqui..."
                />
              )}

              {feedback && (
                <div className={`feedback-box ${feedback.correct ? "ok" : "bad"}`}>
                  <div className="feedback-title">
                    {feedback.correct ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                    {feedback.correct ? "Muito bem!" : "Vamos refletir"}
                  </div>
                  <p>{feedback.text}</p>
                </div>
              )}

              <div className="lesson-actions">
                {!feedback ? (
                  <button
                    className="btn"
                    disabled={question.type === "multiple" ? selected === null : written.trim().length < (question.minLength || 1)}
                    onClick={submitAnswer}
                  >
                    Confirmar
                  </button>
                ) : (
                  <button className="btn" onClick={nextQuestion}>
                    {questionIndex === lesson.questions.length - 1 ? "Concluir lição" : "Próxima"}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {screen === "result" && lesson && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            className="result-page"
          >
            <div className="result-card">
              <div className="result-emoji">🎉</div>
              <h2>Lição concluída!</h2>
              <p>Você finalizou <strong>{lesson.title}</strong> e ganhou <strong>{lesson.xp} XP</strong>.</p>
              <div className="result-badges">
                <span className="status-pill xp"><Star size={16} fill="currentColor" /> +{lesson.xp} XP</span>
                <span className="status-pill streak"><Trophy size={16} /> sequência {game.streak}</span>
              </div>
              <button className="btn" onClick={finishLesson}>Voltar para a trilha</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}