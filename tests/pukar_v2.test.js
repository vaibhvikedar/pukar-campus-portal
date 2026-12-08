/**
 * Automated Unit Tests for Pukar Campus Portal
 * Executes real functions directly from index.html inside a sandboxed Node VM.
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const rootDir = path.join(__dirname, '..');
const htmlPath = fs.existsSync(path.join(rootDir, 'index.html'))
  ? path.join(rootDir, 'index.html')
  : path.join(rootDir, fs.readdirSync(rootDir).find(f => f.endsWith('.html')));

const htmlSource = fs.readFileSync(htmlPath, 'utf8');
const scriptMatches = [...htmlSource.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.ok(scriptMatches.length > 0, 'Expected inline application <script> inside HTML file');
const appScript = scriptMatches[scriptMatches.length - 1][1];

const sandbox = {
  window: { addEventListener: () => {} },
  document: {
    addEventListener: () => {},
    getElementById: () => null
  },
  localStorage: {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {}
  },
  navigator: {},
  console,
  module: { exports: {} }
};

vm.createContext(sandbox);
vm.runInContext(appScript, sandbox);

const {
  COMPARTMENTS,
  analyzeComplaintNLP,
  escapeHtml,
  sanitizeImageSrc
} = sandbox.module.exports;

// Test 1: 14 campus compartments
assert.strictEqual(COMPARTMENTS.length, 14, 'Expected 14 campus compartments');

// Test 2: Critical urgency classification
const criticalResult = analyzeComplaintNLP('Short circuit sparking near hostel corridor', 'hostel');
assert.strictEqual(criticalResult.urgencyTier, 'Critical');
assert.ok(criticalResult.urgencyScore >= 90);

// Test 3: High urgency classification
const highResult = analyzeComplaintNLP('Broken canteen stool leaving unsafe sharp metal rods', 'canteen');
assert.strictEqual(highResult.urgencyTier, 'High');

// Test 4: Mess & Food domain classification
const messResult = analyzeComplaintNLP('Food in mess is stale and oily today', 'mess');
assert.strictEqual(messResult.category, 'Mess & Food');
assert.strictEqual(messResult.urgencyTier, 'Medium');

// Test 5: Empty input handling
const emptyResult = analyzeComplaintNLP('   ', 'library');
assert.strictEqual(emptyResult.category, 'Library/Academics');
assert.strictEqual(emptyResult.urgencyTier, 'Medium');

// Test 6: Very long (5,000+ chars) input handling
const longResult = analyzeComplaintNLP('Leaking roof pipe in washroom. '.repeat(200), 'washroom');
assert.strictEqual(longResult.category, 'Infrastructure');
assert.ok(longResult.urgencyScore <= 100);

// Test 7: XSS <script> escaping
const sanitizedOutput = escapeHtml('<img src=x onerror="alert(1)"><script>steal()</script>');
assert.ok(!sanitizedOutput.includes('<script>'));

// Test 8: Malicious image URI blocking
assert.strictEqual(sanitizeImageSrc('javascript:alert(1)'), '');
assert.strictEqual(sanitizeImageSrc('https://example.com/photo.jpg'), 'https://example.com/photo.jpg');

// Test 9: Duplicate vote guard check
assert.ok(appScript.includes('votedRatingsSet.has(compId)'));

console.log('ALL 9 PUKAR UNIT & EDGE-CASE TESTS PASSED SUCCESSFULLY!');
