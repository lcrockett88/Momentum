type ProgressBarProps = {
  label: string;
  current: number;
  goal: number;
  unit: string;
};

export default function ProgressBar({
  label,
  current,
  goal,
  unit,
}: ProgressBarProps) {
  const percent = Math.min((current / goal) * 100, 100);

  return (
    <div style={{ padding: "12px 20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <strong>{label}</strong>
        <span>
          {current}/{goal}{unit}
        </span>
      </div>

      <div
        style={{
          height: "8px",
          background: "#e8e9e6",
          borderRadius: "8px",
          marginTop: "8px",
        }}
      >
        <div
          style={{
            width: `${percent}%`,
            height: "100%",
            background: "#8fbfb2",
            borderRadius: "8px",
          }}
        />
      </div>
    </div>
  );
}
