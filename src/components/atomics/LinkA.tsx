interface LinkAProps{
    value?:string
}


export function ReferenceLinkA(props:LinkAProps){
    const {value}=props
    return (
        <>
        <a href="#" className="navbar-brand">{value}</a>
        </>
    );
}