import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseTelefonIdosek() {
  const course = getCourseBySlug('okostelefon-kezeles-idosebbeknek');
  return <CourseDetailPage course={course} />;
}