package models;

import java.util.ArrayList;
import java.util.List;

/**
 * Output data structure representing compilation & execution evaluation results.
 */
public class TestResult {
    public enum Status {
        ACCEPTED,
        WRONG_ANSWER,
        COMPILATION_ERROR,
        RUNTIME_ERROR,
        TIME_LIMIT_EXCEEDED,
        MEMORY_LIMIT_EXCEEDED
    }

    private Status overallStatus;
    private int passedCount;
    private int totalCount;
    private double executionTimeMs;
    private double memoryUsedKb;
    private String compilationError;
    private List<CaseResult> caseResults = new ArrayList<>();

    public static class CaseResult {
        private String testCaseId;
        private Status status;
        private String input;
        private String expectedOutput;
        private String actualOutput;
        private double timeMs;
        private boolean isHidden;
        private String errorMessage;

        public CaseResult() {}

        public CaseResult(String testCaseId, Status status, String input, String expectedOutput, String actualOutput, double timeMs, boolean isHidden) {
            this.testCaseId = testCaseId;
            this.status = status;
            this.input = input;
            this.expectedOutput = expectedOutput;
            this.actualOutput = actualOutput;
            this.timeMs = timeMs;
            this.isHidden = isHidden;
        }

        public String getTestCaseId() { return testCaseId; }
        public void setTestCaseId(String testCaseId) { this.testCaseId = testCaseId; }

        public Status getStatus() { return status; }
        public void setStatus(Status status) { this.status = status; }

        public String getInput() { return input; }
        public void setInput(String input) { this.input = input; }

        public String getExpectedOutput() { return expectedOutput; }
        public void setExpectedOutput(String expectedOutput) { this.expectedOutput = expectedOutput; }

        public String getActualOutput() { return actualOutput; }
        public void setActualOutput(String actualOutput) { this.actualOutput = actualOutput; }

        public double getTimeMs() { return timeMs; }
        public void setTimeMs(double timeMs) { this.timeMs = timeMs; }

        public boolean isHidden() { return isHidden; }
        public void setHidden(boolean hidden) { isHidden = hidden; }

        public String getErrorMessage() { return errorMessage; }
        public void setErrorMessage(String errorMessage) { this.errorMessage = errorMessage; }
    }

    public TestResult() {
        this.overallStatus = Status.COMPILATION_ERROR;
        this.passedCount = 0;
        this.totalCount = 0;
    }

    public Status getOverallStatus() { return overallStatus; }
    public void setOverallStatus(Status overallStatus) { this.overallStatus = overallStatus; }

    public int getPassedCount() { return passedCount; }
    public void setPassedCount(int passedCount) { this.passedCount = passedCount; }

    public int getTotalCount() { return totalCount; }
    public void setTotalCount(int totalCount) { this.totalCount = totalCount; }

    public double getExecutionTimeMs() { return executionTimeMs; }
    public void setExecutionTimeMs(double executionTimeMs) { this.executionTimeMs = executionTimeMs; }

    public double getMemoryUsedKb() { return memoryUsedKb; }
    public void setMemoryUsedKb(double memoryUsedKb) { this.memoryUsedKb = memoryUsedKb; }

    public String getCompilationError() { return compilationError; }
    public void setCompilationError(String compilationError) { this.compilationError = compilationError; }

    public List<CaseResult> getCaseResults() { return caseResults; }
    public void setCaseResults(List<CaseResult> caseResults) { this.caseResults = caseResults; }
    public void addCaseResult(CaseResult cr) { this.caseResults.add(cr); }
}
