import Button from "../Button/Button";
import styles from "./NotFoundMessage.module.css";

const NotFoundMessage = ({ title, buttonText, onBack }) => {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{title}</h2>

      <Button onClick={onBack}>{buttonText}</Button>
    </div>
  );
};

export default NotFoundMessage;
