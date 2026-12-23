export default function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="loading-state" role="status">
      <span className="spinner" />
      <p>{label}</p>
    </div>
  );
}
