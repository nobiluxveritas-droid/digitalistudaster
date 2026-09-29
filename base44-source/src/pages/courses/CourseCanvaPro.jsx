import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseCanvaPro() {
  const course = getCourseBySlug('canva-pro');
  return <CourseDetailPage course={course} />;
}