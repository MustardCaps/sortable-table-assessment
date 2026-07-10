import { Header } from "../Header/Header";
import { Footer } from "../Footer/Footer";

import styles from "./RootLayout.module.css";

export function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.root}>
      <Header className={styles.header} />
      <main className={styles.main}>{children}</main>
      <Footer className={styles.footer} />
    </div>
  );
}
