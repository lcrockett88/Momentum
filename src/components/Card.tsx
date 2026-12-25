type Props = {
  children: React.ReactNode;
};

export default function Card({ children }: Props) {
  return (
    <section className="card">
      {children}
    </section>
  );
}
