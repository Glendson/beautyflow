/**
 * Middleware Package - Input Validation, Sanitization & Safety
 * 
 * Exports all validation, sanitization, and API response utilities
 * for consistent input handling and API responses throughout the application
 */

// ============ VALIDATION EXPORTS ============
export {
  sanitizeString,
  sanitizeEmail,
  sanitizePhone,
  sanitizeNumber,
  sanitizeBoolean,
  sanitizeDate,
  validateAuthInput,
  validateSignupInput,
  validateAppointmentInput,
  validateClientInput,
  validateServiceInput,
  validateEmployeeInput,
  validateRoomInput,
  type ValidationError,
} from "./validation";

// ============ API RESPONSE EXPORTS ============
export {
  apiSuccess,
  apiError,
  rateLimitResponse,
  rateLimitResponse_NextJS,
  validationErrorResponse_NextJS,
  unauthorizedResponse_NextJS,
  successResponse_NextJS,
  errorResponse_NextJS,
  type ApiResponse,
} from "./api-responses";
