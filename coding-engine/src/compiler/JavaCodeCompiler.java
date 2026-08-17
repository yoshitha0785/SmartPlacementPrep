package compiler;

import javax.tools.Diagnostic;
import javax.tools.DiagnosticCollector;
import javax.tools.JavaFileObject;
import javax.tools.StandardJavaFileManager;
import javax.tools.ToolProvider;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Collections;
import java.util.Locale;

/**
 * Handles compiling Java source files using the standard JavaCompiler API.
 */
public class JavaCodeCompiler {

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
            // Create working directory if it doesn't exist
            Files.createDirectories(workDir);

            // Create Java source file
            Path sourceFile = workDir.resolve(className + ".java");
            Files.writeString(sourceFile, code);

            // Get system Java compiler
            javax.tools.JavaCompiler compiler =
                    ToolProvider.getSystemJavaCompiler();

            if (compiler == null) {
                return new CompileOutput(
                        false,
                        "System Java Compiler is not available. " +
                        "Make sure you are running the program using a JDK, not a JRE.",
                        workDir
                );
            }

            // Collect compilation errors
            DiagnosticCollector<JavaFileObject> diagnostics =
                    new DiagnosticCollector<>();

            // Manage Java files
            try (StandardJavaFileManager fileManager =
                         compiler.getStandardFileManager(
                                 diagnostics,
                                 Locale.ENGLISH,
                                 null)) {

                // Get compilation unit
                Iterable<? extends JavaFileObject> compilationUnits =
                        fileManager.getJavaFileObjectsFromFiles(
                                Collections.singletonList(sourceFile.toFile())
                        );

                // Compile
                javax.tools.JavaCompiler.CompilationTask task =
                        compiler.getTask(
                                null,
                                fileManager,
                                diagnostics,
                                null,
                                null,
                                compilationUnits
                        );

                boolean success = task.call();

                if (!success) {

                    StringBuilder errorMsg = new StringBuilder();

                    for (Diagnostic<? extends JavaFileObject> diagnostic
                            : diagnostics.getDiagnostics()) {

                        errorMsg.append("Line ")
                                .append(diagnostic.getLineNumber())
                                .append(": ")
                                .append(diagnostic.getMessage(Locale.ENGLISH))
                                .append("\n");
                    }

                    return new CompileOutput(
                            false,
                            errorMsg.toString(),
                            workDir
                    );
                }
            }

            return new CompileOutput(
                    true,
                    null,
                    workDir
            );

        } catch (Exception e) {

            return new CompileOutput(
                    false,
                    "Internal compiler error: " + e.getMessage(),
                    workDir
            );
        }
    }
}