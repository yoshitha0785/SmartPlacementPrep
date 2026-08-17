package compiler;

import javax.tools.*;
import java.io.*;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Collections;
import java.util.Locale;

/**
 * Handles compiling Java source files using the standard JavaCompiler API.
 */
public class JavaCompiler {

    public static class CompileOutput {
        public boolean isSuccess;
        public String errorMessage;
        public Path classDir;

        public CompileOutput(boolean isSuccess, String errorMessage, Path classDir) {
            this.isSuccess = isSuccess;
            this.errorMessage = errorMessage;
            this.classDir = classDir;
        }
    }

    public CompileOutput compile(String code, String className, Path workDir) {
        try {
            Path sourceFile = workDir.resolve(className + ".java");
            Files.writeString(sourceFile, code);

            javax.tools.JavaCompiler compiler = ToolProvider.getSystemJavaCompiler();
            if (compiler == null) {
                return new CompileOutput(false, "System Java Compiler is not available in current JRE/JDK runtime.", workDir);
            }

            DiagnosticCollector<JavaFileObject> diagnostics = new DiagnosticCollector<>();
            StandardJavaFileManager fileManager = compiler.getStandardFileManager(diagnostics, Locale.ENGLISH, null);

            Iterable<? extends JavaFileObject> compilationUnits = fileManager.getJavaFileObjectsFromFiles(
                    Collections.singletonList(sourceFile.toFile())
            );

            javax.tools.JavaCompiler.CompilationTask task = compiler.getTask(
                    null, fileManager, diagnostics, null, null, compilationUnits
            );

            boolean success = task.call();
            fileManager.close();

            if (!success) {
                StringBuilder errorMsg = new StringBuilder();
                for (Diagnostic<? extends JavaFileObject> diagnostic : diagnostics.getDiagnostics()) {
                    errorMsg.append("Line ").append(diagnostic.getLineNumber())
                            .append(": ").append(diagnostic.getMessage(Locale.ENGLISH))
                            .append("\n");
                }
                return new CompileOutput(false, errorMsg.toString(), workDir);
            }

            return new CompileOutput(true, null, workDir);

        } catch (Exception e) {
            return new CompileOutput(false, "Internal compiler error: " + e.getMessage(), workDir);
        }
    }
}
