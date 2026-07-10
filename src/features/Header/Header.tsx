import classNames from "classnames";
import styles from "./Header.module.css";

const navElements = [
  {
    label: "Engineering",
    relativePath: "#",
  },
  {
    label: "Product",
    relativePath: "#",
  },
  {
    label: "Design",
    relativePath: "#",
  },
];

export function Header({ className }: { className?: string }) {
  return (
    <header className={classNames(styles.header, className)}>
      <nav className={styles.navBar}>
        <a href="/" className={styles.logo}>
          Gusto
        </a>

        <ul className={styles.navLinks}>
          {navElements.map((navElement) => (
            <li key={navElement.label}>
              <a href={navElement.relativePath} className={styles.navLink}>
                {navElement.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
