import React from "react";
import { Box, Typography, Divider, Card, CardContent } from "@mui/material";

const ReviewStep = ({ formData }) => {
  const sections = [
    {
      title: "Personal Information",
      fields: [
        { label: "Name", value: formData.name },
        { label: "Date of Birth", value: formData.dob },
        { label: "Gender", value: formData.gender },
        { label: "Image", value: formData.profileImage },
        { label: "Marital Status", value: formData.MaritalStatus },
      ],
    },
    {
      title: "Family Information",
      fields: [{ label: "Family Members", value: formData.familyMembers }],
    },
    {
      title: "Contact Information",
      fields: [
        { label: "Phone", value: formData.phone },
        { label: "Email", value: formData.email },
      ],
    },
    {
      title: "Education Information",
      fields: [
        { label: "Degree", value: formData.degree },
        { label: "College", value: formData.college },
      ],
    },
    {
      title: "Employment Information",
      fields: [
        { label: "Job Title", value: formData.jobTitle },
        { label: "Company", value: formData.company },
      ],
    },
    {
      title: "Address & Documentation",
      fields: [
        { label: "Address", value: formData.address },
        { label: "ID Proof", value: formData.idProof },
      ],
    },
  ];

  return (
    <Box>
      <Typography variant="h6" gutterBottom align="center" sx={{ mb: 3 }}>
        Review Your Details
      </Typography>

      {sections.map((section, index) => (
        <Card key={index} sx={{ mb: 2, elevation: 1 }}>
          <CardContent>
            <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>
              {section.title}
            </Typography>
            {section.fields.map((field, fieldIndex) => (
              <Box key={fieldIndex} sx={{ mb: 1 }}>
                <Typography
                  variant="body2"
                  sx={{ display: "inline", fontWeight: 500 }}
                >
                  {field.label}:{" "}
                </Typography>
                <Typography variant="body2" sx={{ display: "inline" }}>
                  {field.value || "Not provided"}
                </Typography>
              </Box>
            ))}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default ReviewStep;
