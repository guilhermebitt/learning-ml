import { useMemo } from 'react';
import { ComposedChart, Line, Scatter, XAxis, YAxis, CartesianGrid } from 'recharts';

export type Coordinate = {
    x: number;
    y: number;
};

export interface ChartData {
    data1: Coordinate[]
    data2: Coordinate[]
    line1Fx: (x: number) => number
    line2Fx?: (x: number) => number
    range: { xMin: number; xMax: number; yMin: number; yMax: number }
}

export interface ChartProps {
    chartData: ChartData
}

function Chart({ chartData }: ChartProps) {

    const getLineData = (lineFx: (x: number) => number) => {
        const { xMin, xMax } = chartData.range;
        const lineData: Coordinate[] = [
            { x: xMin, y: lineFx(xMin) },
            { x: xMax, y: lineFx(xMax) }
        ];

        return lineData;
    };

    const targetLineData = useMemo(() => {
        return getLineData(chartData.line1Fx);
    }, [chartData]);

    const decisionLineData = useMemo(() => {
        return chartData.line2Fx && getLineData(chartData.line2Fx);
    }, [chartData]);

    return (
        <ComposedChart
            data={chartData.data1.concat(chartData.data2)}
            style={{ width: '720px', height: '720px' }}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="x" type="number" domain={[chartData.range.xMin, chartData.range.xMax]} allowDataOverflow />
            <YAxis dataKey="y" type="number" domain={[chartData.range.yMin, chartData.range.yMax]} width={30} allowDataOverflow />

            <Scatter name="Data Points" data={chartData.data1} fill="#8884d8" isAnimationActive={false} />
            <Scatter name="Data Points" data={chartData.data2} fill="#d884a4" isAnimationActive={false} />

            <Line name="Target Function" type="linear" data={targetLineData} dataKey="y" stroke="#636363" dot={false} isAnimationActive={false} strokeDasharray="5 5" />
            {decisionLineData && <Line name="Decision Boundary" type="linear" data={decisionLineData} dataKey="y" stroke="#ff7300" dot={false} isAnimationActive={false} />}

        </ComposedChart>

    );
}

export default Chart;