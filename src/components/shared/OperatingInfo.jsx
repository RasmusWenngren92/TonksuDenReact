import { Box, Typography } from "@mui/material";

const OperatingInfo = () => {
  return (
    <Box
      sx={{
        background: "var(--glass-content-surface)",
        borderRadius: "var(--border-radius-lg)",
        backdropFilter: "var(--glass-blur-subtle)",
        p: 3,
        mt: 0,
      }}
    >
      <Typography
        variant="subtitle1"
        gutterBottom
        sx={{
          fontWeight: 600,
          fontFamily: "var(--font-japanese)",
          color: "var(--color-primary)",
          textAlign: "center",
          mb: 2,
        }}
      >
        営業時間 | Operating Hours
      </Typography>
      <Box
        sx={{
          display: "grid",
          gap: 1,
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between", py: 0.5 }}>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            Monday - Saturday:
          </Typography>
          <Typography
            variant="body2"
            color="var(--color-success)"
            sx={{ fontWeight: 500 }}
          >
            10:00 - 22:00
          </Typography>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "space-between", py: 0.5 }}>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            Sunday:
          </Typography>
          <Typography
            variant="body2"
            color="var(--color-danger)"
            sx={{ fontWeight: 500 }}
          >
            Closed (定休日)
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            py: 0.5,
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            Last order:
          </Typography>
          <Typography
            variant="body2"
            color="var(--color-warning)"
            sx={{ fontWeight: 500 }}
          >
            21:30
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default OperatingInfo;
