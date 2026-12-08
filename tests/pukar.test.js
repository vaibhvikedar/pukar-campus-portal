/**
 * Automated Unit Tests for Pukar Campus Portal
 * Verifies:
 *  1. 14 Campus Compartments completeness
 *  2. Explainable NLP category routing across campus domains
 *  3. 4-Tier Urgency Scoring (Critical, High, Medium, Low)
 *  4. XSS HTML escaping & image URI allowlisting
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

// Extract inline script from the main HTML file and evaluate in sandboxed VM context
const rootDir = path.join(__dirname, '..');
const htmlFile = fs.readdirSync(rootDir).find(f => f.endsWith('.html')) || 'index.html';
const htmlSource = fs.readFileSync(path.join(rootDir, htmlFile), 'utf8');
const scriptMatches = [...htmlSource.matchAll(/<script>([\s\S]*?)<\/script>/g)];
const appScript = scriptMatches[scriptMatches.length - 1][1];

const sandbox = {
  window: {},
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

// Test 1: Verify all 14 campus compartments exist with valid metadata
assert.strictEqual(COMPARTMENTS.length, 14, 'Expected exactly 14 campus compartments');
COMPARTMENTS.forEach(comp => {
  assert.ok(comp.id && comp.name && Array.isArray(comp.facilities) && comp.facilities.length >= 4,
    `Compartment ${comp.id} must have at least 4 listed facilities`);
});

// Test 2: Verify Critical urgency classification for electrical/safety hazards
const criticalResult = analyzeComplaintNLP('Short circuit sparking near hostel corridor', 'hostel');
assert.strictEqual(criticalResult.urgencyTier, 'Critical', 'Electrical sparking should be classified as Critical');
assert.ok(criticalResult.urgencyScore >= 90, 'Critical urgency score should be >= 90');

// Test 3: Verify High urgency classification for broken/unsafe infrastructure
const highResult = analyzeComplaintNLP('Broken canteen stool leaving unsafe sharp metal rods', 'canteen');
assert.strictEqual(highResult.urgencyTier, 'High', 'Unsafe broken stool should be classified as High');

// Test 4: Verify Mess & Food domain classification
const messResult = analyzeComplaintNLP('Food in mess is stale and oily today', 'mess');
assert.strictEqual(messResult.category, 'Mess & Food', 'Stale/oily food should route to Mess & Food');
assert.strictEqual(messResult.urgencyTier, 'Medium', 'Stale food should default to Medium urgency');

// Test 5: Verify XSS HTML sanitization
const maliciousInput = '<img src=x onerror="alert(1)"><script>steal()</script>';
const sanitizedOutput = escapeHtml(maliciousInput);
assert.ok(!sanitizedOutput.includes('<script>'), 'escapeHtml must neutralize <script> tags');
assert.ok(sanitizedOutput.includes('&lt;script&gt;'), 'escapeHtml must encode angle brackets');

// Test 6: Verify image URL allowlisting blocks javascript: URIs
assert.strictEqual(sanitizeImageSrc('javascript:alert(1)'), '', 'Must block javascript: URIs');
assert.strictEqual(sanitizeImageSrc('https://example.com/photo.jpg'), 'https://example.com/photo.jpg', 'Must allow https: URIs');
assert.strictEqual(sanitizeImageSrc('data:image/jpeg;base64,/9j/4AAQ'), 'data:image/jpeg;base64,/9j/4AAQ', 'Must allow data:image/ URIs');

console.log('ALL 6 PUKAR UNIT TESTS PASSED SUCCESSFULLY!');
