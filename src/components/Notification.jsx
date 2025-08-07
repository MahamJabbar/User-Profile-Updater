export default function Notification({ type, message }) {
  const bgColor = type === "success" ? "bg-green-500" : "bg-red-500";
  return (
    <div className={`mb-4 p-3 ${bgColor} text-indigo-900 rounded`}>
      {message}
    </div>
  );
}
