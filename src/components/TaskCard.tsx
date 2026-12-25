type Props = {
  title: string;
  subtitle: string;
  done: boolean;
  onClick: () => void;
};

export default function TaskCard({
  title,
  subtitle,
  done,
  onClick,
}: Props) {

  return (
    <div
      className={
        done
          ? "task completed"
          : "task"
      }
      onClick={onClick}
    >

      <strong>
        {done ? "✓ " : "○ "}
        {title}
      </strong>

      <small>
        {subtitle}
      </small>

    </div>
  );
}
