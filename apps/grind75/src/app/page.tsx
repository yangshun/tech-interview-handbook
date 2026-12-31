import { Suspense } from 'react';
import QuestionsPage from '../components/questions/questions-page';

export default function Page() {
  return (
    <Suspense fallback={<div className="h-screen w-full" />}>
      <QuestionsPage />
    </Suspense>
  );
}
