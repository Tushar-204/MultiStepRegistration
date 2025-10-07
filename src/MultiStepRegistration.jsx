import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Card,
  CardContent,
  Avatar,
  InputLabel,
  Select,
  MenuItem,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Chip,
} from "@mui/material";
import { Delete as DeleteIcon, Add as AddIcon } from "@mui/icons-material";
import { Country, State } from "country-state-city";
import "react-phone-input-2/lib/style.css";
import PhoneInput from "react-phone-input-2";

const SimpleMultiStepRegistration = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [countrycode, setCountrycode] = useState("in");

  const [formData, setFormData] = useState({
    // Personal Info
    name: "",
    dob: "",
    gender: "",
    profileImage: "",
    MaritalStatus: "",

    wifeName: "",
    husbandName: "",
    children: [],

    // Contact Info
    country: "",
    phone: "",
    email: "",
    state: "",
    city: "",

    // Education Info
    degree: "",
    college: "",

    // Employee Info
    jobTitle: "",
    company: "",

    // Address & Documentation
    address: "",
    idProof: "",
  });

  const [newChild, setNewChild] = useState({
    name: "",
    gender: "",
    age: "",
  });
  // Dynamically create steps
  const steps = [
    "Personal Info",
    ...(formData.MaritalStatus === "Married" ? ["Family Info"] : []),
    "Contact Info",
    "Education Info",
    "Employee Info",
    "Address & Documentation",
    "Review & Submit",
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleChildInputChange = (e) => {
    const { name, value } = e.target;
    setNewChild((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addChild = () => {
    if (newChild.name && newChild.gender && newChild.age) {
      setFormData((prev) => ({
        ...prev,
        children: [
          ...prev.children,
          {
            id: Date.now(),
            ...newChild,
          },
        ],
      }));
      setNewChild({ name: "", gender: "", age: "" });
    }
  };

  const removeChild = (childId) => {
    setFormData((prev) => ({
      ...prev,
      children: prev.children.filter((child) => child.id !== childId),
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData((prev) => ({
          ...prev,
          profileImage: event.target.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const goToNextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const goToPreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = () => {
    console.log("Final Form Data:", formData);
    alert("Registration Completed Successfully! ✅");
    setCurrentStep(1);
    setFormData({
      name: "",
      dob: "",
      gender: "",
      profileImage: "",
      MaritalStatus: "",
      wifeName: "",
      husbandName: "",
      children: [],
      phone: "",
      email: "",
      city: "",
      state: "",
      country: "",
      degree: "",
      college: "",
      jobTitle: "",
      company: "",
      address: "",
      idProof: "",
    });
    setNewChild({ name: "", gender: "", age: "" });
  };

  // --- Step Renderer ---
  const renderStepContent = (stepLabel) => {
    switch (stepLabel) {
      case "Personal Info":
        return (
          <Box>
            <Typography variant="h5" gutterBottom>
              📝 Personal Information
            </Typography>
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
                {!formData.profileImage && formData.name
                  ? formData.name.charAt(0).toUpperCase()
                  : !formData.profileImage
                  ? "📷"
                  : ""}
              </Avatar>
              <Button component="label" variant="outlined" sx={{ mb: 2 }}>
                {formData.profileImage ? "Change Photo" : "Upload Photo"}
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={handleImageUpload}
                />
              </Button>
            </Box>
            <TextField
              fullWidth
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Date of Birth"
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleInputChange}
              margin="normal"
              InputLabelProps={{ shrink: true }}
              required
            />
            <FormControl fullWidth margin="normal">
              <InputLabel>Gender</InputLabel>
              <Select
                name="gender"
                value={formData.gender}
                label="Gender"
                onChange={handleInputChange}
              >
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Female">Female</MenuItem>
              </Select>
            </FormControl>
            <FormControl margin="normal">
              <FormLabel>Marital Status</FormLabel>
              <RadioGroup
                row
                name="MaritalStatus"
                value={formData.MaritalStatus}
                onChange={handleInputChange}
              >
                <FormControlLabel
                  value="Single"
                  control={<Radio />}
                  label="Single"
                />
                <FormControlLabel
                  value="Married"
                  control={<Radio />}
                  label="Married"
                />
              </RadioGroup>
            </FormControl>
          </Box>
        );

      case "Family Info":
        return (
          <Box>
            <Typography variant="h5" gutterBottom>
              👨‍👩‍👧‍👦 Family Information
            </Typography>
            {formData.MaritalStatus === "Married" && (
              <>
                <TextField
                  fullWidth
                  label={
                    formData.gender === "Female" ? "Husband Name" : "Wife Name"
                  }
                  name={
                    formData.gender === "Female" ? "husbandName" : "wifeName"
                  }
                  value={
                    formData.gender === "Female"
                      ? formData.husbandName || ""
                      : formData.wifeName
                  }
                  onChange={handleInputChange}
                  margin="normal"
                  required
                />
                <Card sx={{ mt: 3, mb: 2 }}>
                  <CardContent>
                    <Typography variant="h6" color="primary" gutterBottom>
                      Add Children Information
                    </Typography>
                    <Box
                      sx={{ display: "flex", gap: 2, mb: 2, flexWrap: "wrap" }}
                    >
                      <TextField
                        label="Child Name"
                        name="name"
                        value={newChild.name}
                        onChange={handleChildInputChange}
                        sx={{ flex: 1, minWidth: 200 }}
                      />
                      <FormControl sx={{ minWidth: 120 }}>
                        <InputLabel>Gender</InputLabel>
                        <Select
                          name="gender"
                          value={newChild.gender}
                          label="Gender"
                          onChange={handleChildInputChange}
                        >
                          <MenuItem value="Male">Male</MenuItem>
                          <MenuItem value="Female">Female</MenuItem>
                        </Select>
                      </FormControl>
                      <TextField
                        label="Age"
                        name="age"
                        type="number"
                        value={newChild.age}
                        onChange={handleChildInputChange}
                        sx={{ width: 100 }}
                        inputProps={{ min: 0, max: 100 }}
                      />
                      <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={addChild}
                        disabled={
                          !newChild.name || !newChild.gender || !newChild.age
                        }
                        sx={{ height: 56 }}
                      >
                        Add
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
                {formData.children.length > 0 && (
                  <Card>
                    <CardContent>
                      <Typography variant="h6" color="primary" gutterBottom>
                        Children List ({formData.children.length})
                      </Typography>
                      <List>
                        {formData.children.map((child, index) => (
                          <ListItem
                            key={child.id}
                            sx={{
                              border: "1px solid #e0e0e0",
                              borderRadius: 1,
                              mb: 1,
                              backgroundColor: "#f9f9f9",
                            }}
                          >
                            <ListItemText
                              primary={
                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                  }}
                                >
                                  <Typography
                                    variant="subtitle1"
                                    sx={{ fontWeight: "bold" }}
                                  >
                                    {index + 1}. {child.name}
                                  </Typography>
                                  <Chip
                                    label={child.gender}
                                    size="small"
                                    color={
                                      child.gender === "Male"
                                        ? "primary"
                                        : "secondary"
                                    }
                                    variant="outlined"
                                  />
                                  <Chip
                                    label={`${child.age} years`}
                                    size="small"
                                    variant="outlined"
                                  />
                                </Box>
                              }
                            />
                            <ListItemSecondaryAction>
                              <IconButton
                                edge="end"
                                color="error"
                                onClick={() => removeChild(child.id)}
                                title="Remove child"
                              >
                                <DeleteIcon />
                              </IconButton>
                            </ListItemSecondaryAction>
                          </ListItem>
                        ))}
                      </List>
                    </CardContent>
                  </Card>
                )}
              </>
            )}
          </Box>
        );

      case "Contact Info": {
        const countries = Country.getAllCountries();
        const states = formData.country
          ? State.getStatesOfCountry(formData.country)
          : [];

        return (
          <Box>
            <Typography variant="h5" gutterBottom>
              📞 Contact Information
            </Typography>

            {/* Country Dropdown */}
            <FormControl fullWidth margin="normal">
              <InputLabel sx={{ backgroundColor: "white" }}>Country</InputLabel>
              <Select
                name="country"
                value={formData.country}
                onChange={(e) => {
                  setCountrycode(e.target.value.toLowerCase() || "in");
                  setFormData((prev) => ({
                    ...prev,
                    country: e.target.value,
                    state: "",
                  }));
                }}
              >
                {countries.map((c) => (
                  <MenuItem key={c.isoCode} value={c.isoCode}>
                    {c.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* State Dropdown */}
            <FormControl fullWidth margin="normal" disabled={!formData.country}>
              <InputLabel sx={{ backgroundColor: "white" }}>State</InputLabel>
              <Select
                name="state"
                value={formData.state || ""}
                onChange={handleInputChange}
              >
                {states.map((s) => (
                  <MenuItem key={s.isoCode} value={s.name}>
                    {s.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* City */}
            <TextField
              fullWidth
              disabled={!formData.state}
              label="City"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              margin="normal"
              required
            />

            {/* Email */}
            <TextField
              fullWidth
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              margin="normal"
              required
            />

            {/* Phone with Country Code */}
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle1">Phone Number</Typography>
              <PhoneInput
                country={countrycode || "in"}
                value={formData.phone}
                onChange={(phone) => {
                  console.log(countrycode);
                  setFormData((prev) => ({ ...prev, phone }));
                }}
                inputProps={{
                  name: "phone",
                  required: true,
                }}
                inputStyle={{
                  width: "100%",
                  height: "56px",
                  fontSize: "16px",
                  borderRadius: "8px",
                }}
              />
            </Box>
          </Box>
        );
      }

      case "Education Info":
        return (
          <Box>
            <Typography variant="h5" gutterBottom>
              🎓 Education Information
            </Typography>
            <TextField
              fullWidth
              label="Degree/Qualification"
              name="degree"
              value={formData.degree}
              onChange={handleInputChange}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="College/University"
              name="college"
              value={formData.college}
              onChange={handleInputChange}
              margin="normal"
              required
            />
          </Box>
        );

      case "Employee Info":
        return (
          <Box>
            <Typography variant="h5" gutterBottom>
              💼 Employment Information
            </Typography>
            <TextField
              fullWidth
              label="Job Title"
              name="jobTitle"
              value={formData.jobTitle}
              onChange={handleInputChange}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Company Name"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              margin="normal"
              required
            />
          </Box>
        );

      case "Address & Documentation":
        return (
          <Box>
            <Typography variant="h5" gutterBottom>
              🏠 Address & Documentation
            </Typography>
            <TextField
              fullWidth
              label="Complete Address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              margin="normal"
              multiline
              rows={3}
              required
            />
            <TextField
              fullWidth
              label="ID Proof (Aadhar/Passport/License)"
              name="idProof"
              value={formData.idProof}
              onChange={handleInputChange}
              margin="normal"
              required
            />
          </Box>
        );

      case "Review & Submit":
        return (
          <Box>
            <Typography variant="h5" gutterBottom align="center">
              ✅ Review Your Information
            </Typography>
            <Card sx={{ mb: 2 }}>
              <CardContent>
                <Typography variant="h6" color="primary">
                  Personal Information
                </Typography>
                {formData.profileImage && (
                  <Box sx={{ mb: 2 }}>
                    <Typography>
                      <strong>Profile Image:</strong>
                    </Typography>
                    <img
                      src={formData.profileImage}
                      alt="Profile"
                      style={{
                        width: "80px",
                        height: "80px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        marginTop: "8px",
                      }}
                    />
                  </Box>
                )}
                <Typography>
                  <strong>Name:</strong> {formData.name}
                </Typography>
                <Typography>
                  <strong>Date of Birth:</strong> {formData.dob}
                </Typography>
                <Typography>
                  <strong>Gender:</strong> {formData.gender}
                </Typography>
                <Typography>
                  <strong>Marital Status:</strong> {formData.MaritalStatus}
                </Typography>
              </CardContent>
            </Card>
            <Card sx={{ mb: 2 }}>
              <CardContent>
                <Typography variant="h6" color="primary">
                  Family Information
                </Typography>
                {formData.wifeName && (
                  <Typography>
                    <strong>Wife Name:</strong> {formData.wifeName}
                  </Typography>
                )}
                {formData.husbandName && (
                  <Typography>
                    <strong>Husband Name:</strong> {formData.husbandName}
                  </Typography>
                )}
                <Typography>
                  <strong>Number of Children:</strong>{" "}
                  {formData.children.length}
                </Typography>
                {formData.children.length > 0 && (
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="subtitle2" sx={{ mb: 1 }}>
                      Children Details:
                    </Typography>
                    {formData.children.map((child, index) => (
                      <Typography key={child.id} variant="body2" sx={{ ml: 2 }}>
                        {index + 1}. {child.name} - {child.gender}, {child.age}{" "}
                        years old
                      </Typography>
                    ))}
                  </Box>
                )}
              </CardContent>
            </Card>
            <Card sx={{ mb: 2 }}>
              <CardContent>
                <Typography variant="h6" color="primary">
                  Contact Information
                </Typography>
                <Typography>
                  <strong>Phone:</strong> {formData.phone}
                </Typography>
                <Typography>
                  <strong>Email:</strong> {formData.email}
                </Typography>
                <Typography>
                  <strong>Country:</strong> {formData.country}
                </Typography>
                <Typography>
                  <strong>State:</strong> {formData.state}
                </Typography>
              </CardContent>
            </Card>
            <Card sx={{ mb: 2 }}>
              <CardContent>
                <Typography variant="h6" color="primary">
                  Education Information
                </Typography>
                <Typography>
                  <strong>Degree:</strong> {formData.degree}
                </Typography>
                <Typography>
                  <strong>College:</strong> {formData.college}
                </Typography>
              </CardContent>
            </Card>
            <Card sx={{ mb: 2 }}>
              <CardContent>
                <Typography variant="h6" color="primary">
                  Employment Information
                </Typography>
                <Typography>
                  <strong>Job Title:</strong> {formData.jobTitle}
                </Typography>
                <Typography>
                  <strong>Company:</strong> {formData.company}
                </Typography>
              </CardContent>
            </Card>
            <Card sx={{ mb: 2 }}>
              <CardContent>
                <Typography variant="h6" color="primary">
                  Address & Documentation
                </Typography>
                <Typography>
                  <strong>Address:</strong> {formData.address}
                </Typography>
                <Typography>
                  <strong>ID Proof:</strong> {formData.idProof}
                </Typography>
              </CardContent>
            </Card>
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
        <Typography variant="h4" align="center" gutterBottom color="primary">
          Multi-Step Registration Form
        </Typography>

        {/* Stepper */}
        <Stepper activeStep={currentStep - 1} alternativeLabel sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {/* Step Content */}
        <Box>{renderStepContent(steps[currentStep - 1])}</Box>

        {/* Navigation Buttons */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 4 }}>
          <Button
            variant="outlined"
            onClick={goToPreviousStep}
            disabled={currentStep === 1}
            size="large"
          >
            ← Previous
          </Button>
          {currentStep < steps.length ? (
            <Button
              variant="contained"
              color="primary"
              onClick={goToNextStep}
              size="large"
            >
              Next →
            </Button>
          ) : (
            <Button
              variant="contained"
              color="success"
              onClick={handleSubmit}
              size="large"
            >
              🚀 Submit Registration
            </Button>
          )}
        </Box>

        {/* Step Counter */}
        <Box sx={{ textAlign: "center", mt: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Step {currentStep} of {steps.length}
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default SimpleMultiStepRegistration;
