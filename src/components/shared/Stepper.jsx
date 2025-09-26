import { Box, Typography, IconButton } from "@mui/material";
import { FaTimes } from "react-icons/fa";
import { styled } from "@mui/material/styles";

// Japanese numbers for steps 1-6
const JAPANESE_NUMBERS = ["一", "二", "三", "四", "五", "六", "七"];
const STEP_LABELS = [
  "Guests",
  "Date",
  "Time",
  "Table",
  "Details",
  "Confirmation",
  "Success",
];

const StepperContainer = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "1rem 0 2rem 0",
  position: "relative",
  marginBottom: "1rem",
}));

const StepsContainer = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flex: 1,
  gap: "0.5rem",

  "@media (max-width: 768px)": {
    gap: "0.25rem",
  },
}));

const StepCircle = styled(Box, {
  shouldForwardProp: (prop) => prop !== "active" && prop !== "completed",
})(({ active, completed }) => ({
  width: "40px",
  height: "40px",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "1.1rem",
  fontWeight: 600,
  fontFamily: "var(--font-japanese)",
  border: "2px solid",
  transition: "var(--transition)",

  backgroundColor: active || completed ? "var(--color-primary)" : "transparent",
  color: active || completed ? "white" : "var(--color-text-secondary)",
  borderColor:
    active || completed ? "var(--color-primary)" : "var(--border-light)",

  "@media (max-width: 768px)": {
    width: "32px",
    height: "32px",
    fontSize: "0.9rem",
  },
}));

// Step connector line
const StepConnector = styled(Box, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ active }) => ({
  height: "2px",
  backgroundColor: active ? "var(--color-primary)" : "var(--border-light)",
  transition: "var(--transition)",
  flex: 1,
  margin: "0 0.5rem",

  // Mobile responsive
  "@media (max-width: 768px)": {
    margin: "0 0.25rem",
  },
}));

// Step label
const StepLabel = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "active" && prop !== "completed",
})(({ active, completed }) => ({
  fontSize: "0.75rem",
  fontWeight: active || completed ? 600 : 400,
  color:
    active || completed
      ? "var(--color-primary)"
      : "var(--color-text-secondary)",
  textAlign: "center",
  marginTop: "0.5rem",
  fontFamily: "var(--font-primary)",

  // Mobile responsive
  "@media (max-width: 768px)": {
    fontSize: "0.65rem",
    marginTop: "0.25rem",
  },
}));

// Close button styling
const CloseButton = styled(IconButton)(() => ({
  position: "absolute",
  top: "0",
  right: "0",
  width: "32px",
  height: "32px",
  color: "var(--color-text-secondary)",
  backgroundColor: "transparent",
  border: "1px solid var(--border-light)",
  borderRadius: "50%",
  transition: "var(--transition)",

  "&:hover": {
    backgroundColor: "var(--danger-bg)",
    borderColor: "var(--color-danger)",
    color: "var(--color-danger)",
    transform: "scale(1.05)",
  },

  // Mobile responsive
  "@media (max-width: 768px)": {
    width: "28px",
    height: "28px",
    top: "-0.25rem",
    right: "-0.25rem",
  },
}));

export default function JapaneseStepper({
  activeStep,
  onClose,
  showCloseButton = true,
}) {
  return (
    <StepperContainer>
      {showCloseButton && activeStep < 6 && (
        <CloseButton
          onClick={onClose}
          aria-label="Close booking modal"
          size="small"
        >
          <FaTimes size={12} />
        </CloseButton>
      )}

      {/* Steps progression */}
      <StepsContainer>
        {JAPANESE_NUMBERS.map((number, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <StepCircle
              active={activeStep === index}
              completed={activeStep > index}
            >
              {number}
            </StepCircle>

            <StepLabel
              active={activeStep === index}
              completed={activeStep > index}
            >
              {STEP_LABELS[index]}
            </StepLabel>

            {index < JAPANESE_NUMBERS.length - 1 && (
              <StepConnector
                active={activeStep > index}
                sx={{
                  position: "absolute",
                  top: "19px",
                  left: `${((index + 1) * 100) / JAPANESE_NUMBERS.length}%`,
                  width: `${100 / JAPANESE_NUMBERS.length}%`,
                  zIndex: -1,
                }}
              />
            )}
          </Box>
        ))}
      </StepsContainer>
    </StepperContainer>
  );
}
