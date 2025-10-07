import React from "react";
import { TextField } from "@mui/material";

const ContactInfoStep = ({ formData, handleChange }) => {
  return (
    <>
      <TextField
        fullWidth
        label="Phone"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        margin="normal"
        required
        type="tel"
        helperText="Enter your phone number"
      />
      <TextField
        fullWidth
        label="Email"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        margin="normal"
        required
        helperText="Enter your email address"
      />
    </>
  );
};

export default ContactInfoStep;
