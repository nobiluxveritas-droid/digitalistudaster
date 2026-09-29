import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseWebshopKihivas() {
  const course = getCourseBySlug('webshop-kihivas');
  return <CourseDetailPage course={course} />;
}