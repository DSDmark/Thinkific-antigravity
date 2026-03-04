'use client';

import React, { useEffect, useState } from 'react';
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    CardMedia,
    Button,
    LinearProgress,
    Paper
} from '@mui/material';
import Link from 'next/link';
import { mockCourses, Course } from '@/lib/mockData';

export default function Enrollments() {
    const [enrolledCourses, setEnrolledCourses] = useState<(Course & { progress: number })[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Quick mock of checking auth status and getting enrolled courses.
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

        if (!isLoggedIn) {
            window.location.href = '/users/sign_in';
            return;
        }

        setTimeout(() => {
            // For demonstration, arbitrarily picking the first 2 mock courses
            // In a real application, you'd fetch from an API based on userId.
            const enrolled = mockCourses.slice(0, 2).map(c => ({
                ...c,
                progress: Math.floor(Math.random() * 80) + 10 // Random mock progress between 10-90%
            }));
            setEnrolledCourses(enrolled);
            setLoading(false);
        }, 500);
    }, []);

    if (loading) {
        return (
            <Box sx={{ py: 10, textAlign: 'center' }}>
                <Typography variant="h6" color="text.secondary">Loading your dashboard...</Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ py: 8, bgcolor: 'background.default', minHeight: '80vh' }}>
            <Container maxWidth="lg">
                <Typography variant="h2" gutterBottom sx={{ mb: 6 }}>
                    My Dashboard
                </Typography>

                {enrolledCourses.length === 0 ? (
                    <Paper elevation={0} sx={{ p: 6, textAlign: 'center', borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
                        <Typography variant="h5" color="text.secondary" gutterBottom>
                            You aren't enrolled in any courses yet.
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 4 }}>
                            Start your emotional intelligence journey today.
                        </Typography>
                        <Button variant="contained" component={Link} href="/collections" size="large">
                            Browse Courses
                        </Button>
                    </Paper>
                ) : (
                    <Grid container spacing={4}>
                        {enrolledCourses.map((course) => (
                            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={course.id}>
                                <Card
                                    sx={{
                                        height: '100%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                    }}
                                >
                                    <CardMedia
                                        component="img"
                                        height="180"
                                        image={course.imageUrl}
                                        alt={course.title}
                                    />
                                    <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                                        <Typography gutterBottom variant="h6" component="h2" sx={{ fontWeight: 600, lineHeight: 1.3 }}>
                                            {course.title}
                                        </Typography>

                                        <Box sx={{ mt: 'auto', pt: 2 }}>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                                <Typography variant="caption" color="text.secondary">
                                                    Progress
                                                </Typography>
                                                <Typography variant="caption" color="primary.main" fontWeight={600}>
                                                    {course.progress}%
                                                </Typography>
                                            </Box>
                                            <LinearProgress
                                                variant="determinate"
                                                value={course.progress}
                                                sx={{ height: 8, borderRadius: 4, mb: 3 }}
                                            />
                                            <Button
                                                fullWidth
                                                variant="contained"
                                                color="primary"
                                                component={Link}
                                                href={`/courses/take/${course.slug}/texts/mock-start`}
                                            >
                                                Continue Learning
                                            </Button>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                )}
            </Container>
        </Box>
    );
}
