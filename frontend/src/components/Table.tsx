import type { ReactNode } from "react";
import "./Table.css";

export function Table({ children }: { children: ReactNode }) {
  return (
    <div className="table">
      <table>{children}</table>
    </div>
  );
}
