import React from "react";
import { TextField } from "@mui/material";

const FamilyInfoStep = ({ formData, handleChange }) => {
  return (
    <>
      <TextField
        fullWidth
        // label="Family Members"
        name="familyMembers"
        value={formData.familyMembers}
        onChange={handleChange}
        margin="normal"
        required
        multiline
        rows={3}
        helperText="Please list family members or number of family members"
      />
    </>
  );
};

export default FamilyInfoStep;
