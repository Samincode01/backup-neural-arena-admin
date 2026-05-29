export default function PlaceholderPage({
  title,
  subtitle,
}) {
  return (
    <div className="dash-content">
      <div className="dash-header">
        <div>
          <div className="dash-title">{title}</div>
          <div className="dash-sub">
            {subtitle ??
              "UI-only prototype. Data & APIs can be plugged in later."}
          </div>
        </div>
      </div>
    </div>
  );
}

