import * as THREE from 'three';
import './globals';

// Filter out ResizeObserver loop errors and benign message timeout errors
// to prevent Webpack / Electron error overlay interruptions
if (typeof window !== 'undefined') {
  const ignoreErrors = [
    'ResizeObserver loop completed with undelivered notifications',
    'ResizeObserver loop limit exceeded',
    'Response to message',
    'Response to command',
    'timed out',
  ];

  const shouldIgnoreError = (errorObj, messageStr) => {
    if (errorObj && (errorObj.isTimeout || errorObj.hideStackTrace)) {
      return true;
    }

    const message =
      messageStr ||
      (errorObj &&
        (errorObj.message || errorObj.userMessage || String(errorObj)));
    return Boolean(
      message && ignoreErrors.some((pattern) => message.includes(pattern))
    );
  };

  window.addEventListener(
    'error',
    (event) => {
      if (shouldIgnoreError(event.error, event.message)) {
        event.stopImmediatePropagation();
        event.preventDefault();
      }
    },
    true
  );

  window.addEventListener(
    'unhandledrejection',
    (event) => {
      if (shouldIgnoreError(event.reason, event.reason?.message)) {
        event.stopImmediatePropagation();
        event.preventDefault();
      }
    },
    true
  );
}

window.THREE = THREE;
global.THREE = THREE;
