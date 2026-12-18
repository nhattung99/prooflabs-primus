import { useRef } from "react";

export function ConfirmAction({label, message, onConfirm, compact=false, children}:{
  label:string; message:string; onConfirm:()=>void; compact?:boolean; children:React.ReactNode
}) {
  const ref=useRef<HTMLDialogElement>(null);
  return <>
    <button type="button" className={compact?"icon-button delete-history":"button secondary"}
      aria-label={label} title={label} onClick={()=>ref.current?.showModal()}>{children}</button>
    <dialog ref={ref} aria-label={label} className="confirm-action">
      <h3>{label}</h3>
      <p>{message}</p>
      <div>
        <button type="button" className="button secondary" onClick={()=>ref.current?.close()}>Cancel</button>
        <button type="button" className="button primary" onClick={()=>{ref.current?.close();onConfirm()}}>Confirm</button>
      </div>
    </dialog>
  </>;
}
