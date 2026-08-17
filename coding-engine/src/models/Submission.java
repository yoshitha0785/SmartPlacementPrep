package models;

import java.util.List;

/**
 * Encapsulates a student Java code submission and accompanying test cases.
 */
public class Submission {
    private String code;
    private String className;
    private List<TestCase> testCases;
    private long timeLimitMs;
    private long memoryLimitMb;

    public static class TestCase {
        private String id;
        private String input;
        private String expectedOutput;
        private boolean isHidden;

        public TestCase() {}

        public TestCase(String id, String input, String expectedOutput, boolean isHidden) {
            this.id = id;
            this.input = input;
            this.expectedOutput = expectedOutput;
            this.isHidden = isHidden;
        }

        public String getId() { return id; }
        public void setId(String id) { this.id = id; }

        public String getInput() { return input; }
        public void setInput(String input) { this.input = input; }

        public String getExpectedOutput() { return expectedOutput; }
        public void setExpectedOutput(String expectedOutput) { this.expectedOutput = expectedOutput; }

        public boolean isHidden() { return isHidden; }
        public void setHidden(boolean hidden) { isHidden = hidden; }
    }

    public Submission() {
        this.className = "Solution";
        this.timeLimitMs = 2000;
        this.memoryLimitMb = 256;
    }

    public Submission(String code, List<TestCase> testCases) {
        this();
        this.code = code;
        this.testCases = testCases;
    }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }

    public String getClassName() { return className; }
    public void setClassName(String className) { this.className = className; }

    public List<TestCase> getTestCases() { return testCases; }
    public void setTestCases(List<TestCase> testCases) { this.testCases = testCases; }

    public long getTimeLimitMs() { return timeLimitMs; }
    public void setTimeLimitMs(long timeLimitMs) { this.timeLimitMs = timeLimitMs; }

    public long getMemoryLimitMb() { return memoryLimitMb; }
    public void setMemoryLimitMb(long memoryLimitMb) { this.memoryLimitMb = memoryLimitMb; }
}
