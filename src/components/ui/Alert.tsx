interface AlertProps {
  type: "success" | "error";
  message: string;
}

function Alert({ type, message }: AlertProps) {
  const styles =
    type === "success"
      ? "bg-green-100 text-green-800"
      : "bg-red-100 text-red-800";

  return <div className={`mb-4 rounded-lg p-3 ${styles}`}>{message}</div>;
}

export default Alert;