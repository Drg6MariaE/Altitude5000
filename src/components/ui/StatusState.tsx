interface StatusStateProps {
  title: string;
  message: string;
}

export const StatusState = ({ title, message }: StatusStateProps) => {
  return (
    <div className="card" style={{ padding: "1rem" }}>
      <strong>{title}</strong>
      <p className="text-muted" style={{ marginBottom: 0 }}>
        {message}
      </p>
    </div>
  );
};
