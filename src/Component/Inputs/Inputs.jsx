const Inputs = ({ register, name, label, error, type = "text" }) => {
  return (
    <div className="input-group">
      {label && <label>{label}</label>}
      <input {...register(name)} type={type} className={error ? "error-border" : ""} />
      {error && <span className="error-msg">{error.message}</span>}
    </div>
  );
};
export default Inputs;