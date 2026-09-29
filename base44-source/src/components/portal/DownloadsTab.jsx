import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Download, FileText, BookOpen, RefreshCw, FolderOpen } from 'lucide-react';

export default function DownloadsTab({ userEmail }) {
  const { data: courses = [], isLoading } = useQuery({
    queryKey: ['userCoursesDownloads', userEmail],
    queryFn: () => base44.entities.UserCourse.filter({ user_email: userEmail, status: 'active' }),
    enabled: !!userEmail,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20 gap-3 text-muted-foreground">
        <RefreshCw className="w-5 h-5 animate-spin" /> Letölthető anyagok betöltése...
      </div>
    );
  }

  const allFiles = courses.flatMap(course =>
    (course.download_files || []).map(f => ({ ...f, courseName: course.course_name }))
  );

  if (allFiles.length === 0) {
    return (
      <div className="text-center py-20">
        <FolderOpen className="w-14 h-14 mx-auto mb-4 text-light-orange opacity-60" />
        <h3 className="text-lg font-bold text-graphite mb-2">Még nincsenek letölthető anyagaid</h3>
        <p className="text-muted-foreground text-sm max-w-sm mx-auto">
          A megvásárolt tanfolyamokhoz kapcsolódó munkafüzetek, prezentációk és segédletek itt jelennek meg.
        </p>
      </div>
    );
  }

  // Group by course
  const byCourse = courses
    .filter(c => c.download_files && c.download_files.length > 0)
    .map(c => ({ courseName: c.course_name, files: c.download_files }));

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">{allFiles.length} letölthető anyag, {byCourse.length} tanfolyamhoz</p>
      {byCourse.map((group, gi) => (
        <div key={gi} className="bg-white border border-soft-border rounded-2xl overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-soft-border bg-sandstone/50">
            <BookOpen className="w-4 h-4 text-pulse-orange" />
            <h3 className="font-bold text-graphite text-sm">{group.courseName}</h3>
          </div>
          <div className="divide-y divide-soft-border">
            {group.files.map((file, fi) => (
              <div key={fi} className="flex items-center justify-between gap-3 px-5 py-3.5 hover:bg-sandstone/30 transition-colors">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-light-orange flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4 text-pulse-orange" />
                  </div>
                  <span className="text-sm font-medium text-graphite truncate">{file.label}</span>
                </div>
                <a href={file.url} target="_blank" rel="noopener noreferrer" download
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-deep-purple hover:text-pulse-orange transition-colors shrink-0 bg-sandstone hover:bg-light-orange px-3 py-1.5 rounded-lg border border-soft-border">
                  <Download className="w-3.5 h-3.5" /> Letöltés
                </a>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}