import React, { useEffect, useState } from "react";
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';

const drawerWidth = 260;
const navItems = [
  ['01', 'Skills', 'expertise'],
  ['02', 'Proof Chain', 'proof-chain'],
  ['03', 'History', 'history'],
  ['04', 'Projects', 'projects'],
  ['05', 'Certifications', 'certificates'],
  ['06', 'Achievements', 'gallery'],
  ['07', 'Contact', 'contact'],
];

function Navigation({ parentToChild, modeChange }: any) {
  const { mode } = parentToChild;
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (section: string) => {
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const drawer = (
    <Box className="navigation-bar-responsive" onClick={handleDrawerToggle}>
      <p className="mobile-menu-top">Monograph Index</p>
      <Divider sx={{ borderColor: 'var(--rule)', mb: 1 }} />
      <List>
        {navItems.map(([num, label, id]) => (
          <ListItem key={id} disablePadding>
            <ListItemButton
              onClick={() => scrollToSection(id)}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                py: 1.2,
                px: 2,
                borderBottom: '1px solid var(--rule-light)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  color: 'var(--accent-rose)',
                  fontSize: '0.95rem',
                }}
              >
                {num}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--ink)',
                }}
              >
                {label}
              </span>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar
        component="nav"
        id="navigation"
        className={`navigation-bar-appbar${scrolled ? ' scrolled' : ''}`}
      >
        <Toolbar className="navigation-bar">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ display: { md: 'none' }, color: 'var(--ink)' }}
            >
              <MenuIcon />
            </IconButton>
            <button className="nav-brand" onClick={scrollToTop} type="button">
              <span className="nav-brand-name">Chethan R</span>
              <span className="nav-brand-divider">/</span>
              <span className="nav-brand-sub">Portfolio Monograph</span>
            </button>
          </Box>

          <div className="nav-right">
            <Box className="nav-links" sx={{ display: { xs: 'none', md: 'flex' } }}>
              {navItems.map(([num, label, id]) => (
                <button
                  key={id}
                  type="button"
                  className="nav-link-btn"
                  onClick={() => scrollToSection(id)}
                >
                  <span className="nav-num">{num}</span>
                  <span>{label}</span>
                </button>
              ))}
            </Box>

            <button
              type="button"
              className="theme-toggle-btn"
              onClick={modeChange}
              aria-label={mode === 'light' ? 'Switch to blueprint dark mode' : 'Switch to paper light mode'}
              title={mode === 'light' ? 'Night Blueprint Mode' : 'Paper Monograph Mode'}
            >
              {mode === 'dark' ? (
                <>
                  <LightModeOutlinedIcon />
                  <span>Paper</span>
                </>
              ) : (
                <>
                  <DarkModeOutlinedIcon />
                  <span>Blueprint</span>
                </>
              )}
            </button>
          </div>
        </Toolbar>
      </AppBar>

      <nav>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              backgroundColor: 'var(--paper-bg)',
            },
          }}
        >
          {drawer}
        </Drawer>
      </nav>
    </Box>
  );
}

export default Navigation;
