import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { problems } from './data/problems.js';
import './Editor.css';

const Editor = ({ theme, toggleTheme }) => {
  const [currentProblemIndex, setCurrentProblemIndex] = useState(0);

  const currentProblem = problems[currentProblemIndex];

  const [code, setCode] = useState(currentProblem.buggyCode);
  const [output, setOutput] = useState('');

  const goToNextProblem = () => {
    if (currentProblemIndex < problems.length - 1) {
      setCurrentProblemIndex(currentProblemIndex + 1);
      // Reset code and output when changing problems
      setCode(problems[currentProblemIndex + 1].buggyCode);
      setOutput('');
    }
  };

  const goToPreviousProblem = () => {
    if (currentProblemIndex > 0) {
      setCurrentProblemIndex(currentProblemIndex - 1);
      // Reset code and output when changing problems
      setCode(problems[currentProblemIndex - 1].buggyCode);
      setOutput('');
    }
  };

  const handleRunCode = () => {
    try {
      const result = executeCode(code, currentProblem);
      setOutput(result);
    } catch (error) {
      setOutput(`Error: ${error.message}`);
    }
  };

  const executeCode = (userCode, problem) => {
    try {
      // Parse the C++ function and convert to JavaScript
      const jsFunction = parseCppFunction(userCode, problem);

      if (!jsFunction) {
        return "❌ Syntax Error: Unable to parse function. Check your C++ syntax.";
      }

      // Run test cases
      const results = [];
      let allPassed = true;

      for (let i = 0; i < problem.testCases.length; i++) {
        const testCase = problem.testCases[i];
        try {
          const input = parseTestInput(testCase.input);
          const actualOutput = jsFunction(input);
          const expectedOutput = parseExpectedOutput(testCase.expectedOutput);

          const passed = compareOutputs(actualOutput, expectedOutput);

          results.push({
            testNumber: i + 1,
            input: testCase.input,
            expected: testCase.expectedOutput,
            actual: actualOutput,
            passed: passed,
            explanation: testCase.explanation
          });

          if (!passed) {
            allPassed = false;
          }

        } catch (runtimeError) {
          results.push({
            testNumber: i + 1,
            input: testCase.input,
            expected: testCase.expectedOutput,
            actual: `Runtime Error: ${runtimeError.message}`,
            passed: false,
            explanation: testCase.explanation
          });
          allPassed = false;
        }
      }

      // Format results
      let output = "🧪 Test Results:\n\n";

      results.forEach(result => {
        const status = result.passed ? "✅ PASS" : "❌ FAIL";
        output += `Test Case ${result.testNumber}: ${status}\n`;
        output += `Input: ${result.input}\n`;
        output += `Expected: ${result.expected}\n`;
        output += `Actual: ${result.actual}\n`;

        if (result.explanation) {
          output += `Note: ${result.explanation}\n`;
        }

        output += "\n";
      });

      if (allPassed) {
        output += "🎉 All test cases passed! Great job!";
      } else {
        output += "💡 Some tests failed. Check your logic and try again.";
      }

      return output;

    } catch (error) {
      if (error.message.includes("SyntaxError")) {
        return "❌ Syntax Error: Check your C++ syntax. Common issues:\n- Missing semicolons\n- Incorrect function signature\n- Wrong variable types";
      } else if (error.message.includes("ReferenceError")) {
        return "❌ Runtime Error: Variable or function not defined. Check your variable declarations.";
      } else {
        return `❌ Error: ${error.message}`;
      }
    }
  };

  const parseCppFunction = (cppCode, problem) => {
    try {
      // Extract function body from C++ code
      const functionMatch = cppCode.match(/int\s+\w+\s*\([^)]*\)\s*\{([\s\S]*)\}/);

      if (!functionMatch) {
        throw new Error("Function not found or invalid syntax");
      }

      let functionBody = functionMatch[1];

      // Convert C++ syntax to JavaScript
      functionBody = functionBody
        // Convert vector<int> parameter to array
        .replace(/std::vector<int>&?\s+\w+/g, 'nums')
        // Convert vector<int> declarations to arrays
        .replace(/std::vector<int>/g, 'let')
        // Convert string declarations
        .replace(/std::string/g, 'let')
        // Convert .size() to .length
        .replace(/\.size\(\)/g, '.length')
        // Convert C++ comments to JS comments
        .replace(/\/\//g, '//')
        // Remove C++ includes and main function parts
        .replace(/#include.*$/gm, '')
        .replace(/int main\(\)[\s\S]*$/m, '');

      // Create JavaScript function
      const jsFunction = new Function('nums', `
        "use strict";
        ${functionBody}
      `);

      return jsFunction;

    } catch (error) {
      console.error("Parse error:", error);
      return null;
    }
  };

  const parseTestInput = (inputStr) => {
    // Parse input strings like "[1,2,3,4,5]" or "\"hello\""
    if (inputStr.startsWith('[') && inputStr.endsWith(']')) {
      // Array input
      return JSON.parse(inputStr);
    } else if (inputStr.startsWith('"') && inputStr.endsWith('"')) {
      // String input
      return inputStr.slice(1, -1); // Remove quotes
    } else {
      // Try to parse as number or keep as string
      const num = parseFloat(inputStr);
      return isNaN(num) ? inputStr : num;
    }
  };

  const parseExpectedOutput = (expectedStr) => {
    // Parse expected output (usually numbers or strings)
    const num = parseFloat(expectedStr.trim());
    return isNaN(num) ? expectedStr.trim() : num;
  };

  const compareOutputs = (actual, expected) => {
    // Handle different types of comparisons
    if (typeof actual === 'number' && typeof expected === 'number') {
      return Math.abs(actual - expected) < 0.001; // Handle floating point precision
    }
    return actual === expected;
  };

  return (
    <div className="editor-container">
      <div className="editor-header">
        <div className="header-left">
          <Link to="/" className="back-btn" title="Back to Home">
            ← Home
          </Link>
          <h1 className="editor-title">DebugLab Editor</h1>
        </div>
        <div className="header-actions">
          <div className="problem-navigation">
            <button
              className="nav-btn"
              onClick={goToPreviousProblem}
              disabled={currentProblemIndex === 0}
              title="Previous Problem"
            >
              ← Previous
            </button>
            <span className="problem-counter">
              Problem {currentProblemIndex + 1} of {problems.length}
            </span>
            <button
              className="nav-btn"
              onClick={goToNextProblem}
              disabled={currentProblemIndex === problems.length - 1}
              title="Next Problem"
            >
              Next →
            </button>
          </div>
          <button className="theme-btn" onClick={toggleTheme} title="Toggle Theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button className="run-btn" onClick={handleRunCode}>
            Run Code
          </button>
        </div>
      </div>

      <div className="editor-main">
        <div className="problem-panel">
          <div className="problem-header">
            <h2 className="problem-title">{currentProblem.title}</h2>
            <span className={`difficulty-badge ${currentProblem.difficulty.toLowerCase()}`}>
              {currentProblem.difficulty}
            </span>
          </div>
          <div className="problem-description">
            <p>{currentProblem.description}</p>
          </div>
        </div>

        <div className="right-panel">
          <div className="code-panel">
            <div className="code-header">
              <span className="code-label">Solution</span>
            </div>
            <textarea
              className="code-editor"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
            />
          </div>

          <div className="output-panel">
            <div className="output-header">
              <span className="output-label">Output</span>
            </div>
            <pre className="output-console">{output}</pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Editor;
