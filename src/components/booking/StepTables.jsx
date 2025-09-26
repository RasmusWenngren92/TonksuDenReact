import {
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Paper,
  Card,
  CardContent,
} from "@mui/material";
import { useBooking } from "../../contexts/BookingContext";
import useBookingAPI from "../../hooks/useBookingAPI";
import Navigation from "../shared/Navigation";
export default function StepTables() {
  const { state, dispatch } = useBooking();
  const { retryTableLoading } = useBookingAPI();

  const handleReturn = () => {
    dispatch({ type: "RETURN_TO_TIME_SELECTION" });
  };
  const handleContinue = () => {
    dispatch({ type: "START_CUSTOMER_INFO" });
  };
  const formatBookingDetails = () => {
    const date = state.selectedDate?.format("dddd, D MMMM YYYY");
    return `${date} • ${state.selectedTime} • Party of ${state.partySize}`;
  };
  const handleTableSelection = (tableData) => {
    dispatch({
      type: "SET_SELECTED_TABLE",
      payload: {
        id: tableData.id,
        tableNumber: tableData.tableNumber,
      },
    });
  };

  const shouldShowEarlyContinue = () => {
    const isRecommendedSelected =
      state.selectedTable?.id === state.availableTables?.availableTableId;
    const alternativeCount =
      state.availableTables?.availableTableOptions?.filter(
        (table) => !table.isRecommended
      ).length || 0;

    return isRecommendedSelected && alternativeCount >= 3;
  };

  return (
    <Box className="step-tables" sx={{ mt: 3 }}>
      <Box
        sx={{
          "&::before": {
            content: '""',
            display: "block",
            width: "60px",
            height: "2px",
            margin: "0 auto 2rem auto",
            borderRadius: "1px",
            background:
              "linear-gradient(90deg, var(--step-primary), var(--step-primary-light))",
          },
        }}
      />
      <Typography
        variant="h4"
        sx={{
          fontFamily: "var(--font-japanese)",
          fontWeight: 300,
          letterSpacing: "2px",
          color: "var(--color-deep-charcoal)",
          textAlign: "center",
          mb: 1,
        }}
      >
        テーブル選択
      </Typography>
      <Typography
        variant="h5"
        sx={{
          color: "var(--step-primary)",
          fontWeight: 400,
          textAlign: "center",
          mb: 4,
        }}
      >
        Table Selection
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {formatBookingDetails()}
      </Typography>

      {state.isLoadingTables && (
        <Box display="flex" alignItems="center" justifyContent="center" my={4}>
          <CircularProgress size={24} sx={{ mr: 2 }} />
          <Typography>Finding available tables...</Typography>
        </Box>
      )}

      {state.error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {state.error}
          <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
            <Button onClick={retryTableLoading} size="small" variant="outlined">
              Try Again
            </Button>
            <Button onClick={handleReturn} size="small" variant="outlined">
              Change Time
            </Button>
            <Button href="tel:+46123456789" size="small" variant="outlined">
              Call Restaurant
            </Button>
          </Box>
        </Alert>
      )}

      {!state.isLoadingTables && !state.error && state.availableTables && (
        <>
          {state.availableTables.isAvailable ? (
            <Box>
              {/* Recommended Table */}
              <Typography
                variant="h6"
                gutterBottom
                sx={{ mt: 2, color: "var(--step-primary)" }}
              >
                Recommended Table
              </Typography>
              <Card
                sx={{
                  mb: 3,
                  border: "2px solid",
                  borderColor:
                    state.selectedTable?.id ===
                    state.availableTables.availableTableId
                      ? "var(--step-primary)"
                      : "var(--step-glass-border)",
                  bgcolor:
                    state.selectedTable?.id ===
                    state.availableTables.availableTableId
                      ? "var(--step-primary-bg)"
                      : "background.paper",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    borderColor: "var(--step-primary)",
                    transform: "translateY(-1px)",
                    boxShadow: 2,
                  },
                }}
                onClick={() =>
                  handleTableSelection({
                    id: state.availableTables.availableTableId,
                    tableNumber: state.availableTables.tableNumber,
                  })
                }
                role="button"
                tabIndex={0}
              >
                <CardContent>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Box>
                      <Typography variant="h6">
                        Table {state.availableTables.tableNumber}
                        <Typography
                          component="span"
                          sx={{
                            ml: 1,
                            px: 1,
                            py: 0.5,
                            bgcolor: "var(--step-primary)",
                            color: "white",
                            borderRadius: 1,
                            fontSize: "0.75rem",
                            fontWeight: 600,
                          }}
                        >
                          RECOMMENDED
                        </Typography>
                      </Typography>
                      <Typography color="text.secondary">
                        Optimal size for {state.partySize} guests
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {state.availableTables.recommendedTable?.location}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        width: 24,
                        height: 24,
                        borderRadius: "50%",
                        border: "2px solid",
                        borderColor:
                          state.selectedTable?.id ===
                          state.availableTables.availableTableId
                            ? "var(--step-primary)"
                            : "var(--step-glass-border)",
                        bgcolor:
                          state.selectedTable?.id ===
                          state.availableTables.availableTableId
                            ? "var(--step-primary)"
                            : "transparent",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {state.selectedTable?.id ===
                        state.availableTables.availableTableId && (
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            bgcolor: "white",
                          }}
                        />
                      )}
                    </Box>
                  </Box>
                </CardContent>
              </Card>

              {/* Early continue button with proper conditions */}
              {shouldShowEarlyContinue() && (
                <Box sx={{ mt: 2, mb: 3 }}>
                  <Button
                    onClick={handleContinue}
                    variant="contained"
                    fullWidth
                    size="large"
                    sx={{
                      py: 1.5,
                      fontSize: "1rem",
                      fontWeight: 600,
                    }}
                  >
                    Continue with Table {state.availableTables.tableNumber}
                  </Button>

                  {/* Divider to separate from alternatives */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mt: 3,
                      mb: 2,
                    }}
                  >
                    <Box
                      sx={{
                        flex: 1,
                        height: "1px",
                        bgcolor: "grey.300",
                      }}
                    />
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        px: 2,
                        fontSize: "0.875rem",
                      }}
                    >
                      Or browse other options
                    </Typography>
                    <Box
                      sx={{
                        flex: 1,
                        height: "1px",
                        bgcolor: "grey.300",
                      }}
                    />
                  </Box>
                </Box>
              )}

              {/* Alternative Tables */}
              {state.availableTables.availableTableOptions &&
                state.availableTables.availableTableOptions.filter(
                  (table) => !table.isRecommended
                ).length > 0 && (
                  <>
                    <Typography variant="h6" gutterBottom>
                      Other Available Tables
                    </Typography>
                    <Box
                      sx={{
                        maxHeight: {
                          xs: "35vh",
                          sm: "40vh",
                          md: "50vh",
                        },
                        overflowY: "auto",
                        pr: 1,
                        mb: 3,
                      }}
                    >
                      {state.availableTables.availableTableOptions
                        .filter((table) => !table.isRecommended)
                        .map((table) => (
                          <Card
                            key={table.id}
                            sx={{
                              mb: 2,
                              border: "2px solid",
                              borderColor:
                                state.selectedTable?.id === table.id
                                  ? "var(--step-primary)"
                                  : "var(--step-glass-border)",
                              bgcolor:
                                state.selectedTable?.id === table.id
                                  ? "var(--step-primary-bg)"
                                  : "background.paper",
                              cursor: "pointer",
                              transition: "all 0.2s ease",
                              "&:hover": {
                                borderColor: "var(--step-primary)",
                                transform: "translateY(-1px)",
                                boxShadow: 1,
                              },
                            }}
                            onClick={() => handleTableSelection(table)}
                            role="button"
                            tabIndex={0}
                          >
                            <CardContent>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <Box>
                                  {/* Wrap existing content */}
                                  <Typography variant="h6">
                                    Table {table.tableNumber}
                                    <Typography
                                      component="span"
                                      sx={{
                                        ml: 1,
                                        color: "primary.main",
                                        fontSize: "0.8rem",
                                        fontWeight: 500,
                                      }}
                                    >
                                      ({table.tableTypeDisplay})
                                    </Typography>
                                  </Typography>
                                  <Typography
                                    variant="body2"
                                    color="text.secondary"
                                  >
                                    {table.location}
                                  </Typography>
                                  <Typography variant="body2" sx={{ mt: 0.5 }}>
                                    {table.description}
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    sx={{ mt: 1, display: "block" }}
                                  >
                                    Seats {table.seatingCapacity} •
                                    {table.isWheelchairAccessible
                                      ? " Wheelchair accessible"
                                      : " Not wheelchair accessible"}
                                  </Typography>
                                </Box>

                                {/* Add the radio button indicator */}
                                <Box
                                  sx={{
                                    width: 24,
                                    height: 24,
                                    borderRadius: "50%",
                                    border: "2px solid",
                                    borderColor:
                                      state.selectedTable?.id === table.id
                                        ? "var(--step-primary)"
                                        : "var(--step-glass-border)",
                                    bgcolor:
                                      state.selectedTable?.id === table.id
                                        ? "var(--step-primary)"
                                        : "transparent",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                  }}
                                >
                                  {state.selectedTable?.id === table.id && (
                                    <Box
                                      sx={{
                                        width: 8,
                                        height: 8,
                                        borderRadius: "50%",
                                        bgcolor: "white",
                                      }}
                                    />
                                  )}
                                </Box>
                              </Box>
                            </CardContent>
                          </Card>
                        ))}
                    </Box>
                  </>
                )}
            </Box>
          ) : (
            <Box
              sx={{
                background: "var(--step-glass-surface)",
                border: "1px solid var(--step-glass-border)",
                borderRadius: "var(--border-radius-lg)",
                p: 3,
                textAlign: "center",
                my: 3,
              }}
            >
              <Typography variant="h6" gutterBottom>
                No tables available
              </Typography>
              <Typography color="text.secondary" sx={{ mb: 2 }}>
                {state.availableTables.Message}
              </Typography>
              <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
                <Button onClick={handleReturn} variant="contained">
                  Choose Different Time
                </Button>
                <Button
                  onClick={() => dispatch({ type: "RETURN_TO_DATE_SELECTION" })}
                  variant="outlined"
                >
                  Choose Different Date
                </Button>
                <Button href="tel:+46123456789" variant="outlined">
                  Call Restaurant
                </Button>
              </Box>
            </Box>
          )}
        </>
      )}
      {/* Navigation */}

      <Navigation
        currentStep={state.currentStep}
        onBack={handleReturn}
        onContinue={handleContinue}
        continueLabel="Continue to Details"
        canContinue={!!state.selectedTable}
      />
      {/* Table Selection Info using shared InfoBox */}
      <Box
        sx={{
          background: "var(--step-glass-surface)",
          border: "1px solid var(--step-glass-border)",
          borderRadius: "var(--border-radius-lg)",
          p: 2,
        }}
      >
        <Typography
          variant="subtitle2"
          sx={{
            fontWeight: 600,
            fontFamily: "var(--font-japanese)",
            color: "var(--step-primary)",
            mb: 1,
          }}
        >
          Table Assignment
        </Typography>
        <Typography variant="body2">
          We automatically assign the best available table for your party size.
        </Typography>
        <Typography
          variant="body2"
          sx={{
            fontSize: "0.875rem",
            color: "text.secondary",
            mt: 1,
          }}
        >
          For specific seating requests, please call us at{" "}
          <Typography
            component="a"
            href="tel:+46123456789"
            sx={{
              color: "var(--step-primary)",
              fontWeight: 500,
            }}
          >
            +46 123 456 789
          </Typography>
        </Typography>
      </Box>
    </Box>
  );
}
