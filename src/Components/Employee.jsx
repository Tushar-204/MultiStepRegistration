import React from "react";
import { TextField } from "@mui/material";

const EmployeeInfoStep = ({ formData, handleChange }) => {
  return (
    <>
      <TextField
        fullWidth
        label="Job Title"
        name="jobTitle"
        value={formData.jobTitle}
        onChange={handleChange}
        margin="normal"
        required
        helperText="Your current job title or position"
      />
      <TextField
        fullWidth
        label="Company"
        name="company"
        value={formData.company}
        onChange={handleChange}
        margin="normal"
        required
        helperText="Name of your current employer"
      />
    </>
  );
};

export default EmployeeInfoStep;
