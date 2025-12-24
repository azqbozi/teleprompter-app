import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#00D1FF', // 荧光蓝
        },
        secondary: {
            main: '#E0E0E0', // 现代灰
        },
        background: {
            default: '#000000', // 纯黑
            paper: '#0F0F0F',
        },
        text: {
            primary: '#FFFFFF',
            secondary: '#E0E0E0',
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontSize: '20px',
            fontWeight: 700,
        },
    },
    components: {
        MuiSlider: {
            styleOverrides: {
                track: {
                    backgroundColor: '#00D1FF',
                },
                rail: {
                    backgroundColor: '#333333',
                },
                thumb: {
                    backgroundColor: '#00D1FF',
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                containedPrimary: {
                    backgroundColor: '#00D1FF',
                    color: '#000000',
                    fontWeight: 700,
                    '&:hover': {
                        backgroundColor: '#00B8E0',
                    },
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        backgroundColor: '#0F0F0F',
                        '& fieldset': {
                            borderColor: '#333333',
                        },
                        '&:hover fieldset': {
                            borderColor: '#00D1FF',
                        },
                        '&.Mui-focused fieldset': {
                            borderColor: '#00D1FF',
                        },
                    },
                },
            },
        },
    },
});

export default theme;
