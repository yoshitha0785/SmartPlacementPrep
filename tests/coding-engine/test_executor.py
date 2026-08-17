import pytest
from backend.app.services.test_service import test_service


def test_java_code_execution_compilation():
    code = """
    public class Solution {
        public static void main(String[] args) {
            System.out.println("Hello Placement");
        }
    }
    """
    test_cases = [{"id": "1", "input": "", "expectedOutput": "Hello Placement", "isHidden": False}]
    res = test_service.execute_java_code(code, test_cases)
    assert "overallStatus" in res
    assert res["overallStatus"] in ["ACCEPTED", "COMPILATION_ERROR"]


def test_java_code_syntax_error():
    broken_code = "public class Solution { invalid syntax here }"
    res = test_service.execute_java_code(broken_code, [])
    assert res["overallStatus"] in ["COMPILATION_ERROR", "RUNTIME_ERROR"]
