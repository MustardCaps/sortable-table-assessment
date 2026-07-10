import styles from "./Footer.module.scss";

import classNames from "classnames";

const copyrightYear = new Date().getFullYear();

export function Footer({ className }: { className?: string }) {
  return (
    <footer className={classNames(styles.footer, className)}>
      <p>Gusto &copy; {copyrightYear}</p>
    </footer>
  );
}
