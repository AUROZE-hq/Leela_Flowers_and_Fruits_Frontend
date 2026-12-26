// Phone numbers, handles and email addresses read left to right in any language.
// Without this, an Arabic page shows "+974" as "974+" at the wrong end.
function Ltr({ children }) {
  return <bdi dir="ltr">{children}</bdi>
}

export default Ltr
