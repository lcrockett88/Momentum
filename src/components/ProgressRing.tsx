type Props = {
  value: number;
};

export default function ProgressRing({ value }: Props) {
  return (
    <div className="circle">
      {value}%
    </div>
  );
}
