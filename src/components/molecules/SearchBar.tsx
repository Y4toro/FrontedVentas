import { ButtonSearch } from "../atomics/ButtonPrimary";
import { IconLupa } from "../atomics/Icons";
import { InputSearchBar } from "../atomics/InputFormCustomer";
import { ReferenceLinkA } from "../atomics/LinkA";

export function SearchBar() {
  return (
    <>
      <form role="search">
        <IconLupa />
        <InputSearchBar></InputSearchBar>
        <ButtonSearch></ButtonSearch>
      </form>
    </>
  );
}

export function Navigation() {
  return (
    <>
      <div className="container-fluid">
        <ReferenceLinkA value="Activas" />
        <ReferenceLinkA value="Desactivas" />
      </div>
    </>
  );
}

