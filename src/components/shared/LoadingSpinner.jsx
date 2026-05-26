export default function LoadingSpinner({ text = 'Loading...' }) {
  return (
    <div className="spinner">
      <div className="spinner-ring" />
      <span className="spinner-text">{text}</span>
    </div>
  );
}
