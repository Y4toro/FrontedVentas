import type { ReactNode } from "react";

interface PropsCustomer{
    cadena?:string
    children?:ReactNode
}

export function ColumnCustomer(props:PropsCustomer){
    const {cadena,children}=props
    return (
      <>
        <div className="col">{cadena} {children}</div>
      </>
    );
}