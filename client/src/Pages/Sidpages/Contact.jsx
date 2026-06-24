import React from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
} from '@mui/material';

export default function Contact() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#f4f1ea',
        px: { xs: 3, md: 12 },
        py: 12,
      }}
    >
      <Box
        sx={{
          maxWidth: '700px',
          mx: 'auto',
          textAlign: 'center',
        }}
      >
        <Typography
          sx={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: { xs: '3rem', md: '5rem' },
            color: '#1c1b18',
            mb: 2,
          }}
        >
          Contact Us
        </Typography>

        <Typography
          sx={{
            color: '#7a7468',
            mb: 6,
            fontSize: '1rem',
            lineHeight: 1.8,
          }}
        >
          We would love to hear from you. Whether you are planning
          a wedding, birthday, graduation, or any special event,
          our floral designers are ready to create something
          unforgettable.
        </Typography>

        <Box
          component="form"
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 3,
          }}
        >
          <TextField
            label="Full Name"
            variant="outlined"
            fullWidth
          />

          <TextField
            label="Email Address"
            variant="outlined"
            fullWidth
          />

          <TextField
            label="Phone Number"
            variant="outlined"
            fullWidth
          />

          <TextField
            label="Your Message"
            multiline
            rows={6}
            variant="outlined"
            fullWidth
          />

          <Button
            sx={{
              bgcolor: '#1c1b18',
              color: '#fff',
              py: 1.8,
              letterSpacing: 3,

              '&:hover': {
                bgcolor: '#000',
              },
            }}
          >
            SEND MESSAGE
          </Button>
        </Box>

        <Box sx={{ mt: 10 }}>
          <Typography
            sx={{
              fontSize: '1.1rem',
              color: '#1c1b18',
              mb: 1,
            }}
          >
            Email
          </Typography>

          <Typography sx={{ color: '#7a7468', mb: 4 }}>
            hello@flora.com
          </Typography>

          <Typography
            sx={{
              fontSize: '1.1rem',
              color: '#1c1b18',
              mb: 1,
            }}
          >
            Phone
          </Typography>

          <Typography sx={{ color: '#7a7468', mb: 4 }}>
            +962 7X XXX XXXX
          </Typography>

          <Typography
            sx={{
              fontSize: '1.1rem',
              color: '#1c1b18',
              mb: 1,
            }}
          >
            Location
          </Typography>

          <Typography sx={{ color: '#7a7468' }}>
            Irbid, Jordan
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}