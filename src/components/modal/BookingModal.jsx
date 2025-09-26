import { Dialog, DialogContent, Box, Fade } from "@mui/material";
import { useState } from "react";
import StepGuests from "../booking/StepGuests";
import StepDates from "../booking/StepDates";
import StepTimes from "../booking/StepTimes";
import StepTables from "../booking/StepTables";
import StepCustomer from "../booking/StepCustomer";
import StepConfirmation from "../booking/StepConfirmation";
import Stepper from "../shared/Stepper";
import StepSuccess from "../booking/StepSuccess";
import { useBooking } from "../../contexts/BookingContext";
import OperatingInfo from "../shared/OperatingInfo";

export default function BookingModal({ isOpen, onClose }) {
  const { state, dispatch } = useBooking();
  const [isClosing, setIsClosing] = useState(false);

  const renderStep = () => {
    switch (state.currentStep) {
      case 0:
        return <StepGuests />;
      case 1:
        return <StepDates />;
      case 2:
        return <StepTimes />;
      case 3:
        return <StepTables />;
      case 4:
        return <StepCustomer />;
      case 5:
        return <StepConfirmation />;
      case 6:
        return <StepSuccess onClose={handleModalClose} />;
      default:
        return <StepGuests />;
    }
  };
  const handleModalClose = () => {
    setIsClosing(true);
    onClose();
  };

  return (
    <Dialog
      open={isOpen}
      onClose={handleModalClose}
      fullWidth
      maxWidth="sm"
      TransitionComponent={Fade}
      TransitionProps={{
        timeout: { enter: 500, exit: 500 },
        onExited: () => {
          if (state.currentStep === 6) {
            dispatch({ type: "RESET_BOOKING_STATE" });
          }
          setIsClosing(false);
        },
      }}
      sx={{
        "& .MuiBackdrop-root": {
          backgroundColor: "var(--glass-backdrop)",
          backdropFilter: "var(--glass-backdrop-blur)",
        },
        "& .MuiDialog-paper": {
          backgroundColor: "var(--color-background)",
          maxHeight: "90vh",
          margin: "1rem",
          "@media (min-width: 960px)": {
            maxWidth: "500px",
          },
        },
      }}
    >
      <DialogContent
        sx={{
          padding: "1.5rem",
          paddingTop: "2rem",
          position: "relative",
          backgroundColor: "var(--color-background)",

          "@media (max-width: 768px)": {
            padding: "1rem",
            paddingTop: "1.5rem",
          },
        }}
      >
        <Stepper
          activeStep={state.currentStep}
          onClose={handleModalClose}
          showCloseButton={state.currentStep < 6}
        />
        {renderStep()}
        <OperatingInfo />
      </DialogContent>
    </Dialog>
  );
}
