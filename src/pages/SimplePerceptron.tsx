// Imports
import { useEffect, useRef, useState } from "react";

// Components
import Chart, { type ChartData } from "@/components/Chart";
import Perceptron from "@/classes/Perceptron";

// Styles
const inputStyle = "bg-gray-800 text-white p-2 rounded mb-4";
const buttonStyle = "bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer";
const submitBtnStyle = "bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded cursor-pointer";

const FUNCTION_LABEL = "f(x) = 2x + 1";
function f(x: number): number {
  return 2 * x + 1;
}

const initialChartData: ChartData = {
  data1: [],
  data2: [],
  line1Fx: f,
  range: { xMin: 0, xMax: 1, yMin: 0, yMax: f(1) },
};



function SimplePerceptron() {
  const [chartData, setChartData] = useState<ChartData>(initialChartData);

  const [dotsNumber, setDotsNumber] = useState(100);
  const [learningRate, setLearningRate] = useState(0.01);
  const [trainEpochs, setTrainEpochs] = useState(100);

  // Temporary state for chart range
  const [range, setRange] = useState(initialChartData.range);

  // Perceptron data
  const [weights, setWeights] = useState<number[]>([]);
  const [errorCount, setErrorCount] = useState<number>(0);
  const [trainedEpochs, setTrainedEpochs] = useState<number>(0);
  const [iterations, setIterations] = useState<number>(0);

  // Initialize perceptron
  const perceptron = useRef<Perceptron>(
    new Perceptron(2, learningRate)
  );

  useEffect(() => {
    // Set initial weights after perceptron is created
    setWeights(perceptron.current.getWeights());
  }, []);

  const getTargetList = (dataSet = chartData.data1.concat(chartData.data2)) => {
    const targetList: number[] = [];
    for (const point of dataSet) {
      const target = point.y > f(point.x) ? 1 : 0;
      targetList.push(target);
    }
    return targetList;
  }
  
  const trainPerceptronForEpochs = (epochs: number) => {
    perceptron.current.trainForEpochs(
      chartData.data1.concat(chartData.data2).map(point => [point.x, point.y]),
      getTargetList(),
      epochs
    );
    afterTrain();
  }

  const trainPerceptronUntilConvergence = () => {
    perceptron.current.trainUntilConvergence(
      chartData.data1.concat(chartData.data2).map(point => [point.x, point.y]),
      getTargetList()
    );
    afterTrain();
  }

  const updatePointsData = (fx: (x: number) => number) => {
    // Updating data1 and data2 to reflect the new decision boundary
    const totalData = chartData.data1.concat(chartData.data2);
    const newData1 = totalData.filter(point => point.y > fx(point.x));
    const newData2 = totalData.filter(point => point.y <= fx(point.x));

    setChartData((prevData) => ({
      ...prevData,
      data1: newData1,
      data2: newData2,
    }));
  }

  const afterTrain = () => {
    // Update error count after training
    setErrorCount(perceptron.current.getErrorCount(
      chartData.data1.concat(chartData.data2).map(point => [point.x, point.y]),
      getTargetList()
    ));

    // Update weights after training
    setWeights(perceptron.current.getWeights());

    // Update trained epochs and iterations
    setTrainedEpochs(perceptron.current.getTrainedEpochs());
    setIterations(perceptron.current.getIterations());

    // Update decision boundary line
    const decisionBoundaryFx = (x: number) => perceptron.current.getDecisionBoundary(x);
    setChartData((prevData) => ({ ...prevData, line2Fx: decisionBoundaryFx, }));

    updatePointsData(decisionBoundaryFx);
  };

  const resetPerceptron = () => {
    perceptron.current = new Perceptron(2, learningRate);
    setWeights(perceptron.current.getWeights());
    setChartData((prevData) => ({ ...prevData, line2Fx: undefined }));
    setErrorCount(0);
    setTrainedEpochs(0);
    setIterations(0);
  };


  // Update perceptron learning rate when it changes
  useEffect(() => {
    perceptron.current.setLearningRate(learningRate);
  }, [learningRate]);


  const updateRangeFrom = (xMin: number) => {
    setRange((prevRange) => ({
      ...prevRange,
      xMin: xMin,
      yMin: xMin, // Update yMin based on the new xMin
    }));
  }

  const updateRangeTo = (xMax: number) => {
    setRange((prevRange) => ({
      ...prevRange,
      xMax: xMax,
      yMax: f(xMax), // Update yMax based on the new xMax
    }));
  }

  const generateRandomData = () => {
    const newData = Array.from({ length: dotsNumber }, () => ({
      x: Math.random() * (range.xMax - range.xMin) + range.xMin,
      y: Math.random() * (range.yMax - range.yMin) + range.yMin,
    }));

    const func = (trainedEpochs > 0) ? (x: number) => perceptron.current.getDecisionBoundary(x) : f;

    const data1 = newData.filter(point => point.y > func(point.x));
    const data2 = newData.filter(point => point.y <= func(point.x));

    return { data1, data2 };
  };

  const updateChart = () => {
    const newData = generateRandomData();

    trainedEpochs > 0 && setErrorCount(perceptron.current.getErrorCount(
      newData.data1.concat(newData.data2).map(point => [point.x, point.y]),
      getTargetList(newData.data1.concat(newData.data2))
    ));

    setChartData({
      data1: newData.data1,
      data2: newData.data2,
      line1Fx: f,
      line2Fx: trainedEpochs > 0 ? (x: number) => perceptron.current.getDecisionBoundary(x) : undefined,
      range: range,
    });
  }


  return (
    <div className="flex flex-col items-center justify-center text-white gap-5">
      <h1 className="text-4xl font-bold mb-8">Perceptron Visualization</h1>
      <div className="flex items-center justify-center w-full h-full gap-8">
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">Perceptron Manipulation</h2>
          <p>Dots number: <input type="number" className={inputStyle} value={dotsNumber} onChange={(e) => setDotsNumber(parseInt(e.target.value))} /></p>
          <p>Chart X Axis range: <input style={{ width: '100px', marginRight: '5px' }} type="number" className={inputStyle} value={range.xMin} onChange={(e) => updateRangeFrom(parseFloat(e.target.value))} /> To
            <input style={{ width: '100px', marginLeft: '5px' }} type="number" className={inputStyle} value={range.xMax} onChange={(e) => updateRangeTo(parseFloat(e.target.value))} /></p>
          <input type="button" className={buttonStyle} onClick={() => updateChart()} value="Update Chart" />

          {/* Spacer */}
          <div className="h-5"></div>

          <p>Learning rate: <input type="number" className={inputStyle} value={learningRate} onChange={(e) => setLearningRate(parseFloat(e.target.value))} /></p>
          <p>Train epochs: <input type="number" className={inputStyle} value={trainEpochs} onChange={(e) => setTrainEpochs(parseInt(e.target.value))} /></p>
          <div className="flex gap-2">
            <input type="button" className={submitBtnStyle} onClick={() => trainPerceptronForEpochs(trainEpochs)} value="Train Perceptron" />
            <input type="button" className={submitBtnStyle} onClick={() => trainPerceptronUntilConvergence()} value="Train Until Convergence" />
          </div>
          <input type="button" className={buttonStyle} onClick={() => resetPerceptron()} value="Reset Perceptron" />

          <h2 className="text-2xl font-semibold">Data</h2>
          <p>Function: {FUNCTION_LABEL}</p>
          <p>Weights: {weights.map((w) => w.toFixed(6)).join(', ')}</p>
          <p>Error Count: {errorCount}</p>
          <p>Trained Epochs: {trainedEpochs}</p>
          <p>Iterations: {iterations}</p>
        </div>

        <Chart chartData={chartData} />

      </div>
    </div>
  );
}

export default SimplePerceptron;
