export const AgentStatus = Object.freeze({
  IDLE: 'IDLE',
  WORKING: 'WORKING',
  COMPLETED: 'COMPLETED',
  ERROR: 'ERROR',
});

/**
 * @typedef {Object} BrandResult
 * @property {string=} logoUrl
 * @property {string=} uiMockupUrl
 * @property {string[]} colorPalette
 * @property {string} typography
 */

/**
 * @typedef {Object} UnderstandingResult
 * @property {string} project_title
 * @property {string} goal
 * @property {string[]} constraints
 * @property {string[]} success_criteria
 */

/**
 * @typedef {Object} ReasoningResult
 * @property {string[]} components
 * @property {string[]} dependencies
 * @property {string[]} challenges
 * @property {string[]} thinking_steps
 */

/**
 * @typedef {Object} DesignResult
 * @property {string} architecture
 * @property {string} data_flow
 * @property {{name: string, reason: string, version_context: string}[]} recommended_stack
 * @property {any=} grounding_metadata
 */

/**
 * @typedef {Object} VerificationResult
 * @property {string[]} risks
 * @property {string} vibe_check
 * @property {"Approved"|"Needs Revision"} final_verdict
 */

/**
 * @typedef {Object} Blueprint
 * @property {UnderstandingResult=} understanding
 * @property {ReasoningResult=} reasoning
 * @property {DesignResult=} design
 * @property {BrandResult=} brand
 * @property {VerificationResult=} verification
 */

/**
 * @typedef {Object} BuildProcessState
 * @property {string|null} currentAgent
 * @property {Object.<string, string>} status
 * @property {Blueprint} blueprint
 * @property {string=} error
 */