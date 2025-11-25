interface HolderPlace{
  holderPlace?:string
}

export function InputFormCustomer(props:HolderPlace){
  const {holderPlace}=props  
  return (
      <>
        <input
          type="text"
          className="form-control is-valid"
          id="validationServer01"
          required
          placeholder={holderPlace}
        />
      </>
    );
}

export function InputSearchBar(){
  return (
    <>
    <input type="text" />
    </>
  );
}