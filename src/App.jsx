import { useEffect, useState } from "react";
import CountdownTimer from "./components/CountdownTimer";
import { THEME_NAMES } from "./themes/themes";
import "./App.css";

const DEFAULT_EVENT_NAME = "Product Launch";
const DEFAULT_THEME = "dark";
const STORAGE_KEY = "countdown-timer-config";

const toDateTimeInputValue = (date) => {
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return localDate.toISOString().slice(0, 16);
};

const getThemeLabel = (themeName) =>
  themeName.charAt(0).toUpperCase() + themeName.slice(1);

const getEmptyTimer = () => ({
  eventName: DEFAULT_EVENT_NAME,
  targetDate: "",
  draftEventName: DEFAULT_EVENT_NAME,
  draftTargetDate: "",
  startDate: "",
});

const getSavedConfig = () => {
  try {
    const savedConfig = localStorage.getItem(STORAGE_KEY);
    return savedConfig ? JSON.parse(savedConfig) : null;
  } catch {
    return null;
  }
};

const getInitialTheme = () => {
  const savedTheme = getSavedConfig()?.theme;
  return THEME_NAMES.includes(savedTheme) ? savedTheme : DEFAULT_THEME;
};

const getInitialTimer = () => {
  const savedTimer = getSavedConfig()?.timer;

  if (!savedTimer) {
    return getEmptyTimer();
  }

  const eventName = savedTimer.eventName || DEFAULT_EVENT_NAME;
  const targetDate = savedTimer.targetDate || "";

  return {
    eventName,
    targetDate,
    draftEventName: savedTimer.draftEventName || eventName,
    draftTargetDate: savedTimer.draftTargetDate || targetDate,
    startDate: savedTimer.startDate || "",
  };
};

const App = () => {
  const [theme, setTheme] = useState(getInitialTheme);
  const [timer, setTimer] = useState(getInitialTimer);

  const minimumTargetDate = toDateTimeInputValue(new Date());

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        theme,
        timer,
      }),
    );
  }, [theme, timer]);

  const handleSetTimer = (event) => {
    event.preventDefault();

    setTimer((currentTimer) => {
      const eventName = currentTimer.draftEventName.trim() || DEFAULT_EVENT_NAME;

      return {
        ...currentTimer,
        eventName,
        targetDate: currentTimer.draftTargetDate,
        draftEventName: eventName,
        startDate: new Date().toISOString(),
      };
    });
  };

  return (
    <main className="app-shell">
      <section className="plugin-config" aria-labelledby="config-title">
      

        <h1 id="config-title" className="config-title">
          Plugin Configuration
        </h1>

        <form className="config-form" onSubmit={handleSetTimer}>
          <div className="config-field">
            <label htmlFor="event-name">Event name</label>
            <input
              id="event-name"
              type="text"
              value={timer.draftEventName}
              onChange={(event) =>
                setTimer((currentTimer) => ({
                  ...currentTimer,
                  draftEventName: event.target.value,
                }))
              }
              placeholder={DEFAULT_EVENT_NAME}
            />
          </div>

          <div className="config-field">
            <label htmlFor="target-date">Target date & time</label>
            <input
              id="target-date"
              type="datetime-local"
              value={timer.draftTargetDate}
              min={minimumTargetDate}
              onChange={(event) =>
                setTimer((currentTimer) => ({
                  ...currentTimer,
                  draftTargetDate: event.target.value,
                }))
              }
              required
            />
          </div>

          <div className="theme-field">
            <span className="field-label">Theme</span>
            <div className="theme-buttons" role="group" aria-label="Theme">
              {THEME_NAMES.map((themeName) => (
                <button
                  key={themeName}
                  type="button"
                  className={`theme-button${theme === themeName ? " is-active" : ""}`}
                  onClick={() => setTheme(themeName)}
                  aria-pressed={theme === themeName}
                >
                  {getThemeLabel(themeName)}
                </button>
              ))}
            </div>
          </div>

          <div className="timer-actions">
            <button className="action-button action-button-primary" type="submit">
              Set Timer
            </button>
          </div>
        </form>
      </section>

      <CountdownTimer
        className="countdown-card"
        targetDate={timer.targetDate}
        eventName={timer.eventName}
        startDate={timer.startDate}
        theme={theme}
        showProgress={Boolean(timer.targetDate)}
      />
    </main>
  );
};

export default App;
