"use client"
import React, { useEffect, useState } from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { format } from 'date-fns';
import { LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Line } from 'recharts';

const PerformanceChart = ({ assesments }) => {
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        if (assesments) {
            const formattedData = assesments.map((assesment) => ({
                date: format(new Date(assesment.createdAt), "MMM dd HH:mm"),
                score: assesment.quizscore,
            }))

            setChartData(formattedData);
        }
    }, [assesments]);
  return (
      <Card>
        <CardHeader>
            <CardTitle className="gradient gradient-title text-3xl md:text-4xl">
                Performance Trend
            </CardTitle>
            <CardDescription>Your quiz scores over time</CardDescription>
        </CardHeader>
        <CardContent>
            <div className='h-[300px]'>
                <LineChart
                    style={{ width: '100%', height: '100%'}}
                    data={chartData}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" tickFormatter={(value) => format(new Date(value), "MMM dd")}/>
                    <YAxis domain={[0, 100]} />
                    <Tooltip 
                        content={({ active, payload }) => {
                            if (active && payload?.length) {
                                return (
                                    <div className='bg-background border rounded-lg p-2 shadow-md'>
                                        <p className='text-sm font-medium'>
                                            score: {payload[0].value}%
                                        </p>
                                        <p className='text-xs text-muted-foreground'>
                                            {payload[0].payload.date}
                                        </p>
                                    </div>
                                )
                            }
                        }}
                    />
                    <Line type="monotone" dataKey="score" stroke="var(--primary)" strokeWidth={2} />
                </LineChart>
            </div>
        </CardContent>
        </Card>
  )
}

export default PerformanceChart
