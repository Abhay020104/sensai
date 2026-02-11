import { getAssesments } from '@/actions/interview';
import React from 'react'
import StatsCards from './_components/stats-cards';
import QuizList from './_components/quiz-list';
import PerformanceChart from './_components/performance-chart';

const InterviewPage = async () => {
  const assesments = await getAssesments();
  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h1 className='text-6xl font-bold gradient gradient-title mb-5'>
          Interview Preparation
        </h1>
      </div>

      <div className='space-y-6'>
        <StatsCards assesments={assesments} />
        <PerformanceChart assesments={assesments} />
        <QuizList assesments={assesments} />
      </div>
    </div>

  )
}

export default InterviewPage
