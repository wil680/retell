import type { ReactNode, RefObject } from "react";
import { FaXmark } from "react-icons/fa6";
import "./Modal.css";

type ModalProps = {
  ref: RefObject<HTMLDialogElement | null>;
  title: string;
  children?: ReactNode;
  footer: ReactNode;
};

export function Modal({ ref, title, children, footer }: ModalProps) {
  return (
    <dialog ref={ref} className="modal" aria-labelledby="modal-title">
      <header className="modal-header">
        <h2 id="modal-title">{title}</h2>
        <button
          type="button"
          className="modal-close"
          aria-label="Close"
          onClick={() => ref.current?.close()}
        >
          <FaXmark aria-hidden="true" />
        </button>
      </header>
      <div className="modal-body">{children}</div>
      <footer className="modal-footer">{footer}</footer>
    </dialog>
  );
}
