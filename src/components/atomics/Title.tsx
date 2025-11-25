interface Titulo {
  titulo?: string;
}

export function LabelsForms(props: Titulo) {
  const { titulo } = props;
  return (
    <>
      <label htmlFor="validationServer01" className="form-label">
        {titulo}
      </label>
    </>
  );
}

export function Title(props:Titulo){
  const {titulo}=props
  return(
    <>
    <h1> {titulo}</h1>
    </>
  );
}