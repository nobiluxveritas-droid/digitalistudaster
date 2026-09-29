import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseShoprenterAlap() {
  const course = getCourseBySlug('shoprenter-admin-alap');
  return <CourseDetailPage course={course} />;
}