import { useMemo, useRef, useState } from "react";
import { useDialogAccessibility } from "../hooks/useDialogAccessibility";

function CommandPalette({ isOpen, onClose, actions, copy }) {
  const dialogRef = useRef(null);
  const searchRef = useRef(null);
  const actionButtonRefs = useRef([]);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const closePalette = () => {
    setQuery("");
    setSelectedIndex(0);
    onClose();
  };

  useDialogAccessibility({
    isOpen,
    onClose: closePalette,
    containerRef: dialogRef,
    initialFocusRef: searchRef,
  });

  const filteredActions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return actions;

    return actions.filter((action) => {
      const searchableText = `${action.label} ${action.description} ${action.id}`.toLowerCase();
      return searchableText.includes(normalizedQuery);
    });
  }, [actions, query]);

  const activeIndex = filteredActions.length
    ? Math.min(selectedIndex, filteredActions.length - 1)
    : 0;

  if (!isOpen) return null;

  const selectAction = (action) => {
    setQuery("");
    setSelectedIndex(0);
    action.onSelect();
  };

  const handleSearchKeyDown = (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (filteredActions.length === 0) return;
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      setSelectedIndex((current) => (
        current + direction + filteredActions.length
      ) % filteredActions.length);
      return;
    }

    if (event.key === "Enter") {
      const selectedAction = filteredActions[activeIndex];
      if (!selectedAction) return;
      event.preventDefault();
      selectAction(selectedAction);
    }
  };

  const handleActionKeyDown = (event, index) => {
    if (
      filteredActions.length === 0 ||
      (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "Home" && event.key !== "End")
    ) {
      return;
    }

    event.preventDefault();
    let nextIndex = index;
    if (event.key === "ArrowDown") nextIndex = (index + 1) % filteredActions.length;
    if (event.key === "ArrowUp") nextIndex = (index - 1 + filteredActions.length) % filteredActions.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = filteredActions.length - 1;

    setSelectedIndex(nextIndex);
    actionButtonRefs.current[nextIndex]?.focus();
  };

  const handleQueryChange = (event) => {
    setQuery(event.target.value);
    setSelectedIndex(0);
  };

  return (
    <div
      className="command-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) closePalette();
      }}
    >
      <div
        className="command-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="command-palette-title"
        ref={dialogRef}
        tabIndex={-1}
      >
        <div className="command-header">
          <div>
            <p className="command-kicker">{copy.kicker}</p>
            <h2 id="command-palette-title">{copy.title}</h2>
          </div>
          <button
            className="command-close"
            type="button"
            onClick={closePalette}
            aria-label={copy.closeLabel}
          >
            ×
          </button>
        </div>

        <div className="command-search">
          <label className="command-search-label" htmlFor="command-search-input">
            {copy.searchLabel}
          </label>
          <input
            ref={searchRef}
            id="command-search-input"
            className="command-search-input"
            type="search"
            value={query}
            onChange={handleQueryChange}
            onKeyDown={handleSearchKeyDown}
            placeholder={copy.searchPlaceholder}
            autoComplete="off"
            spellCheck={false}
          />
        </div>

        <div className="command-list" role="group" aria-label={copy.actionsLabel}>
          {filteredActions.length > 0 ? (
            filteredActions.map((action, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={action.id}
                  ref={(element) => { actionButtonRefs.current[index] = element; }}
                  type="button"
                  className={"command-item" + (isActive ? " is-active" : "")}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => selectAction(action)}
                  onFocus={() => setSelectedIndex(index)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  onKeyDown={(event) => handleActionKeyDown(event, index)}
                >
                  <span className="command-item-label">
                    <strong>{action.label}</strong>
                    <small>{action.description}</small>
                  </span>
                  {action.shortcut ? <kbd>{action.shortcut}</kbd> : null}
                </button>
              );
            })
          ) : (
            <p className="command-empty" role="status" aria-live="polite">
              {copy.noResults}
            </p>
          )}
        </div>

        <p className="command-hint">{copy.hint}</p>
      </div>
    </div>
  );
}

export default CommandPalette;
