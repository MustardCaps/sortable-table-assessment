import React from "react";
import styles from "./TableNoData.module.css";

interface TableNoDataProps {
  message?: string;
}

function TableNoData({ message = "No results found" }: TableNoDataProps) {
  return <div className={styles.noData}>{message}</div>;
}

export default TableNoData;
