export function ContestModal({
  open,
  onClose,
  title = "New Contest",
}) {
  if (!open) {
    return null;
  }

  function handleSubmit(event) {
    event.preventDefault();
    // UI-only prototype: no contest creation logic.
    onClose();
  }

  function handleClose() {
    onClose();
  }

  return (
    <div
      className="modal-overlay"
      onClick={handleClose}
    >
      <div
        className="modal"
        onClick={(event) =>
          event.stopPropagation()
        }
      >
        <div className="modal-header">
          <div className="modal-title">{title}</div>

          <button
            type="button"
            className="modal-close"
            onClick={handleClose}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="contest_name">
              Contest name
            </label>

            <input
              id="contest_name"
              type="text"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">
              Description
            </label>

            <textarea
              id="description"
              rows={3}
              required
            />
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="start_time">
                Start time
              </label>

              <input
                id="start_time"
                type="datetime-local"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="end_time">
                End time
              </label>

              <input
                id="end_time"
                type="datetime-local"
                required
              />
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="registration_fee">
                Registration fee (BDT)
              </label>

              <input
                id="registration_fee"
                type="number"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="max_participate">
                Max participants
              </label>

              <input
                id="max_participate"
                type="number"
                min="0"
                required
              />
            </div>
          </div>

          <div className="mt-2 flex gap-2.5">
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn btn-primary"
            >
              Create Contest
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
