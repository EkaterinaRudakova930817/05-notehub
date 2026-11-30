import css from "./ErrorMessage.module.css";

export default function ErrorMessage() {
  return (
    <p className={css.message} role="alert">
      Something went wrong. Please try again later.
    </p>
  );
}
