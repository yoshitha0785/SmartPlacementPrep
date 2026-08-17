package main;

import models.Submission;
import models.TestResult;
import org.json.JSONArray;
import org.json.JSONObject;
import testcases.TestCaseRunner;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

/**
 * Main command-line application reading submission JSON from standard input / args
 * and emitting execution results as structured JSON to standard output.
 */
public class JavaCodeRunner {

    public static void main(String[] args) {
        try {
            // Read input payload from standard input or argument
            String jsonInput;
            if (args.length > 0) {
                jsonInput = args[0];
            } else {
                BufferedReader reader = new BufferedReader(new InputStreamReader(System.in, StandardCharsets.UTF_8));
                StringBuilder sb = new StringBuilder();
                String line;
                while ((line = reader.readLine()) != null) {
                    sb.append(line).append("\n");
                }
                jsonInput = sb.toString().trim();
            }

            if (jsonInput.isEmpty()) {
                JSONObject err = new JSONObject();
                err.put("overallStatus", "COMPILATION_ERROR");
                err.put("compilationError", "Empty input provided to JavaCodeRunner");
                System.out.println(err.toString());
                return;
            }

            JSONObject req = new JSONObject(jsonInput);
            Submission submission = new Submission();
            submission.setCode(req.getString("code"));
            submission.setClassName(req.optString("className", "Solution"));
            submission.setTimeLimitMs(req.optLong("timeLimitMs", 2000));
            submission.setMemoryLimitMb(req.optLong("memoryLimitMb", 256));

            List<Submission.TestCase> testCases = new ArrayList<>();
            if (req.has("testCases")) {
                JSONArray tcArray = req.getJSONArray("testCases");
                for (int i = 0; i < tcArray.length(); i++) {
                    JSONObject tcObj = tcArray.getJSONObject(i);
                    testCases.add(new Submission.TestCase(
                            tcObj.optString("id", "tc_" + (i + 1)),
                            tcObj.optString("input", ""),
                            tcObj.optString("expectedOutput", ""),
                            tcObj.optBoolean("isHidden", false)
                    ));
                }
            }
            submission.setTestCases(testCases);

            TestCaseRunner runner = new TestCaseRunner();
            TestResult result = runner.run(submission);

            // Serialize output to JSON
            JSONObject resObj = new JSONObject();
            resObj.put("overallStatus", result.getOverallStatus().toString());
            resObj.put("passedCount", result.getPassedCount());
            resObj.put("totalCount", result.getTotalCount());
            resObj.put("executionTimeMs", result.getExecutionTimeMs());
            resObj.put("compilationError", result.getCompilationError());

            JSONArray casesArray = new JSONArray();
            for (TestResult.CaseResult cr : result.getCaseResults()) {
                JSONObject cObj = new JSONObject();
                cObj.put("testCaseId", cr.getTestCaseId());
                cObj.put("status", cr.getStatus().toString());
                cObj.put("input", cr.getInput());
                cObj.put("expectedOutput", cr.getExpectedOutput());
                cObj.put("actualOutput", cr.getActualOutput());
                cObj.put("timeMs", cr.getTimeMs());
                cObj.put("isHidden", cr.isHidden());
                cObj.put("errorMessage", cr.getErrorMessage());
                casesArray.put(cObj);
            }
            resObj.put("caseResults", casesArray);

            System.out.println(resObj.toString());

        } catch (Exception e) {
            JSONObject err = new JSONObject();
            err.put("overallStatus", "RUNTIME_ERROR");
            err.put("compilationError", "Internal Runner Error: " + e.getMessage());
            System.out.println(err.toString());
        }
    }
}
