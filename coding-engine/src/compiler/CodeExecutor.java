package compiler;

import java.io.*;
import java.nio.file.Path;
import java.util.concurrent.*;

/**
 * Sandboxed code executor that runs a compiled class in a separate process with time limit enforcement.
 */
public class CodeExecutor {

    public static class ExecutionResult {
        public boolean isSuccess;
        public boolean isTimeLimitExceeded;
        public String output;
        public String error;
        public double executionTimeMs;

        public ExecutionResult(boolean isSuccess, boolean isTimeLimitExceeded, String output, String error, double executionTimeMs) {
            this.isSuccess = isSuccess;
            this.isTimeLimitExceeded = isTimeLimitExceeded;
            this.output = output;
            this.error = error;
            this.executionTimeMs = executionTimeMs;
        }
    }

    public ExecutionResult execute(Path classDir, String className, String input, long timeLimitMs) {
        String javaHome = System.getProperty("java.home");
        String javaBin = javaHome + File.separator + "bin" + File.separator + "java";

        ProcessBuilder processBuilder = new ProcessBuilder(
                javaBin,
                "-Xmx256m",
                "-cp",
                classDir.toAbsolutePath().toString(),
                className
        );

        long startTime = System.nanoTime();
        Process process = null;
        try {
            process = processBuilder.start();

            // Write test case input to process stdin
            if (input != null && !input.isEmpty()) {
                try (BufferedWriter writer = new BufferedWriter(new OutputStreamWriter(process.getOutputStream()))) {
                    writer.write(input);
                    writer.flush();
                }
            } else {
                process.getOutputStream().close();
            }

            boolean finishedInTime = process.waitFor(timeLimitMs, TimeUnit.MILLISECONDS);
            long elapsedNanos = System.nanoTime() - startTime;
            double elapsedMs = elapsedNanos / 1_000_000.0;

            if (!finishedInTime) {
                process.destroyForcibly();
                return new ExecutionResult(false, true, "", "Time Limit Exceeded (" + timeLimitMs + "ms)", elapsedMs);
            }

            String output = readStream(process.getInputStream());
            String error = readStream(process.getErrorStream());
            int exitCode = process.exitValue();

            if (exitCode != 0) {
                return new ExecutionResult(false, false, output, error.isEmpty() ? "Runtime Error (exit code " + exitCode + ")" : error, elapsedMs);
            }

            return new ExecutionResult(true, false, output, "", elapsedMs);

        } catch (Exception e) {
            if (process != null) {
                process.destroyForcibly();
            }
            return new ExecutionResult(false, false, "", "Execution Exception: " + e.getMessage(), 0);
        }
    }

    private String readStream(InputStream is) throws IOException {
        StringBuilder sb = new StringBuilder();
        try (BufferedReader reader = new BufferedReader(new InputStreamReader(is))) {
            String line;
            while ((line = reader.readLine()) != null) {
                sb.append(line).append("\n");
            }
        }
        return sb.toString().stripTrailing();
    }
}
