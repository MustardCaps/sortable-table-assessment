import React from "react";
import classNames from "classnames";
import styles from "./TableMessage.module.css";

export const TableMessageVariant = {
  Empty: "empty",
  Error: "error",
} as const;

type TableMessageVariant =
  (typeof TableMessageVariant)[keyof typeof TableMessageVariant];

interface ITableMessageProps {
  message?: string | null;
  variant?: TableMessageVariant;
}

function TableMessage({
  message = "No results found",
  variant = "empty",
}: ITableMessageProps) {
  return (
    <div
      className={classNames(styles.noData, {
        [styles.errorText]: variant === "error",
      })}
      role={variant === "error" ? "alert" : undefined}
    >
      {message}
    </div>
  );
}

export default TableMessage;
