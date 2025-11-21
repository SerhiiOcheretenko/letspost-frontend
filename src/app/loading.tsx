import { container, spinner, text } from './loading.css';

export default function Loading() {
  return (
    <div className={container}>
      <div className={spinner} />
      <p className={text}>Loading...</p>
    </div>
  );
}
