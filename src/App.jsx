import React, { useState, useEffect, useRef, useCallback } from 'react';
import { audioManager } from './utils/audio';
import {
  Zap, Heart, DollarSign, Award, TrendingUp, Users, Code,
  Coffee, Clock, Target, Volume2, VolumeX, MapPin, Sparkles,
  History, ChevronRight, AlertTriangle
} from 'lucide-react';
import { SCENARIOS, RANDOM_EVENTS, INTRO_SLIDES } from './data/scenarios';

// ── Image imports ──────────────────────────────────────────────────────────
import imgIntro       from './assets/images/intro_hanoi_pixel_1769443243981.png';
import imgWeek1       from './assets/images/week_01_startup_room_1769443371074.png';
import imgWeek2       from './assets/images/week_02_tech_choice_cafe_1769443391792.png';
import imgWeek3       from './assets/images/week_03_customer_call_street_1769443417094.png';
import imgWeek4       from './assets/images/week_04_health_warning_store_1769443440664.png';
import imgWeek5       from './assets/images/week_05_freelance_cafe_1769443477098.png';
import imgWeek6       from './assets/images/week_06_mvp_launch_rooftop_1769443497140.png';
import imgWeek7       from './assets/images/week_07_competitor_shadow_1769443518370.png';
import imgWeek8       from './assets/images/week_08_revenue_bug_traffic_1769443543621.png';
import imgWeek9       from './assets/images/week_09_scaling_wires_1769443576109.png';
import imgWeek10      from './assets/images/week_10_burnout_bedroom_1769443597553.png';
import imgWeek11      from './assets/images/week_11_pitch_meeting_1769443618890.png';
import imgWeek12      from './assets/images/week_12_final_bridge_1769443643035.png';
import imgFailure     from './assets/images/ending_failure_rain_1769443674765.png';
import imgSuccess     from './assets/images/ending_success_bia_hoi_1769443701767.png';
import imgIntroMeeting from './assets/images/intro_flashback_meeting_1770034868779.png';
import imgIntroBond   from './assets/images/intro_flashback_bond_1770035242676.png';
import imgIntroStress from './assets/images/intro_flashback_stress.png';

const GAME_IMAGES = {
  intro: imgIntro, introMeeting: imgIntroMeeting,
  introBond: imgIntroBond, introStress: imgIntroStress,
  week1: imgWeek1, week2: imgWeek2, week3: imgWeek3, week4: imgWeek4,
  week5: imgWeek5, week6: imgWeek6, week7: imgWeek7, week8: imgWeek8,
  week9: imgWeek9, week10: imgWeek10, week11: imgWeek11, week12: imgWeek12,
  failure: imgFailure, success: imgSuccess
};

// ── Save/Load helpers ──────────────────────────────────────────────────────
const SAVE_KEY = 'startup_hanoi_save_v2';

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function writeSave(data) {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(data)); } catch { /* storage full */ }
}

function clearSave() {
  try { localStorage.removeItem(SAVE_KEY); } catch { /* ok */ }
}

// ── Initial state factory ─────────────────────────────────────────────────
function initialState() {
  return {
    gameState: 'cinematic',
    currentIntroSlide: 0,
    currentWeek: 0,
    stats: { money: 5000, health: 100, energy: 100, ethics: 100 },
    product: { completion: 0, quality: 0 },
    customers: { count: 0, satisfaction: 50, revenue: 0 },
    showingResult: false,
    lastImpact: null,
    lastChoiceText: '',
    lastFlavorText: '',
    randomEvent: null,
    decisionHistory: [],
    showHistory: false,
    isMuted: false,
    flashStats: {},
  };
}

// ── Main component ────────────────────────────────────────────────────────
const StartupGame = () => {
  const [s, setS] = useState(() => {
    const saved = loadSave();
    return saved || initialState();
  });

  // Destructure for readability
  const {
    gameState, currentIntroSlide, currentWeek, stats, product,
    customers, showingResult, lastImpact, lastChoiceText, lastFlavorText,
    randomEvent, decisionHistory, showHistory, isMuted, flashStats
  } = s;

  const update = useCallback((patch) => setS(prev => ({ ...prev, ...patch })), []);

  // Persist on state change
  useEffect(() => {
    if (gameState !== 'cinematic' && gameState !== 'intro') {
      writeSave(s);
    }
  }, [s]);

  // ── Audio init ────────────────────────────────────────────────────────
  useEffect(() => {
    const handle = () => {
      try { audioManager.init(); } catch (e) { /* ok */ }
      window.removeEventListener('click', handle);
    };
    window.addEventListener('click', handle);
    return () => window.removeEventListener('click', handle);
  }, []);

  // ── Game over check ───────────────────────────────────────────────────
  useEffect(() => {
    if (gameState === 'playing' && (stats.money <= 0 || stats.health <= 0)) {
      update({ gameState: 'gameOver' });
    }
  }, [stats, gameState]);

  // ── Audio for state transitions ───────────────────────────────────────
  useEffect(() => {
    if (gameState === 'gameOver') {
      try { audioManager.stopBGM(); audioManager.playFailure(); } catch { /* ok */ }
    } else if (gameState === 'ending') {
      try {
        audioManager.stopBGM();
        const sc = calculateSuccess();
        sc.total >= 50 ? audioManager.playSuccess() : audioManager.playFailure();
      } catch { /* ok */ }
    }
  }, [gameState]);

  // ── Helpers ────────────────────────────────────────────────────────────
  const toggleSound = () => {
    try { const m = audioManager.toggleMute(); update({ isMuted: m }); } catch { /* ok */ }
  };

  const playClick = () => { try { audioManager.playClick(); } catch { /* ok */ } };
  const playHover = () => { try { audioManager.playHover(); } catch { /* ok */ } };

  const rollRandomEvent = () => {
    if (Math.random() < 0.25) {
      return RANDOM_EVENTS[Math.floor(Math.random() * RANDOM_EVENTS.length)];
    }
    return null;
  };

  const calculateSuccess = () => {
    const financialScore  = Math.min(100, (stats.money / 5000) * 100);
    const productScore    = (product.completion * 0.6) + (product.quality * 0.4);
    const customerScore   = Math.min(100, (customers.count * 10) + (customers.satisfaction * 0.3) + (customers.revenue / 100));
    const wellbeingScore  = (stats.health * 0.4) + (stats.energy * 0.3) + (stats.ethics * 0.3);
    const total           = (financialScore * 0.25) + (productScore * 0.3) + (customerScore * 0.25) + (wellbeingScore * 0.2);
    return {
      total: Math.round(total),
      financial: Math.round(financialScore),
      product: Math.round(productScore),
      customer: Math.round(customerScore),
      wellbeing: Math.round(wellbeingScore)
    };
  };

  // ── Navigation ─────────────────────────────────────────────────────────
  const startGame = () => {
    playClick();
    audioManager.startBGM();
    update({ gameState: 'tutorial' });
  };

  const startPlaying = () => {
    playClick();
    const event = rollRandomEvent();
    update({ gameState: 'playing', currentWeek: 0, randomEvent: event });
  };

  const nextIntroSlide = () => {
    playClick();
    if (currentIntroSlide < INTRO_SLIDES.length - 1) {
      update({ currentIntroSlide: currentIntroSlide + 1 });
    } else {
      update({ gameState: 'intro' });
    }
  };

  const skipIntro = () => {
    playClick();
    update({ gameState: 'intro' });
  };

  // ── Decision ───────────────────────────────────────────────────────────
  const makeDecision = (choice) => {
    playClick();
    const { impact, text: choiceText, flavor } = choice;

    // Apply random event impact if active
    const evImpact = randomEvent ? randomEvent.impact : {};

    const newStats = {
      money:  Math.max(0, stats.money  + (impact.money  || 0) + (evImpact.money  || 0)),
      health: Math.max(0, Math.min(100, stats.health + (impact.health || 0) + (evImpact.health || 0))),
      energy: Math.max(0, Math.min(100, stats.energy + (impact.energy || 0) + (evImpact.energy || 0))),
      ethics: Math.max(0, Math.min(100, stats.ethics + (impact.ethics || 0) + (evImpact.ethics || 0))),
    };

    const newProduct = {
      completion: Math.max(0, Math.min(100, product.completion + (impact.productProgress || 0))),
      quality:    Math.max(0, Math.min(100, product.quality    + (impact.quality         || 0))),
    };

    const custDelta = impact.customers || 0;
    const satDelta  = impact.satisfaction || 0;
    const newCount  = Math.max(0, customers.count + custDelta + (evImpact.customers || 0));
    const newCustomers = {
      count:        newCount,
      satisfaction: Math.max(0, Math.min(100, customers.satisfaction + satDelta + (evImpact.satisfaction || 0))),
      revenue:      newCount * 300,
    };

    // Flash changed stats
    const flash = {};
    if (impact.money !== 0) flash.money = true;
    if (impact.health !== 0) flash.health = true;
    if (impact.energy !== 0) flash.energy = true;
    if (impact.ethics !== 0) flash.ethics = true;

    const newHistory = [
      ...decisionHistory,
      { week: currentWeek + 1, choice: choiceText }
    ];

    update({
      stats: newStats,
      product: newProduct,
      customers: newCustomers,
      lastImpact: impact,
      lastChoiceText: choiceText,
      lastFlavorText: flavor || '',
      showingResult: true,
      decisionHistory: newHistory,
      flashStats: flash,
    });

    // Clear flash after animation
    setTimeout(() => update({ flashStats: {} }), 600);
  };

  const nextWeek = () => {
    playClick();
    if (currentWeek >= 11) {
      update({ showingResult: false, gameState: 'ending' });
    } else {
      const event = rollRandomEvent();
      update({ showingResult: false, currentWeek: currentWeek + 1, randomEvent: event });
    }
  };

  const playAgain = () => {
    playClick();
    clearSave();
    setS(initialState());
  };

  // ── Render: Cinematic ─────────────────────────────────────────────────
  const renderCinematic = () => {
    const slide = INTRO_SLIDES[currentIntroSlide];
    const imgSrc = GAME_IMAGES[slide.image];
    return (
      <div className="screen cinematic-screen">
        <div
          className="cinematic-bg"
          style={{ backgroundImage: `url(${imgSrc})` }}
        />
        <div className="cinematic-content">
          <div className="cinematic-text-box">
            <p className="cinematic-text">{slide.text}</p>
          </div>
          <div className="cinematic-nav">
            <button className="cta-button secondary" onClick={skipIntro}>
              SKIP
            </button>
            <div className="cinematic-dots">
              {INTRO_SLIDES.map((_, i) => (
                <div
                  key={i}
                  className={`cinematic-dot ${i === currentIntroSlide ? 'active' : ''}`}
                />
              ))}
            </div>
            <button className="cta-button" onClick={nextIntroSlide}>
              {currentIntroSlide < INTRO_SLIDES.length - 1 ? 'TIẾP >>' : 'BẮT ĐẦU >>'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ── Render: Intro ─────────────────────────────────────────────────────
  const renderIntro = () => (
    <div className="screen intro-screen">
      <div className="glitch-container">
        <h1 className="game-title glitch" data-text="LAYOFF → STARTUP">LAYOFF → STARTUP</h1>
      </div>
      <p className="tagline">Hành Trình 12 Tuần Của Một Developer Hà Nội</p>
      <p className="intro-text">
        Bạn vừa bị lay off. $5,000 tiết kiệm, một ý tưởng startup,<br />
        và 12 tuần để chứng minh bản thân.
      </p>
      <div className="warning-box">
        <AlertTriangle size={20} style={{ flexShrink: 0 }} />
        <span>Mỗi quyết định ảnh hưởng đến Money, Health, Energy và Ethics. Chú ý kỹ trước khi chọn.</span>
      </div>
      {loadSave() && (
        <button className="cta-button secondary" onClick={() => update({ gameState: 'playing' })}>
          <History size={16} /> Tiếp tục game đã lưu
        </button>
      )}
      <button className="cta-button" onClick={startGame}>
        <Code size={18} />
        BẮT ĐẦU HÀNH TRÌNH
      </button>
    </div>
  );

  // ── Render: Tutorial ──────────────────────────────────────────────────
  const renderTutorial = () => (
    <div className="screen tutorial-screen">
      <h2 className="section-title">// Hướng Dẫn Sinh Tồn</h2>
      <div className="tutorial-grid">
        {[
          { icon: <DollarSign className="stat-icon money" />, name: 'Money', desc: 'Tiền để sống và phát triển sản phẩm. $0 = Game Over!' },
          { icon: <Heart className="stat-icon health" />,     name: 'Health', desc: 'Sức khoẻ thể chất. 0% = Burnout = Game Over!' },
          { icon: <Zap className="stat-icon energy" />,       name: 'Energy', desc: 'Năng lượng tinh thần. Ảnh hưởng hiệu suất làm việc.' },
          { icon: <Award className="stat-icon ethics" />,     name: 'Ethics', desc: 'Đạo đức nghề nghiệp. Quyết định uy tín dài hạn.' },
        ].map(({ icon, name, desc }) => (
          <div key={name} className="stat-card">
            {icon}
            <h3>{name}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </div>
      <div className="tutorial-info">
        <h3>Mục tiêu 12 tuần:</h3>
        <ul>
          <li>Sống sót qua 12 tuần</li>
          <li>Xây dựng và launch sản phẩm</li>
          <li>Có khách hàng trả tiền</li>
          <li>Success Rate &gt; 30% để thắng</li>
        </ul>
      </div>
      <button className="cta-button" onClick={startPlaying}>
        <TrendingUp size={18} />
        BẮT ĐẦU TUẦN 1
      </button>
    </div>
  );

  // ── Render: Playing ───────────────────────────────────────────────────
  const renderPlaying = () => {
    const scenario = SCENARIOS[currentWeek];
    if (!scenario) return null;
    const currentImage = GAME_IMAGES[`week${currentWeek + 1}`];

    if (showingResult) return renderResult();

    return (
      <div className="screen playing-screen">
        {/* Header */}
        <div className="game-header">
          <div className="week-display">
            <Clock size={18} />
            <span>TUẦN {currentWeek + 1} / 12</span>
          </div>
          <div className="stats-bar">
            {[
              { key: 'money',  icon: <DollarSign size={15} />, val: `$${stats.money}`,     cls: 'money' },
              { key: 'health', icon: <Heart size={15} />,       val: `${stats.health}%`,    cls: 'health' },
              { key: 'energy', icon: <Zap size={15} />,         val: `${stats.energy}%`,    cls: 'energy' },
              { key: 'ethics', icon: <Award size={15} />,       val: `${stats.ethics}%`,    cls: 'ethics' },
            ].map(({ key, icon, val, cls }) => (
              <div key={key} className={`stat-mini ${flashStats[key] ? 'flashing' : ''}`}>
                {icon}
                <span className={cls}>{val}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <button
              className="history-toggle"
              onClick={() => update({ showHistory: !showHistory })}
            >
              <History size={13} style={{ marginRight: 4 }} />
              Log
            </button>
          </div>
        </div>

        {/* Timeline */}
        <div className="timeline-bar">
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className={`timeline-week ${i < currentWeek ? 'past' : i === currentWeek ? 'current' : 'future'}`}
            >
              {i + 1}
            </div>
          ))}
        </div>

        {/* History panel */}
        {showHistory && decisionHistory.length > 0 && (
          <div className="history-panel">
            {[...decisionHistory].reverse().map((entry, i) => (
              <div key={i} className="history-entry">
                <span className="history-week">W{entry.week}</span>
                <span className="history-choice">{entry.choice}</span>
              </div>
            ))}
          </div>
        )}

        {/* Random event */}
        {randomEvent && (
          <div className="random-event-banner">
            <Sparkles size={18} className="event-icon" />
            <div>
              <div className="event-title">Sự kiện: {randomEvent.title}</div>
              <div className="event-desc">{randomEvent.description}</div>
            </div>
          </div>
        )}

        {/* Progress */}
        <div className="progress-section">
          <div className="progress-item">
            <div className="progress-label">
              <Code size={14} />
              <span>Sản phẩm: {product.completion}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${product.completion}%` }} />
            </div>
          </div>
          <div className="progress-item">
            <div className="progress-label">
              <Target size={14} />
              <span>Chất lượng: {product.quality}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill quality" style={{ width: `${product.quality}%` }} />
            </div>
          </div>
          <div className="progress-item">
            <div className="progress-label">
              <Users size={14} />
              <span>Khách hàng: {customers.count}</span>
              {customers.revenue > 0 && (
                <span style={{ color: 'var(--green)', marginLeft: '0.5rem', fontSize: '0.75rem' }}>
                  (${customers.revenue}/tháng)
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Scenario */}
        <div className="scenario-container">
          <div className="scenario-header">
            <h2 className="scenario-title">{scenario.title}</h2>
            {scenario.location && (
              <div className="location-badge">
                <MapPin size={11} />
                {scenario.location}
              </div>
            )}
          </div>

          {currentImage && (
            <img
              src={currentImage}
              alt={`Tuần ${currentWeek + 1}`}
              className="scene-image"
            />
          )}

          <p className="scenario-description">{scenario.description}</p>

          <div className="choices-grid">
            {scenario.choices.map((choice, index) => (
              <button
                key={index}
                className="choice-button"
                onClick={() => makeDecision(choice)}
                onMouseEnter={playHover}
              >
                <span className="choice-label">{String.fromCharCode(65 + index)}.</span>
                <span className="choice-text">{choice.text}</span>
                <div className="choice-preview">
                  {choice.impact.money  !== 0 && (
                    <span className={choice.impact.money  > 0 ? 'positive' : 'negative'}>
                      💰 {choice.impact.money  > 0 ? '+' : ''}{choice.impact.money}
                    </span>
                  )}
                  {choice.impact.health !== 0 && (
                    <span className={choice.impact.health > 0 ? 'positive' : 'negative'}>
                      ❤️ {choice.impact.health > 0 ? '+' : ''}{choice.impact.health}%
                    </span>
                  )}
                  {choice.impact.energy !== 0 && (
                    <span className={choice.impact.energy > 0 ? 'positive' : 'negative'}>
                      ⚡ {choice.impact.energy > 0 ? '+' : ''}{choice.impact.energy}%
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ── Render: Result ────────────────────────────────────────────────────
  const renderResult = () => {
    const imp = lastImpact;
    const impactItems = [
      imp.money       !== 0         && { icon: <DollarSign size={16} />, val: `${imp.money > 0 ? '+' : ''}${imp.money}`,              pos: imp.money > 0 },
      imp.health      !== 0         && { icon: <Heart size={16} />,       val: `${imp.health > 0 ? '+' : ''}${imp.health}%`,            pos: imp.health > 0 },
      imp.energy      !== 0         && { icon: <Zap size={16} />,         val: `${imp.energy > 0 ? '+' : ''}${imp.energy}%`,            pos: imp.energy > 0 },
      imp.ethics      !== 0         && { icon: <Award size={16} />,       val: `${imp.ethics > 0 ? '+' : ''}${imp.ethics}%`,            pos: imp.ethics > 0 },
      imp.productProgress           && { icon: <Code size={16} />,        val: `+${imp.productProgress}% Sản phẩm`,                     pos: true },
      imp.customers   && imp.customers !== 0 && { icon: <Users size={16} />,       val: `${imp.customers > 0 ? '+' : ''}${imp.customers} KH`,   pos: imp.customers > 0 },
    ].filter(Boolean);

    return (
      <div className="screen result-screen">
        <h2 className="section-title">// Kết quả Tuần {currentWeek + 1}</h2>

        {lastFlavorText && (
          <div className="result-card" style={{ padding: '1rem 1.5rem' }}>
            <p className="flavor-box">{lastFlavorText}</p>
          </div>
        )}

        <div className="result-card">
          <h3>Tác động:</h3>
          <div className="impact-grid">
            {impactItems.map((item, i) => (
              <div key={i} className={`impact-item ${item.pos ? 'positive' : 'negative'}`}>
                {item.icon}
                <span>{item.val}</span>
              </div>
            ))}
          </div>
        </div>

        <button className="cta-button" onClick={nextWeek}>
          <ChevronRight size={18} />
          {currentWeek >= 11 ? 'XEM KẾT QUẢ CUỐI' : `TUẦN ${currentWeek + 2} >>`}
        </button>
      </div>
    );
  };

  // ── Render: Game Over ─────────────────────────────────────────────────
  const renderGameOver = () => (
    <div className="screen gameover-screen">
      <h1 className="gameover-title">GAME OVER</h1>
      <img src={GAME_IMAGES.failure} alt="Game Over" className="scene-image" />
      <div className="gameover-reason">
        {stats.money <= 0 && (
          <p><DollarSign size={24} style={{ display: 'inline', color: 'var(--red)', marginRight: 8 }} />
          Bạn đã cạn tiền! Không thể tiếp tục startup. Phải quay lại tìm việc fulltime.</p>
        )}
        {stats.health <= 0 && (
          <p><Heart size={24} style={{ display: 'inline', color: 'var(--red)', marginRight: 8 }} />
          Sức khoẻ suy kiệt hoàn toàn! Bạn buộc phải nghỉ ngơi. Startup journey tạm dừng.</p>
        )}
      </div>
      <div className="gameover-stats">
        <h3>// Stats khi kết thúc</h3>
        <div className="final-stats">
          <p>💰 Money: ${stats.money}</p>
          <p>❤️ Health: {stats.health}%</p>
          <p>⚡ Energy: {stats.energy}%</p>
          <p>✨ Ethics: {stats.ethics}%</p>
          <p>📦 Sản phẩm: {product.completion}%</p>
          <p>👥 Khách hàng: {customers.count}</p>
          <p>📅 Tuần survive: {currentWeek + 1} / 12</p>
        </div>
      </div>
      <button className="cta-button" onClick={playAgain}>
        <Coffee size={18} />
        THỬ LẠI
      </button>
    </div>
  );

  // ── Render: Ending ────────────────────────────────────────────────────
  const renderEnding = () => {
    const sc = calculateSuccess();
    let level = 'failure', title = 'STARTUP THẤT BẠI', msg = 'Startup không thành công. Bạn học được nhiều bài học quý giá — đó là nền tảng cho lần tiếp theo.';
    let endImg = GAME_IMAGES.failure;

    if (sc.total >= 70) {
      level = 'excellent'; endImg = GAME_IMAGES.success;
      title = 'THÀNH CÔNG RỰC RỠ!';
      msg = 'Startup của bạn khởi đầu vững chắc! Sản phẩm chất lượng, khách hàng hài lòng, và bạn vẫn giữ được sức khoẻ và đạo đức. Cộng đồng startup Hà Nội sẽ nhớ tên bạn.';
    } else if (sc.total >= 50) {
      level = 'success'; endImg = GAME_IMAGES.success;
      title = 'THÀNH CÔNG!';
      msg = 'Bạn vượt qua được thử thách! Startup có khách hàng và tiềm năng. Con đường phía trước vẫn còn dài nhưng bạn đã đặt nền móng tốt.';
    } else if (sc.total >= 30) {
      level = 'limited'; endImg = GAME_IMAGES.success;
      title = 'THÀNH CÔNG GIỚI HẠN';
      msg = 'Bạn đã survive nhưng còn nhiều điều cần cải thiện. Kinh nghiệm này là vô giá — bạn đã làm được điều mà nhiều người chỉ nói.';
    }

    return (
      <div className="screen ending-screen">
        <div className={`ending-badge ${level}`}>
          <h1 className="ending-title">{title}</h1>
          <img src={endImg} alt="Kết thúc" className="scene-image" />
          <div className="success-rate">
            <div className="success-circle">
              <span className="success-number">{sc.total}%</span>
              <span className="success-label">Success Rate</span>
            </div>
          </div>
        </div>

        <p className="ending-message">{msg}</p>

        <div className="score-breakdown">
          <h3>// Phân tích điểm số</h3>
          <div className="breakdown-grid">
            {[
              { label: '💰 Tài chính', val: sc.financial },
              { label: '📦 Sản phẩm', val: sc.product },
              { label: '👥 Khách hàng', val: sc.customer },
              { label: '❤️ Wellbeing', val: sc.wellbeing },
            ].map(({ label, val }) => (
              <div key={label} className="breakdown-item">
                <span className="breakdown-label">{label}</span>
                <div className="breakdown-bar">
                  <div className="breakdown-fill" style={{ width: `${val}%` }} />
                </div>
                <span className="breakdown-value">{val}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="final-stats-summary">
          <h3>// Stats cuối cùng</h3>
          <div className="stats-grid">
            <div className="stat-box"><DollarSign size={16} /> ${stats.money}</div>
            <div className="stat-box"><Heart size={16} /> {stats.health}%</div>
            <div className="stat-box"><Zap size={16} /> {stats.energy}%</div>
            <div className="stat-box"><Award size={16} /> {stats.ethics}%</div>
            <div className="stat-box"><Code size={16} /> Sản phẩm: {product.completion}%</div>
            <div className="stat-box"><Target size={16} /> Chất lượng: {product.quality}%</div>
            <div className="stat-box"><Users size={16} /> {customers.count} khách hàng</div>
            <div className="stat-box"><Coffee size={16} /> ${customers.revenue}/tháng</div>
          </div>
        </div>

        {decisionHistory.length > 0 && (
          <div className="score-breakdown">
            <h3>// Hành trình của bạn</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {decisionHistory.map((entry, i) => (
                <div key={i} className="history-entry" style={{ borderBottom: '1px solid var(--border-faint)', paddingBottom: '0.4rem' }}>
                  <span className="history-week">Tuần {entry.week}</span>
                  <span className="history-choice">{entry.choice}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <button className="cta-button" onClick={playAgain}>
          <Coffee size={18} />
          CHƠI LẠI
        </button>
      </div>
    );
  };

  // ── Root render ────────────────────────────────────────────────────────
  return (
    <div className="game-container-wrapper">
      <button className="mute-button" onClick={toggleSound} aria-label="Toggle sound">
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>

      <div className="game-container">
        {gameState === 'cinematic' && renderCinematic()}
        {gameState === 'intro'     && renderIntro()}
        {gameState === 'tutorial'  && renderTutorial()}
        {gameState === 'playing'   && renderPlaying()}
        {gameState === 'gameOver'  && renderGameOver()}
        {gameState === 'ending'    && renderEnding()}
      </div>
    </div>
  );
};

export default StartupGame;
