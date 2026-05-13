import React from "react";

const DataFile = () => {
  const qparams = new URLSearchParams(window.location.search);
  const name = qparams.get("name");
  const age = qparams.get("age");

  const data = {
    companyName: "Tech Solutions",
    address: "123 Tech Street, Silicon Valley, CA",
    contactEmail: "tech234@gmail.com",
  };

  return (
    <div style={{ padding: 16 }}>
      <p>This is Data File Page</p>

      <p>Name is: {name}</p>
      <p>Age is: {age}</p>

      <h2>Data from URL Query Parameters</h2>

      <p>
        <strong>Company Name:</strong> {data.companyName}
      </p>
      <p>
        <strong>Address:</strong> {data.address}
      </p>
      <p>
        <strong>Contact Email:</strong> {data.contactEmail}
      </p>
    </div>
  );
};


export default DataFile;
   const NavigateButtons = () =>{
    const navigate = useNavigate();
    return{
      <div>
      <button>
      </button>
    }
   }