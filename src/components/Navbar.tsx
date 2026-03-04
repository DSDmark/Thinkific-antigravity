'use client';

import React, { useState } from 'react';
import {
    AppBar,
    Box,
    Toolbar,
    IconButton,
    Typography,
    Menu,
    Container,
    Button,
    MenuItem,
    useTheme,
    useMediaQuery,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const pages = [
    { name: 'All courses', path: '/collections' },
];

export default function Navbar() {
    const [anchorElNav, setAnchorElNav] = useState<null | HTMLElement>(null);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const pathname = usePathname();

    // Mock checking if user is logged in for the dashboard link
    const isLoggedIn = typeof window !== 'undefined' ? localStorage.getItem('isLoggedIn') === 'true' : false;

    const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElNav(event.currentTarget);
    };

    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };

    const handleLogout = () => {
        if (typeof window !== 'undefined') {
            localStorage.removeItem('isLoggedIn');
            window.location.href = '/';
        }
    };

    return (
        <AppBar position="sticky" color="inherit" elevation={1}>
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    {/* Desktop Logo */}
                    <Typography
                        variant="h6"
                        noWrap
                        component={Link}
                        href="/"
                        sx={{
                            mr: 4,
                            display: { xs: 'none', md: 'flex' },
                            fontWeight: 700,
                            color: 'primary.main',
                            textDecoration: 'none',
                            letterSpacing: '-0.5px',
                        }}
                    >
                        6 Seconds
                    </Typography>

                    {/* Mobile Menu Icon */}
                    <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                        <IconButton
                            size="large"
                            aria-label="navigation menu"
                            aria-controls="menu-appbar"
                            aria-haspopup="true"
                            onClick={handleOpenNavMenu}
                            color="inherit"
                        >
                            <MenuIcon />
                        </IconButton>
                        <Menu
                            id="menu-appbar"
                            anchorEl={anchorElNav}
                            anchorOrigin={{
                                vertical: 'bottom',
                                horizontal: 'left',
                            }}
                            keepMounted
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'left',
                            }}
                            open={Boolean(anchorElNav)}
                            onClose={handleCloseNavMenu}
                            sx={{
                                display: { xs: 'block', md: 'none' },
                            }}
                        >
                            {pages.map((page) => (
                                <MenuItem key={page.name} onClick={handleCloseNavMenu} component={Link} href={page.path}>
                                    <Typography textAlign="center">{page.name}</Typography>
                                </MenuItem>
                            ))}
                            {isLoggedIn && (
                                <MenuItem onClick={handleCloseNavMenu} component={Link} href="/enrollments">
                                    <Typography textAlign="center">My Dashboard</Typography>
                                </MenuItem>
                            )}
                        </Menu>
                    </Box>

                    {/* Mobile Logo */}
                    <Typography
                        variant="h6"
                        noWrap
                        component={Link}
                        href="/"
                        sx={{
                            mr: 2,
                            display: { xs: 'flex', md: 'none' },
                            flexGrow: 1,
                            fontWeight: 700,
                            color: 'primary.main',
                            textDecoration: 'none',
                        }}
                    >
                        6 Seconds
                    </Typography>

                    {/* Desktop Menu Links */}
                    <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: 2 }}>
                        {pages.map((page) => (
                            <Button
                                key={page.name}
                                component={Link}
                                href={page.path}
                                onClick={handleCloseNavMenu}
                                sx={{
                                    color: pathname === page.path ? 'primary.main' : 'text.primary',
                                    display: 'block',
                                    fontWeight: pathname === page.path ? 600 : 400,
                                }}
                            >
                                {page.name}
                            </Button>
                        ))}
                        {isLoggedIn && (
                            <Button
                                component={Link}
                                href="/enrollments"
                                sx={{
                                    color: pathname === '/enrollments' ? 'primary.main' : 'text.primary',
                                    display: 'block',
                                    fontWeight: pathname === '/enrollments' ? 600 : 400,
                                }}
                            >
                                My Dashboard
                            </Button>
                        )}
                    </Box>

                    {/* Auth Buttons */}
                    <Box sx={{ flexGrow: 0, display: 'flex', gap: 1 }}>
                        {!isLoggedIn ? (
                            <>
                                <Button color="inherit" component={Link} href="/users/sign_in" sx={{ display: { xs: 'none', sm: 'block' } }}>
                                    Sign In
                                </Button>
                                <Button variant="contained" color="primary" component={Link} href="/users/sign_up">
                                    Sign Up
                                </Button>
                            </>
                        ) : (
                            <Button variant="outlined" color="primary" onClick={handleLogout}>
                                Sign Out
                            </Button>
                        )}
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
}
