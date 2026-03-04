'use client';

import React, { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    TextField,
    Button,
    Paper,
    Link as MuiLink,
    LinearProgress,
    Alert
} from '@mui/material';
import Link from 'next/link';

export default function SignUp() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const calculateStrength = (pass: string) => {
        let score = 0;
        if (pass.length > 5) score += 25;
        if (pass.length > 8) score += 25;
        if (/[A-Z]/.test(pass)) score += 25;
        if (/\d/.test(pass)) score += 25;
        return score;
    };

    const strength = calculateStrength(formData.password);

    const getStrengthColor = () => {
        if (strength < 50) return 'error';
        if (strength < 100) return 'warning';
        return 'success';
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Validations
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords don't match");
            setLoading(false);
            return;
        }

        if (strength < 50) {
            setError("Password is too weak");
            setLoading(false);
            return;
        }

        // Mock API
        setTimeout(() => {
            setSuccess(true);
            setLoading(false);

            // Auto redirect after 2s
            setTimeout(() => {
                window.location.href = '/users/sign_in';
            }, 2000);
        }, 1000);
    };

    if (success) {
        return (
            <Box sx={{ py: 10, bgcolor: 'background.default', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
                <Container maxWidth="sm">
                    <Paper elevation={3} sx={{ p: 6, borderRadius: 3, textAlign: 'center' }}>
                        <Typography variant="h4" color="success.main" gutterBottom>
                            Success!
                        </Typography>
                        <Typography variant="body1">
                            Your account has been created. Redirecting to sign in...
                        </Typography>
                    </Paper>
                </Container>
            </Box>
        );
    }

    return (
        <Box sx={{ py: 10, bgcolor: 'background.default', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
            <Container maxWidth="sm">
                <Paper elevation={3} sx={{ p: { xs: 4, md: 6 }, borderRadius: 3 }}>
                    <Box sx={{ textAlign: 'center', mb: 4 }}>
                        <Typography variant="h4" component="h1" gutterBottom fontWeight="700" color="primary">
                            Create an Account
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                            Join the emotional intelligence network
                        </Typography>
                    </Box>

                    {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

                    <form onSubmit={handleSubmit}>
                        <TextField
                            label="Full Name"
                            name="name"
                            fullWidth
                            required
                            margin="normal"
                            value={formData.name}
                            onChange={handleInputChange}
                            variant="outlined"
                        />
                        <TextField
                            label="Email"
                            type="email"
                            name="email"
                            fullWidth
                            required
                            margin="normal"
                            value={formData.email}
                            onChange={handleInputChange}
                            variant="outlined"
                        />
                        <TextField
                            label="Password"
                            type="password"
                            name="password"
                            fullWidth
                            required
                            margin="normal"
                            value={formData.password}
                            onChange={handleInputChange}
                            variant="outlined"
                        />

                        {/* Password Strength Indicator */}
                        {formData.password && (
                            <Box sx={{ mt: 1, mb: 2 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                    <Typography variant="caption" color="text.secondary">Password Strength</Typography>
                                    <Typography variant="caption" color={`${getStrengthColor()}.main`}>
                                        {strength < 50 ? 'Weak' : strength < 100 ? 'Fair' : 'Strong'}
                                    </Typography>
                                </Box>
                                <LinearProgress
                                    variant="determinate"
                                    value={strength}
                                    color={getStrengthColor() as "primary" | "secondary" | "error" | "info" | "success" | "warning"}
                                    sx={{ height: 6, borderRadius: 3 }}
                                />
                            </Box>
                        )}

                        <TextField
                            label="Confirm Password"
                            type="password"
                            name="confirmPassword"
                            fullWidth
                            required
                            margin="normal"
                            value={formData.confirmPassword}
                            onChange={handleInputChange}
                            variant="outlined"
                        />

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            color="primary"
                            size="large"
                            disabled={loading}
                            sx={{ py: 1.5, fontSize: '1.1rem', mt: 4, mb: 3 }}
                        >
                            {loading ? 'Creating Account...' : 'Sign Up'}
                        </Button>

                        <Box sx={{ textAlign: 'center' }}>
                            <Typography variant="body2" color="text.secondary">
                                Already have an account?{' '}
                                <MuiLink component={Link} href="/users/sign_in" color="secondary.main" fontWeight={600} underline="hover">
                                    Sign in
                                </MuiLink>
                            </Typography>
                        </Box>
                    </form>
                </Paper>
            </Container>
        </Box>
    );
}
