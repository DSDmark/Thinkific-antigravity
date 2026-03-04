import React from 'react';
import { Box, Container, Typography, Grid, Link, Stack } from '@mui/material';

export default function Footer() {
    return (
        <Box component="footer" sx={{ bgcolor: '#0a192f', color: '#fff', py: 6, mt: 'auto' }}>
            <Container maxWidth="lg">
                <Grid container spacing={4}>
                    <Grid size={{ xs: 12, sm: 4 }}>
                        <Typography variant="h6" color="inherit" gutterBottom>
                            6 Seconds
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                            The Emotional Intelligence Network. Equipping people with the skills to create positive change.
                        </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                        <Typography variant="h6" color="inherit" gutterBottom>
                            Quick Links
                        </Typography>
                        <Stack spacing={1}>
                            <Link href="/collections" color="inherit" variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none', '&:hover': { color: '#fff' } }}>
                                All Courses
                            </Link>
                            <Link href="/users/sign_in" color="inherit" variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none', '&:hover': { color: '#fff' } }}>
                                Sign In
                            </Link>
                            <Link href="/users/sign_up" color="inherit" variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none', '&:hover': { color: '#fff' } }}>
                                Sign Up
                            </Link>
                        </Stack>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                        <Typography variant="h6" color="inherit" gutterBottom>
                            Contact
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                            Got questions? We're here to help.
                        </Typography>
                        <Link href="mailto:support@6seconds.org" color="inherit" variant="body2" sx={{ display: 'block', mt: 1, color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none', '&:hover': { color: '#fff' } }}>
                            support@6seconds.org
                        </Link>
                    </Grid>
                </Grid>
                <Box mt={5} pt={3} sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', textAlign: 'center' }}>
                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                        &copy; {new Date().getFullYear()} Six Seconds. All rights reserved.
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
}
