import React from 'react';
import CourseDetailPage from '../../components/shared/CourseDetailPage';
import { getCourseBySlug } from '../../lib/courseData';

export default function CourseYoutubeFotokWallet() {
  const course = getCourseBySlug('youtube-fotok-wallet');
  return <CourseDetailPage course={course} />;
}