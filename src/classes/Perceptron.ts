class Perceptron {
    private no: number;
    private learnc: number;
    private bias: number;
    private trainedEpochs: number;
    private iterations: number;
    private weights: number[];

    constructor(inputsNumber: number, learningRate: number = 0.01) {
        if (inputsNumber <= 0 || !Number.isInteger(inputsNumber)) {
            throw new Error("inputsNumber must be a positive integer");
        }

        if (learningRate <= 0) {
            throw new Error("learningRate must be positive");
        }

        this.no = inputsNumber;
        this.learnc = learningRate;
        this.bias = 1;
        this.trainedEpochs = 0;
        this.iterations = 0;

        this.weights = Array.from(
            { length: inputsNumber + 1 },  // +1 for the bias weight
            () => Math.random() * 2 - 1  // Between -1 and 1
        );
    }

    private validateInputs(inputs: number[]) {
        if (inputs.length !== this.no) {
            throw new Error(`Expected ${this.no} inputs, received ${inputs.length}`);
        }
    }

    sum(values: number[]): number {
        this.validateInputs(values);

        let sum = 0;

        for (let i = 0; i < this.no; i++) {
            sum += values[i] * this.weights[i];
        }

        sum += this.bias * this.weights[this.no];

        return sum;
    }

    activate(values: number[], threshold: number = 0): 1 | 0 {
        return this.sum(values) > threshold ? 1 : 0;
    }

    calcError(inputs: number[], target: number): number {
        const guess = this.activate(inputs);
        return target - guess;
    }

    train(inputs: number[], target: number): void {
        if (target !== 0 && target !== 1) {
            throw new Error("Target must be 0 or 1");
        }

        const error = this.calcError(inputs, target);

        if (error === 0) {
            return; // No update needed
        }

        this.validateInputs(inputs);

        for (let i = 0; i < this.no; i++) {
            this.weights[i] += this.learnc * error * inputs[i];
        }

        // Update bias weight
        this.weights[this.no] += this.learnc * error * this.bias;
        this.iterations++;  // Increment the iteration count for each training step
    }

    trainForEpochs(inputs: number[][], targets: number[], epochs: number): void {
        if (inputs.length !== targets.length) {
            throw new Error("Inputs and targets must have the same length");
        }
        if (epochs <= 0 || !Number.isInteger(epochs)) {
            throw new Error("Epochs must be a positive integer");
        }

        for (let epoch = 0; epoch < epochs; epoch++) {
            // Early stopping if all predictions are correct
            let allCorrect = true;
            for (let i = 0; i < inputs.length; i++) {
                const error = this.calcError(inputs[i], targets[i]);
                if (error !== 0) {
                    allCorrect = false;
                    break;
                }
            }
            if (allCorrect) {
                break; // Stop training if all predictions are correct
            }

            // Train for one epoch
            for (let i = 0; i < inputs.length; i++) {
                this.train(inputs[i], targets[i]);
            }
            this.trainedEpochs++;
        }
    }

    trainUntilConvergence(inputs: number[][], targets: number[]): void {
        if (inputs.length !== targets.length) {
            throw new Error("Inputs and targets must have the same length");
        }

        let errorCount: number;

        // Verifying if the perceptron has already converged before starting the training loop
        errorCount = 0;
        for (let i = 0; i < inputs.length; i++) {
            const error = this.calcError(inputs[i], targets[i]);
            if (error !== 0) {
                errorCount++;
            }
        }

        if (errorCount === 0) {
            return; // Already converged, no training needed
        }
        do {
            errorCount = 0;
            this.trainedEpochs++;
            for (let i = 0; i < inputs.length; i++) {
                const error = this.calcError(inputs[i], targets[i]);
                if (error !== 0) {
                    this.train(inputs[i], targets[i]);
                    errorCount++;
                }
            }
        } while (errorCount > 0);
    }

    getDecisionBoundary(x: number): number {
        const [w1, w2, bias] = this.weights;

        if (Math.abs(w2) < 1e-10) {
            return NaN;
        }

        return -(w1 * x + bias) / w2;
    }

    getErrorCount(inputs: number[][], targets: number[]): number {
        let errorCount = 0;

        for (let i = 0; i < inputs.length; i++) {
            const error = this.calcError(inputs[i], targets[i]);
            if (error !== 0) {
                errorCount++;
            }
        }

        return errorCount;
    }

    getTrainedEpochs(): number {
        return this.trainedEpochs;
    }

    getIterations(): number {
        return this.iterations;
    }

    getWeights(): number[] {
        return [...this.weights];
    }

    setLearningRate(newLearningRate: number): void {
        if (newLearningRate <= 0) {
            throw new Error("Learning rate must be positive");
        }
        this.learnc = newLearningRate;
    }
}

export default Perceptron;