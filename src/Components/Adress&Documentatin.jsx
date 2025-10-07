import React from "react";
import { TextField } from "@mui/material";

const AddressDocumentationStep = ({ formData, handleChange }) => {
  return (
    <>
      <TextField
        fullWidth
        label="Address"
        name="address"
        value={formData.address}
        onChange={handleChange}
        margin="normal"
        required
        multiline
        rows={3}
        helperText="Enter your complete address"
      />
      <TextField
        fullWidth
        label="ID Proof (Aadhar/Passport/etc)"
        name="idProof"
        value={formData.idProof}
        onChange={handleChange}
        margin="normal"
        required
        helperText="Enter your ID proof number"
      />
    </>
  );
};

export default AddressDocumentationStep;
