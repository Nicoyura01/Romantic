import React from "react";

const BotonSi = ({ onClick, texto }) => {
  return (
    <button className="btn-si" onClick={onClick}>
      {texto}
    </button>
  );
};

export default BotonSi;
