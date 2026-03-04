'use client';

import React, { useState, useEffect } from 'react';
import { notFound, useParams, useRouter } from 'next/navigation';
import {
    Box,
    Drawer,
    List,
    ListItem,
    ListItemText,
    ListItemButton,
    Typography,
    Button,
    Divider,
    LinearProgress,
    IconButton,
    IconButtonProps,
    styled,
    useTheme,
    useMediaQuery
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

// Import mocks
import { mockCourses, mockLessons } from '@/lib/mockData';

const drawerWidth = 320;

const Main = styled('main', { shouldForwardProp: (prop) => prop !== 'open' })<{
    open?: boolean;
}>(({ theme, open }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create('margin', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: `-${drawerWidth}px`,
    ...(open && {
        transition: theme.transitions.create('margin', {
            easing: theme.transitions.easing.easeOut,
            duration: theme.transitions.duration.enteringScreen,
        }),
        marginLeft: 0,
    }),
}));

export default function LessonView() {
    const params = useParams();
    const router = useRouter();
    const courseSlug = params.course as string;
    const lessonIdParam = params.lesson as string;

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const [open, setOpen] = useState(!isMobile);
    const [completedLessons, setCompletedLessons] = useState<Record<string, boolean>>({});

    useEffect(() => {
        // Check if user is logged in (mock)
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        if (!isLoggedIn) {
            window.location.href = `/users/sign_in?redirect=/courses/take/${courseSlug}/texts/${lessonIdParam}`;
        }

        // Load progress from local storage
        const savedProgress = localStorage.getItem(`progress_${courseSlug}`);
        if (savedProgress) {
            setCompletedLessons(JSON.parse(savedProgress));
        }
    }, [courseSlug, lessonIdParam]);

    // Find course and lessons
    const course = mockCourses.find(c => c.slug === courseSlug);

    if (!course) {
        return <Box p={4} textAlign="center"><Typography variant="h5">Course not found.</Typography></Box>;
    }

    const courseLessons = mockLessons[course.id] || [];

    if (courseLessons.length === 0) {
        return <Box p={4} textAlign="center"><Typography variant="h5">No lessons available for this course.</Typography></Box>;
    }

    // Find current lesson or default to first
    const currentLessonIndex = courseLessons.findIndex(l => l.id === lessonIdParam);
    const currentLesson = currentLessonIndex >= 0 ? courseLessons[currentLessonIndex] : courseLessons[0];
    const activeIndex = currentLessonIndex >= 0 ? currentLessonIndex : 0;

    // Handle previous / next navigation
    const isFirstLesson = activeIndex === 0;
    const isLastLesson = activeIndex === courseLessons.length - 1;

    const navigateToLesson = (id: string) => {
        router.push(`/courses/take/${courseSlug}/texts/${id}`);
    };

    const handleMarkComplete = () => {
        const newCompleted = { ...completedLessons, [currentLesson.id]: true };
        setCompletedLessons(newCompleted);
        localStorage.setItem(`progress_${courseSlug}`, JSON.stringify(newCompleted));

        if (!isLastLesson) {
            navigateToLesson(courseLessons[activeIndex + 1].id);
        }
    };

    const handleDrawerToggle = () => {
        setOpen(!open);
    };

    const completedCount = Object.keys(completedLessons).length;
    const progressPercent = Math.round((completedCount / courseLessons.length) * 100);

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', pt: { xs: 7, sm: 8 } }}>
            <Drawer
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    '& .MuiDrawer-paper': {
                        width: drawerWidth,
                        boxSizing: 'border-box',
                        top: { xs: 56, sm: 64 }, // Offset by Navbar height
                        height: { xs: 'calc(100% - 56px)', sm: 'calc(100% - 64px)' },
                        zIndex: theme.zIndex.appBar - 1,
                        position: 'fixed'
                    },
                }}
                variant={isMobile ? "temporary" : "persistent"}
                anchor="left"
                open={open}
                onClose={handleDrawerToggle}
                ModalProps={{
                    keepMounted: true, // Better open performance on mobile.
                }}
            >
                <Box sx={{ p: 2, bgcolor: 'background.default', borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="subtitle1" fontWeight="bold" noWrap title={course.title}>
                        {course.title}
                    </Typography>
                    <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Typography variant="caption" color="text.secondary">
                            {progressPercent}% Complete
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            {completedCount}/{courseLessons.length}
                        </Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={progressPercent} sx={{ mt: 1, height: 6, borderRadius: 3 }} />
                </Box>

                <List sx={{ pt: 0 }}>
                    {courseLessons.map((lesson, index) => {
                        const isCompleted = !!completedLessons[lesson.id];
                        const isActive = lesson.id === currentLesson.id;

                        return (
                            <React.Fragment key={lesson.id}>
                                <ListItem disablePadding>
                                    <ListItemButton
                                        selected={isActive}
                                        onClick={() => navigateToLesson(lesson.id)}
                                        sx={{
                                            pl: 3,
                                            borderLeft: isActive ? 4 : 4,
                                            borderColor: isActive ? 'primary.main' : 'transparent',
                                            bgcolor: isActive ? 'action.selected' : 'inherit'
                                        }}
                                    >
                                        {isCompleted ? (
                                            <CheckCircleIcon color="primary" sx={{ mr: 2, fontSize: 20 }} />
                                        ) : (
                                            <RadioButtonUncheckedIcon color="action" sx={{ mr: 2, fontSize: 20 }} />
                                        )}
                                        <ListItemText
                                            primary={`${index + 1}. ${lesson.title}`}
                                            primaryTypographyProps={{
                                                variant: 'body2',
                                                fontWeight: isActive ? 600 : 400,
                                                color: isActive ? 'text.primary' : 'text.secondary'
                                            }}
                                        />
                                    </ListItemButton>
                                </ListItem>
                                {index < courseLessons.length - 1 && <Divider component="li" />}
                            </React.Fragment>
                        );
                    })}
                </List>
            </Drawer>

            <Main open={open} sx={{ display: 'flex', flexDirection: 'column', p: { xs: 2, md: 4 } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                    {!open && (
                        <IconButton
                            color="inherit"
                            aria-label="open drawer"
                            onClick={handleDrawerToggle}
                            edge="start"
                            sx={{ mr: 2 }}
                        >
                            <MenuOpenIcon />
                        </IconButton>
                    )}
                    <Typography variant="h4" component="h1" fontWeight="600">
                        {currentLesson.title}
                    </Typography>
                </Box>

                <Box
                    sx={{
                        flexGrow: 1,
                        bgcolor: 'background.paper',
                        p: { xs: 3, md: 6 },
                        borderRadius: 3,
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
                        mb: 4
                    }}
                >
                    {/* Injecting un-sanitized mock HTML here for demonstration. In a real app this must be sanitized or parsed safely. */}
                    <div dangerouslySetInnerHTML={{ __html: currentLesson.content }} style={{ fontFamily: theme.typography.fontFamily }} />
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto', borderTop: 1, borderColor: 'divider', pt: 3 }}>
                    <Button
                        disabled={isFirstLesson}
                        onClick={() => navigateToLesson(courseLessons[activeIndex - 1].id)}
                        startIcon={<ChevronLeftIcon />}
                        variant="outlined"
                    >
                        Previous
                    </Button>

                    <Button
                        variant="contained"
                        color="primary"
                        size="large"
                        onClick={handleMarkComplete}
                        sx={{ px: { xs: 2, md: 4 } }}
                    >
                        {completedLessons[currentLesson.id] ? (isLastLesson ? 'Course Completed' : 'Next Lesson') : 'Mark Complete & Continue'}
                    </Button>

                    <Button
                        disabled={isLastLesson}
                        onClick={() => navigateToLesson(courseLessons[activeIndex + 1].id)}
                        endIcon={<ChevronRightIcon />}
                        variant="outlined"
                    >
                        Next
                    </Button>
                </Box>
            </Main>
        </Box>
    );
}
