'use client';

import { Box, Container, Typography, Button, Grid, Card, CardContent, CardMedia } from '@mui/material';
import Link from 'next/link';
import { mockCourses } from '@/lib/mockData';

export default function Home() {
  const featuredCourses = mockCourses.slice(0, 3);

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          py: { xs: 8, md: 12 },
          textAlign: 'center'
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h1" gutterBottom sx={{ color: 'white' }}>
            Transform Your World with Emotional Intelligence
          </Typography>
          <Typography variant="h5" sx={{ mb: 4, fontWeight: 400, opacity: 0.9 }}>
            Join the world's leading community of change-makers using EQ to create positive impact.
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            size="large"
            component={Link}
            href="/collections"
            sx={{ px: 4, py: 1.5, fontSize: '1.1rem' }}
          >
            Explore Courses
          </Button>
        </Container>
      </Box>

      {/* Featured Courses */}
      <Box sx={{ py: 8, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Typography variant="h2" align="center" gutterBottom sx={{ mb: 6 }}>
            Featured Certifications
          </Typography>
          <Grid container spacing={4}>
            {featuredCourses.map((course) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={course.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.2s',
                    '&:hover': {
                      transform: 'translateY(-4px)'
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
                        variant="outlined"
                        component={Link}
                        href={`/courses/${course.slug}`}
                      >
                        View Details
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ textAlign: 'center', mt: 6 }}>
            <Button
              variant="text"
              color="primary"
              component={Link}
              href="/collections"
              size="large"
            >
              View All Courses &rarr;
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
