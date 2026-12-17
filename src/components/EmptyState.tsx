interface Props {
  title: string;
  message: string;
  action?: { label: string; onClick: () => void };
}

export default function EmptyState({ title, message, action }: Props) {
  return (
    <div className="state">
      <h2>{title}</h2>
      <p>{message}</p>
      {action && (
        <button type="button" className="btn btn--secondary" onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </div>
  );
}
