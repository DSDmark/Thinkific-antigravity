'use client';

import React, { useState, useMemo } from 'react';
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    CardMedia,
    Button,
    TextField,
    MenuItem,
    Select,
    InputLabel,
    FormControl,
    Pagination,
    Skeleton
} from '@mui/material';
import Link from 'next/link';
import { mockCourses } from '@/lib/mockData';

const ITEMS_PER_PAGE = 6;

export default function Collections() {
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);

    // Extract unique categories
    const categories = useMemo(() => {
        const cats = new Set(mockCourses.map(c => c.category));
        return ['All', ...Array.from(cats)];
    }, []);

    const filteredCourses = useMemo(() => {
        return mockCourses.filter((course) => {
            const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                course.description.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = categoryFilter === 'All' || course.category === categoryFilter;
            return matchesSearch && matchesCategory;
        });
    }, [searchTerm, categoryFilter]);

    const pageCount = Math.ceil(filteredCourses.length / ITEMS_PER_PAGE);
    const currentCourses = filteredCourses.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

    const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
        setPage(value);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <Box sx={{ py: 6, bgcolor: 'background.default', minHeight: '80vh' }}>
            <Container maxWidth="lg">
                <Typography variant="h2" gutterBottom>
                    All Courses
                </Typography>

                {/* Filters and Search */}
                <Grid container spacing={2} sx={{ mb: 6 }}>
                    <Grid size={{ xs: 12, sm: 8, md: 6 }}>
                        <TextField
                            fullWidth
                            label="Search courses..."
                            variant="outlined"
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setPage(1);
                            }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4, md: 3 }}>
                        <FormControl fullWidth>
                            <InputLabel>Category</InputLabel>
                            <Select
                                value={categoryFilter}
                                label="Category"
                                onChange={(e) => {
                                    setCategoryFilter(e.target.value);
                                    setPage(1);
                                }}
                            >
                                {categories.map(cat => (
                                    <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>

                {/* Course Grid */}
                <Grid container spacing={4}>
                    {loading ? (
                        Array.from(new Array(6)).map((_, index) => (
                            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                                    <Skeleton variant="rectangular" height={200} />
                                    <CardContent sx={{ flexGrow: 1 }}>
                                        <Skeleton variant="text" height={40} />
                                        <Skeleton variant="text" height={20} />
                                        <Skeleton variant="text" width="60%" />
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))
                    ) : currentCourses.length > 0 ? (
                        currentCourses.map((course) => (
                            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={course.id}>
                                <Card
                                    sx={{
                                        height: '100%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        transition: 'transform 0.2s, box-shadow 0.2s',
                                        '&:hover': {
                                            transform: 'translateY(-4px)',
                                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
                                        }
                                    }}
                                >
                                    <CardMedia
                                        component="img"
                                        height="200"
                                        image={course.imageUrl}
                                        alt={course.title}
                                    />
                                    <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                                        <Typography gutterBottom variant="h5" component="h2" sx={{ fontWeight: 600 }}>
                                            {course.title}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, flexGrow: 1 }}>
                                            {course.shortDescription}
                                        </Typography>
                                        <Box sx={{ mt: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <Typography variant="h6" color="primary.main">
                                                {course.price === 0 ? 'Free' : `$${course.price}`}
                                            </Typography>
                                            <Button
                                                size="small"
                                                variant="contained"
                                                color="primary"
                                                component={Link}
                                                href={`/courses/${course.slug}`}
                                            >
                                                Details
                                            </Button>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))
                    ) : (
                        <Grid size={{ xs: 12 }}>
                            <Box sx={{ textAlign: 'center', py: 8 }}>
                                <Typography variant="h5" color="text.secondary">
                                    No courses found matching your criteria.
                                </Typography>
                                <Button
                                    sx={{ mt: 2 }}
                                    variant="outlined"
                                    onClick={() => {
                                        setSearchTerm('');
                                        setCategoryFilter('All');
                                    }}
                                >
                                    Clear Filters
                                </Button>
                            </Box>
                        </Grid>
                    )}
                </Grid>

                {/* Pagination */}
                {pageCount > 1 && (
                    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
                        <Pagination
                            count={pageCount}
                            page={page}
                            onChange={handlePageChange}
                            color="primary"
                            size="large"
                        />
                    </Box>
                )}
            </Container>
        </Box>
    );
}
