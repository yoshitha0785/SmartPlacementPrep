package testcases;

import compiler.CodeExecutor;
import compiler.JavaCompiler;
import models.Submission;
import models.TestResult;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Comparator;

/**
 * Orchestrates compilation, executes code against all test cases, and compiles final metrics.
 */
public class TestCaseRunner {
    private final JavaCompiler compiler = new JavaCompiler();
    private final CodeExecutor executor = new CodeExecutor();

    public TestResult run(Submission submission) {
        TestResult result = new TestResult();
        Path tempDir = null;

        try {
            tempDir = Files.createTempDirectory("placement_code_run_");

            // 1. Compile step
            JavaCompiler.CompileOutput compileOutput = compiler.compile(
                    submission.getCode(),
                    submission.getClassName(),
                    tempDir
            );

            if (!compileOutput.isSuccess) {
                result.setOverallStatus(TestResult.Status.COMPILATION_ERROR);
                result.setCompilationError(compileOutput.errorMessage);
                return result;
            }

            // 2. Test case execution step
            int total = (submission.getTestCases() != null) ? submission.getTestCases().size() : 0;
            result.setTotalCount(total);

            if (total == 0) {
                // If custom input run without predefined testcases
                CodeExecutor.ExecutionResult execRes = executor.execute(
                        tempDir,
                        submission.getClassName(),
                        "",
                        submission.getTimeLimitMs()
                );
                result.setOverallStatus(execRes.isSuccess ? TestResult.Status.ACCEPTED : TestResult.Status.RUNTIME_ERROR);
                result.setExecutionTimeMs(execRes.executionTimeMs);
                result.addCaseResult(new TestResult.CaseResult(
                        "custom_1",
                        execRes.isSuccess ? TestResult.Status.ACCEPTED : TestResult.Status.RUNTIME_ERROR,
                        "",
                        "",
                        execRes.output,
                        execRes.executionTimeMs,
                        false
                ));
                return result;
            }

            int passed = 0;
            double maxTime = 0.0;
            boolean hasWrongAnswer = false;
            boolean hasTle = false;
            boolean hasRuntimeError = false;

            for (Submission.TestCase tc : submission.getTestCases()) {
                CodeExecutor.ExecutionResult execRes = executor.execute(
                        tempDir,
                        submission.getClassName(),
                        tc.getInput(),
                        submission.getTimeLimitMs()
                );

                maxTime = Math.max(maxTime, execRes.executionTimeMs);
                TestResult.CaseResult caseRes = new TestResult.CaseResult();
                caseRes.setTestCaseId(tc.getId());
                caseRes.setInput(tc.isHidden() ? "[Hidden Test Case]" : tc.getInput());
                caseRes.setExpectedOutput(tc.isHidden() ? "[Hidden Test Case]" : tc.getExpectedOutput());
                caseRes.setHidden(tc.isHidden());
                caseRes.setTimeMs(execRes.executionTimeMs);

                if (execRes.isTimeLimitExceeded) {
                    caseRes.setStatus(TestResult.Status.TIME_LIMIT_EXCEEDED);
                    caseRes.setActualOutput("Time Limit Exceeded");
                    caseRes.setErrorMessage(execRes.error);
                    hasTle = true;
                } else if (!execRes.isSuccess) {
                    caseRes.setStatus(TestResult.Status.RUNTIME_ERROR);
                    caseRes.setActualOutput(execRes.output);
                    caseRes.setErrorMessage(execRes.error);
                    hasRuntimeError = true;
                } else {
                    // Check output equality with whitespace trimming
                    String cleanActual = normalizeOutput(execRes.output);
                    String cleanExpected = normalizeOutput(tc.getExpectedOutput());

                    if (cleanActual.equals(cleanExpected)) {
                        caseRes.setStatus(TestResult.Status.ACCEPTED);
                        caseRes.setActualOutput(tc.isHidden() ? "[Hidden Test Case]" : execRes.output);
                        passed++;
                    } else {
                        caseRes.setStatus(TestResult.Status.WRONG_ANSWER);
                        caseRes.setActualOutput(tc.isHidden() ? "[Hidden Test Case]" : execRes.output);
                        hasWrongAnswer = true;
                    }
                }

                result.addCaseResult(caseRes);
            }

            result.setPassedCount(passed);
            result.setExecutionTimeMs(maxTime);

            if (passed == total) {
                result.setOverallStatus(TestResult.Status.ACCEPTED);
            } else if (hasTle) {
                result.setOverallStatus(TestResult.Status.TIME_LIMIT_EXCEEDED);
            } else if (hasRuntimeError) {
                result.setOverallStatus(TestResult.Status.RUNTIME_ERROR);
            } else if (hasWrongAnswer) {
                result.setOverallStatus(TestResult.Status.WRONG_ANSWER);
            }

            return result;

        } catch (Exception e) {
            result.setOverallStatus(TestResult.Status.RUNTIME_ERROR);
            result.setCompilationError("Internal execution error: " + e.getMessage());
            return result;
        } finally {
            if (tempDir != null) {
                deleteDirectory(tempDir.toFile());
            }
        }
    }

    private String normalizeOutput(String s) {
        if (s == null) return "";
        return s.trim().replaceAll("\\r\\n", "\n").replaceAll("\\r", "\n");
    }

    private void deleteDirectory(File dir) {
        if (dir.isDirectory()) {
            File[] files = dir.listFiles();
            if (files != null) {
                for (File f : files) {
                    deleteDirectory(f);
                }
            }
        }
        dir.delete();
    }
}
