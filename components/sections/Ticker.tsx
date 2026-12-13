import styles from "./Ticker.module.css";

// Fruit names used in the app's catalogue and market screens.
const fruits = [
  "Afghan Gala Apples",
  "Valencia Oranges",
  "Avocado",
  "Blueberry",
  "Cherry",
  "Dragon fruit",
  "Kiwi",
  "Grapefruit",
  "Apricot",
  "Grapes",
] as const;

export default function Ticker() {
  // The list is rendered twice so the loop can scroll by exactly half its width.
  return (
    <div className={styles.ticker} aria-hidden="true">
      <div className={styles.track}>
        {[0, 1].map((copy) => (
          <ul key={copy} className={styles.list}>
            {fruits.map((fruit) => (
              <li key={fruit} className="mono">
                {fruit}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
