import { InputFormCustomer } from "../atomics/InputFormCustomer.tsx";
import { LabelsForms } from "../atomics/Title.tsx";
import {
  GetDataComponent,
  useFetch,
} from "../../libs/hooks/SubmitDataCustomer.tsx";
import { ColumnCustomer } from "../atomics/Column.tsx";
import type { Cliente, Producto } from "../../types/Cliente.tsx";
import { SeparationDivide } from "../atomics/Separation.tsx";
import { ButtonSubmit } from "../atomics/ButtonSubmit.tsx";

interface ColFormularioClienteProps {
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  inputValue?: string;
}

interface ColButtonSubmitProps {
  onClick?: () => void;
}
export function ColButtonSubmit(props: ColButtonSubmitProps) {
  const { onClick } = props;
  return (
    <>
      <div className="col-12">
        <ButtonSubmit onClick={onClick}></ButtonSubmit>
      </div>
    </>
  );
}
export function ColFormularioCliente(props: ColFormularioClienteProps) {
  const { value, placeholder } = props;
  return (
    <>
      <div className="col-md-4">
        <LabelsForms titulo={value}></LabelsForms>
        <InputFormCustomer holderPlace={placeholder}></InputFormCustomer>
      </div>
      {/* <form className="row g-3">
          <div className="col-md-4">
            <label htmlFor="validationServer01" className="form-label">
              First name
            </label>
            <input
              type="text"
              className="form-control is-valid"
              id="validationServer01"
              value="Mark"
              required
            />
          </div>
          <div className="col-md-4">
            <label htmlFor="validationServer02" className="form-label">
              Last name
            </label>
            <input
              type="text"
              className="form-control is-valid"
              id="validationServer02"
              value="Otto"
              required
            />
            <div className="valid-feedback">Looks good!</div>
          </div>
          <div className="col-md-4">
            <label htmlFor="validationServerUsername" className="form-label">
              Username
            </label>
            <div className="input-group has-validation">
              <span className="input-group-text" id="inputGroupPrepend3">
                @
              </span>
              <input
                type="text"
                className="form-control is-invalid"
                id="validationServerUsername"
                aria-describedby="inputGroupPrepend3 validationServerUsernameFeedback"
                required
              />
              <div
                id="validationServerUsernameFeedback"
                className="invalid-feedback"
              >
                Please choose a username.
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <label htmlFor="validationServer03" className="form-label">
              City
            </label>
            <input
              type="text"
              className="form-control is-invalid"
              id="validationServer03"
              aria-describedby="validationServer03Feedback"
              required
            />
            <div id="validationServer03Feedback" className="invalid-feedback">
              Please provide a valid city.
            </div>
          </div>
          <div className="col-md-3">
            <label htmlFor="validationServer04" className="form-label">
              State
            </label>
            <select
              className="form-select is-invalid"
              id="validationServer04"
              aria-describedby="validationServer04Feedback"
              required
            >
              <option selected disabled value="">
                Choose...
              </option>
              <option>...</option>
            </select>
            <div id="validationServer04Feedback" className="invalid-feedback">
              Please select a valid state.
            </div>
          </div>
          <div className="col-md-3">
            <label htmlFor="validationServer05" className="form-label">
              Zip
            </label>
            <input
              type="text"
              className="form-control is-invalid"
              id="validationServer05"
              aria-describedby="validationServer05Feedback"
              required
            />
            <div id="validationServer05Feedback" className="invalid-feedback">
              Please provide a valid zip.
            </div>
          </div>
          <div className="col-12">
            <div className="form-check">
              <input
                className="form-check-input is-invalid"
                type="checkbox"
                value=""
                id="invalidCheck3"
                aria-describedby="invalidCheck3Feedback"
                required
              />
              <label className="form-check-label" htmlFor="invalidCheck3">
                Agree to terms and conditions
              </label>
              <div id="invalidCheck3Feedback" className="invalid-feedback">
                You must agree before submitting.
              </div>
            </div>
          </div>
          <div className="col-12">
            <button className="btn btn-primary" type="submit">
              Submit form
            </button>
          </div>
        </form> */}
    </>
  );
}

export function CustomerDataTableHeader() {
  return (
    <>
      <div className="row-Customer-Head row align-items-start ">
        <ColumnCustomer cadena="Nombre"></ColumnCustomer>
        <ColumnCustomer cadena="Apellido Paterno"></ColumnCustomer>
        <ColumnCustomer cadena="Apellido Materno"></ColumnCustomer>
        <ColumnCustomer cadena="Carnet de Identidad"></ColumnCustomer>
        <ColumnCustomer cadena="Correo"></ColumnCustomer>
      </div>
    </>
  );
}
export function CustomerDataTableContent() {
  const data = GetDataComponent();
  return (
    <>
      <div>
        {data.map((properties: Cliente, ind) => {
          return (
            <>
              <div className="row-Customer-row row align-items-start">
                <ColumnCustomer cadena={properties.nombre} />
                <ColumnCustomer cadena={properties.apellidoPaterno} />
                <ColumnCustomer cadena={properties.apellidoMaterno} />
                <ColumnCustomer cadena={properties.ci} />
                <ColumnCustomer>
                  {properties.correos.map((da, i) => {
                    return (
                      <ColumnCustomer
                        cadena={da.correoElectronico}
                        key={i + ind + 1}
                      ></ColumnCustomer>
                    );
                  })}
                </ColumnCustomer>
              </div>
              <SeparationDivide />
            </>
          );
        })}
      </div>
    </>
  );
}

export function ColFormularioProduct(props: ColFormularioClienteProps) {
  const { value, placeholder } = props;

  return (
    <>
      <div className="col-md-4">
        <LabelsForms titulo={value}></LabelsForms>
        <InputFormCustomer holderPlace={placeholder}></InputFormCustomer>
      </div>
    </>
  );
}

export function ProductDataTableHeader() {
  return (
    <>
      <div className="row-Customer-Head row align-items-start">
        <ColumnCustomer cadena="Codigo"></ColumnCustomer>
        <ColumnCustomer cadena="Nombre"></ColumnCustomer>
        <ColumnCustomer cadena="Precio"></ColumnCustomer>
        <ColumnCustomer cadena="Caducidad"></ColumnCustomer>
      </div>
    </>
  );
}

export function ProductDataTableContent() {
  const data = useFetch("https://localhost:7035/api/Productos");
  return (
    <>
      <div>
        {data.map((properties: Producto, ind) => {
          return (
            <>
              <div className="row-Customer-row row align-items-start">
                <ColumnCustomer cadena={properties.codigo} />
                <ColumnCustomer cadena={properties.nombre} />
                <ColumnCustomer cadena={properties.precio.toString()} />
                <ColumnCustomer cadena={properties.fechaVencimiento} />
              </div>
              <SeparationDivide />
            </>
          );
        })}
      </div>
    </>
  );
}
