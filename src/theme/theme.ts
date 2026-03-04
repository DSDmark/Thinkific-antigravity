import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#003B5C', // Six Seconds typical dark blue
            light: '#335F7A',
            dark: '#002940',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#FF8A00', // Typical vibrant orange/yellow accent
            light: '#FFA133',
            dark: '#B26000',
            contrastText: '#ffffff',
        },
        background: {
            default: '#F5F7FA', // Soft gray/blue background for course sites
            paper: '#ffffff',
        },
        text: {
            primary: '#2D3748',
            secondary: '#4A5568',
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontSize: '2.5rem',
            fontWeight: 700,
            color: '#003B5C',
        },
        h2: {
            fontSize: '2rem',
            fontWeight: 600,
            color: '#003B5C',
        },
        h3: {
            fontSize: '1.75rem',
            fontWeight: 600,
            color: '#2D3748',
        },
        button: {
            textTransform: 'none',
            fontWeight: 600,
        },
        body1: {
            lineHeight: 1.6,
            color: '#2D3748',
        },
        body2: {
            lineHeight: 1.6,
            color: '#4A5568',
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    padding: '8px 24px',
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    },
                },
            },
            defaultProps: {
                disableElevation: true,
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
            },
        },
    },
});

export default theme;
