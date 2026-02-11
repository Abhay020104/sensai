"use client"

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import React from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { useState } from 'react';
import { format } from 'date-fns';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import QuizResult from './quiz-result';

const QuizList = ({assesments}) => {
    const router = useRouter();
    const [selectedQuiz, setSelectedQuiz] = useState(null);

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle className="gradient gradient-title text-3xl md:text-4xl">
                    Recent Quizzes
                </CardTitle>
                <CardDescription>Review your past quiz performance</CardDescription>
            </div>

            <Button onClick={() => router.push("/interview/mock")}>
                Start New Quiz
            </Button>
        </CardHeader>
        <CardContent>
            <div className='space-y-4'>
                {assesments.map((assesment, i)=>{
                    return (
                        <Card 
                            key={assesment.id}
                            className="cursor-pointer hover:bg-muted/50 transition-colors"
                            onClick={() => setSelectedQuiz(assesment)}
                        >
                            <CardHeader>
                                <CardTitle>Quiz {i+1}</CardTitle>
                                <CardDescription className="flex justify-between w-full">
                                    <div>Score: {assesment.quizscore.toFixed(1)}%</div>
                                    <div>
                                        {format(
                                            new Date(assesment.createdAt),
                                            "MMMM dd, yyyy HH:mm"
                                        )}
                                    </div>
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className='text-sm text-muted-foreground'>
                                    {assesment.improvementTip}
                                </p>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>
        </CardContent>
        </Card>

        <Dialog open={!!selectedQuiz} onOpenChange={() => setSelectedQuiz(null)}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle></DialogTitle>
                </DialogHeader>
                <QuizResult
                    result={selectedQuiz}
                    onStartNew={() => router.push("/interview/mock")}
                    hideStartNew
                />
            </DialogContent>
            </Dialog>
    </>
  )
}

export default QuizList
