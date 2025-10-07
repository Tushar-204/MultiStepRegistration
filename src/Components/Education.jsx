import React from "react";
import { TextField } from "@mui/material";

const EducationInfoStep = ({ formData, handleChange }) => {
  return (
    <>
      <TextField
        fullWidth
        label="Degree"
        name="degree"
        value={formData.degree}
        onChange={handleChange}
        margin="normal"
        required
        helperText="E.g., Bachelor's, Master's, PhD"
      />
      <TextField
        fullWidth
        label="College"
        name="college"
        value={formData.college}
        onChange={handleChange}
        margin="normal"
        required
        helperText="Name of your college or university"
      />
    </>
  );
};

export default EducationInfoStep;
