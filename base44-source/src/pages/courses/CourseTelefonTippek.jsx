import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseTelefonTippek() {
  const course = getCourseBySlug('android-iphone-tippek');
  return <CourseDetailPage course={course} />;
}