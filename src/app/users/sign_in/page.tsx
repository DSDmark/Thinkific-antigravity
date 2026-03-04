'use client';

import React, { useState, Suspense } from 'react';
import {
    Box,
    Container,
    Typography,
    TextField,
    Button,
    Paper,
    Link as MuiLink,
    Checkbox,
    FormControlLabel,
    Alert
} from '@mui/material';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { loginMock } from '@/lib/mockData';

function SignInForm() {
    const searchParams = useSearchParams();
    const redirectParams = searchParams.get('redirect');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        setTimeout(() => {
            const success = loginMock(email, password);
            if (success) {
                if (redirectParams) {
                    window.location.href = redirectParams;
                } else {
                    window.location.href = '/enrollments';
                }
            } else {
                setError('Invalid email or password');
                setLoading(false);
            }
        }, 1000);
    };

    return (
        <Box sx={{ py: 10, bgcolor: 'background.default', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
            <Container maxWidth="sm">
                <Paper elevation={3} sx={{ p: { xs: 4, md: 6 }, borderRadius: 3 }}>
                    <Box sx={{ textAlign: 'center', mb: 4 }}>
                        <Typography variant="h4" component="h1" gutterBottom fontWeight="700" color="primary">
                            Welcome Back
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                            Sign in to continue your learning journey
                        </Typography>
                    </Box>

                    {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

                    <form onSubmit={handleSubmit}>
                        <TextField
                            label="Email"
                            type="email"
                            fullWidth
                            required
                            margin="normal"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            variant="outlined"
                        />
                        <TextField
                            label="Password"
                            type="password"
                            fullWidth
                            required
                            margin="normal"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            variant="outlined"
                        />

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, mb: 3 }}>
                            <FormControlLabel
                                control={<Checkbox color="primary" />}
                                label={<Typography variant="body2">Remember me</Typography>}
                            />
                            <MuiLink href="#" variant="body2" color="primary" underline="hover">
                                Forgot password?
                            </MuiLink>
                        </Box>

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            color="primary"
                            size="large"
                            disabled={loading}
                            sx={{ py: 1.5, fontSize: '1.1rem', mb: 3 }}
                        >
                            {loading ? 'Signing In...' : 'Sign In'}
                        </Button>

                        <Box sx={{ textAlign: 'center' }}>
                            <Typography variant="body2" color="text.secondary">
                                Don't have an account?{' '}
                                <MuiLink component={Link} href="/users/sign_up" color="secondary.main" fontWeight={600} underline="hover">
                                    Sign up
                                </MuiLink>
                            </Typography>
                        </Box>
                    </form>
                </Paper>
            </Container>
        </Box>
    );
}

export default function SignIn() {
    return (
        <Suspense fallback={<Box p={10} textAlign="center"><Typography>Loading...</Typography></Box>}>
            <SignInForm />
        </Suspense>
    )
}
