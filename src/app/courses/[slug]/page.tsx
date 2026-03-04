'use client';

import * as React from 'react';
import { notFound } from 'next/navigation';
import { Box, Container, Typography, Button, Grid, Paper, Avatar, Divider, Chip } from '@mui/material';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import Link from 'next/link';

// Using mock data. In a real app this would likely come from an API or DB.
import { mockCourses, mockLessons } from '@/lib/mockData';

// Note: generateStaticParams is ignored in Client Components if not exported from a Server Component 
// but since this is the page file, we can keep it for build optimization if needed, 
// though typically it lives in a Server Component. 
// However, the error is specifically about the 'component={Link}' prop.

export default function CourseDetail({ params }: { params: React.Usable<{ slug: string }> }) {
    const { slug } = React.use(params);
    const course = mockCourses.find((c) => c.slug === slug);

    if (!course) {
        notFound();
    }

    const courseLessons = mockLessons[course.id] || [];

    return (
        <Box sx={{ pb: 10, bgcolor: 'background.default', minHeight: '100vh' }}>
            {/* Hero Section */}
            <Box sx={{ bgcolor: 'primary.dark', color: 'white', py: { xs: 6, md: 10 } }}>
                <Container maxWidth="lg">
                    <Grid container spacing={4} alignItems="center">
                        <Grid size={{ xs: 12, md: 7 }}>
                            <Box sx={{ mb: 2 }}>
                                <Chip label={course.category} color="secondary" sx={{ color: 'white' }} />
                                {course.tags.map(tag => (
                                    <Chip key={tag} label={tag} variant="outlined" sx={{ color: 'white', borderColor: 'white', ml: 1 }} />
                                ))}
                            </Box>
                            <Typography variant="h2" component="h1" gutterBottom sx={{ color: 'white' }}>
                                {course.title}
                            </Typography>
                            <Typography variant="h6" sx={{ mb: 4, fontWeight: 400, opacity: 0.9 }}>
                                {course.shortDescription}
                            </Typography>
                            <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                Instructor: {course.instructor}
                            </Typography>
                            <Typography variant="body1" sx={{ mb: 4 }}>
                                Duration: {course.duration}
                            </Typography>

                            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                <Button
                                    variant="contained"
                                    color="secondary"
                                    size="large"
                                    component={Link}
                                    href={`/users/sign_in?redirect=/courses/take/${course.slug}/texts/${courseLessons[0]?.id || 'start'}`}
                                    sx={{ px: 4, py: 1.5, fontSize: '1.1rem' }}
                                >
                                    Enroll Now - {course.price === 0 ? 'Free' : `$${course.price}`}
                                </Button>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 12, md: 5 }}>
                            <Box
                                component="img"
                                src={course.imageUrl}
                                alt={course.title}
                                sx={{
                                    width: '100%',
                                    borderRadius: 4,
                                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.4)'
                                }}
                            />
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Main Content Area */}
            <Container maxWidth="lg" sx={{ mt: 8 }}>
                <Grid container spacing={6}>
                    {/* Left Column: Description & Curriculum */}
                    <Grid size={{ xs: 12, md: 8 }}>
                        <Typography variant="h4" gutterBottom sx={{ color: 'primary.main', fontWeight: 600 }}>
                            Course Overview
                        </Typography>
                        <Typography variant="body1" paragraph>
                            {course.description}
                        </Typography>

                        <Divider sx={{ my: 6 }} />

                        <Typography variant="h4" gutterBottom sx={{ color: 'primary.main', fontWeight: 600 }}>
                            Curriculum
                        </Typography>
                        <Paper elevation={0} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', overflow: 'hidden', mt: 3 }}>
                            {courseLessons.map((lesson, index) => (
                                <Box key={lesson.id}>
                                    <Box
                                        sx={{
                                            p: 3,
                                            display: 'flex',
                                            alignItems: 'center',
                                            '&:hover': { bgcolor: 'action.hover' }
                                        }}
                                    >
                                        <PlayCircleOutlineIcon color="primary" sx={{ mr: 2, fontSize: 28 }} />
                                        <Box sx={{ flexGrow: 1 }}>
                                            <Typography variant="subtitle1" fontWeight="600">
                                                {index + 1}. {lesson.title}
                                            </Typography>
                                        </Box>
                                        <Typography variant="body2" color="text.secondary">
                                            {lesson.duration}
                                        </Typography>
                                    </Box>
                                    {index < courseLessons.length - 1 && <Divider />}
                                </Box>
                            ))}
                            {courseLessons.length === 0 && (
                                <Box p={3}>
                                    <Typography color="text.secondary">Curriculum content is not available yet.</Typography>
                                </Box>
                            )}
                        </Paper>
                    </Grid>

                    {/* Right Column: Key Features / Instructor */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: '1px solid', borderColor: 'divider', mb: 4, position: 'sticky', top: 100 }}>
                            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                                Course Includes
                            </Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, my: 3 }}>
                                {['Full lifetime access', 'Certificate of completion', 'Access on mobile and TV', 'Interactive exercises'].map((feature, i) => (
                                    <Box key={i} sx={{ display: 'flex', alignItems: 'center' }}>
                                        <CheckCircleOutlineIcon color="primary" sx={{ mr: 2 }} />
                                        <Typography variant="body1">{feature}</Typography>
                                    </Box>
                                ))}
                            </Box>
                        </Paper>

                        <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
                            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                                Your Instructor
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', mt: 3 }}>
                                <Avatar sx={{ width: 64, height: 64, mr: 2, bgcolor: 'secondary.main' }}>
                                    {course.instructor.charAt(0)}
                                </Avatar>
                                <Box>
                                    <Typography variant="subtitle1" fontWeight="600">
                                        {course.instructor}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        Lead Educator
                                    </Typography>
                                </Box>
                            </Box>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}
