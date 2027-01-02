import type { ReactNode } from "react";
import "./Table.css";

type TableProps = {
  clickable?: boolean;
  children: ReactNode;
};

export function Table({ clickable = false, children }: TableProps) {
  return (
    <div className={clickable ? "table table-clickable" : "table"}>
      <table>{children}</table>
    </div>
  );
}
