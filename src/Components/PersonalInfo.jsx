import React from "react";
import { TextField } from "@mui/material";

const PersonalInfoStep = ({ formData, handleChange, handleUpload }) => {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Avatar
          sx={{ width: 120, height: 120, mb: 2 }}
          src={formData.profileImage}
          alt={formData.name || "Profile"}
        >
          {/* Show initials if no image is uploaded */}
          {!formData.profileImage && formData.name
            ? formData.name.charAt(0).toUpperCase()
            : !formData.profileImage
            ? "📷"
            : ""}
        </Avatar>

        <Button component="label" variant="outlined" sx={{ mb: 2 }}>
          {formData.profileImage ? "Change Photo" : "Upload Photo"}
          <input type="file" hidden accept="image/*" onChange={handleUpload} />
        </Button>
      </Box>
      <TextField
        fullWidth
        label="Full Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        margin="normal"
        required
      />
      <TextField
        fullWidth
        label="Date of Birth"
        type="date"
        name="dob"
        value={formData.dob}
        onChange={handleChange}
        margin="normal"
        InputLabelProps={{ shrink: true }}
        required
      />
      <Select
        // sx={{ width: "300px" }}
        fullWidth
        value={formData.gender}
        label="Gender"
        name="gender"
        onChange={handleChange}
        margin="normal"
        required
      >
        <MenuItem value={"Male"}>Male</MenuItem>
        <MenuItem value={"Female"}>Female</MenuItem>
        <MenuItem value={"Others"}>Others</MenuItem>
      </Select>
      <FormControl>
        <FormLabel id="demo-row-radio-buttons-group-label">
          Marital status
        </FormLabel>
        <RadioGroup
          row
          aria-labelledby="demo-row-radio-buttons-group-label"
          name="MaritalStatus"
          value={formData.MaritalStatus}
          label="MaritalStatus"
          onChange={handleChange}
        >
          <FormControlLabel value="Single" control={<Radio />} label="Single" />
          <FormControlLabel
            value="Married"
            control={<Radio />}
            label="Married"
          />
        </RadioGroup>
      </FormControl>
    </>
  );
};

export default PersonalInfoStep;
