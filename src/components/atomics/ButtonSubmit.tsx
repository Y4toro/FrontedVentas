interface ButtonSubmitProps{
  onClick?:()=>void
}

export function ButtonSubmit( props:ButtonSubmitProps){
  const {onClick}=props;  
  return (
      <>
        <button type="button" className="btn btn-primary" onClick={onClick}>
          Primary
        </button>
      </>
    );
}