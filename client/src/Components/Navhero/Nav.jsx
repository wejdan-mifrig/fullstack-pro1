
import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Drawer,
} from '@mui/material';
import { Menu as MenuIcon, Close } from '@mui/icons-material';
import { motion } from 'framer-motion';

const navItems = [
  'HOME',
  'COLLECTIONS',
  'SHOP',
  'ABOUT',
  'CONTACT',
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AppBar
        position="absolute"
        elevation={0}
        sx={{
          bgcolor: 'transparent',
          boxShadow: 'none',
        }}
      >
        <Toolbar
          sx={{
            justifyContent: 'space-between',
            px: { xs: 2, md: 6 },
            py: 2,
          }}
        >
          {/* MENU */}
          <IconButton
            onClick={() => setOpen(true)}
            sx={{
              color: '#f4f1ea',
            }}
          >
            <MenuIcon />
          </IconButton>

          {/* LOGO */}
          <Typography
            sx={{
              color: '#f4f1ea',
              fontFamily: "'Cormorant Garamond', serif",
              letterSpacing: 8,
              fontWeight: 600,
              fontSize: {
                xs: '1.5rem',
                md: '2rem',
              },
            }}
          >
            FLORA
          </Typography>

          {/* STORE */}
          <Typography
            sx={{
              color: '#f4f1ea',
              letterSpacing: 3,
              fontSize: '.9rem',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: '.3s',

              '&:hover': {
                opacity: 0.7,
              },
            }}
          >
            Store
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="left"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{
          sx: {
            width: {
              xs: '100%',
              md: '32%',
            },
            bgcolor: '#f4f1ea',
          },
        }}
      >
        <Box
          sx={{
            p: 5,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* HEADER */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 8,
            }}
          >
            <Typography
              sx={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '2.8rem',
                fontWeight: 600,
                letterSpacing: 4,
                color: '#1c1b18',
              }}
            >
              FLORA
            </Typography>

            <IconButton onClick={() => setOpen(false)}>
              <Close />
            </IconButton>
          </Box>

          {/* LINKS */}
          {navItems.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: index * 0.08,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: {
                    xs: '1rem',
                    md: '1.15rem',
                  },
                  fontWeight: 500,
                  letterSpacing: 2,
                  color: '#1c1b18',
                  cursor: 'pointer',
                  mb: 3,
                  transition: '.35s',

                  '&:hover': {
                    color: '#c98f6b',
                    pl: 1.5,
                  },
                }}
              >
                {item}
              </Typography>
            </motion.div>
          ))}

          <Box sx={{ flexGrow: 1 }} />

          {/* FOOTER */}
          <Box>
            <Typography
              sx={{
                color: '#8a8479',
                fontSize: '.8rem',
                letterSpacing: 2,
                textTransform: 'uppercase',
                mb: 1,
              }}
            >
              Curated Flowers
            </Typography>

            <Typography
              sx={{
                color: '#8a8479',
                fontSize: '.8rem',
                letterSpacing: 2,
                textTransform: 'uppercase',
              }}
            >
              Worldwide Delivery
            </Typography>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}



