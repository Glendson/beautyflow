/**
 * Input Validation & Sanitization Middleware
 * 
 * Enforces domain schema validation, input sanitization, and type checking
 * for all request bodies throughout the application.
 * 
 * Patterns:
 * - Sanitizes string inputs (removes malicious content)
 * - Enforces max string lengths
 * - Type checking against domain schemas
 * - Email and URL validation
 */

import { Result } from "@/lib/result";

// ============ SANITIZATION ============

/**
 * Sanitizes a string input by removing potential XSS/injection content
 * Removes HTML tags, scripts, and dangerous characters while preserving safe content
 */
export function sanitizeString(input: string | null | undefined, maxLength: number = 500): string {
  if (!input) return "";

  let sanitized = String(input)
    // Remove null bytes
    .replace(/\0/g, "")
    // Remove control characters
    .replace(/[\x00-\x1F\x7F]/g, "")
    // Remove HTML tags
    .replace(/<[^>]*>/g, "")
    // Remove SQL injection patterns (basic)
    .replace(/['";\\]/g, (char) => {
      if (char === "'") return "'"; // Allow single quotes for now (handled by prepared statements)
      if (char === '"') return '"';
      return "";
    })
    .trim();

  // Enforce max length
  if (sanitized.length > maxLength) {
    sanitized = sanitized.substring(0, maxLength);
  }

  return sanitized;
}

/**
 * Sanitizes an email address
 */
export function sanitizeEmail(email: string | null | undefined): string {
  if (!email) return "";

  const sanitized = String(email)
    .toLowerCase()
    .trim()
    .replace(/\s/g, "");

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(sanitized)) {
    return "";
  }

  return sanitized;
}

/**
 * Sanitizes a phone number (keeps only digits and common symbols)
 */
export function sanitizePhone(phone: string | null | undefined): string {
  if (!phone) return "";

  const sanitized = String(phone)
    .replace(/\D/g, "") // Remove non-digits
    .trim();

  // Enforce 10-15 digit range for most phone numbers
  if (sanitized.length < 10 || sanitized.length > 15) {
    return "";
  }

  return sanitized;
}

/**
 * Sanitizes a numeric value (price, duration, etc)
 */
export function sanitizeNumber(input: unknown): number | null {
  const num = Number(input);
  return isNaN(num) || !isFinite(num) ? null : num;
}

/**
 * Sanitizes a boolean value
 */
export function sanitizeBoolean(input: unknown): boolean {
  return input === true || input === "true" || input === 1;
}

/**
 * Sanitizes a date string or object
 */
export function sanitizeDate(input: unknown): Date | null {
  try {
    const date = new Date(input as string | number);
    if (isNaN(date.getTime())) return null;
    return date;
  } catch {
    return null;
  }
}

// ============ VALIDATORS ============

export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Validates authentication input (signup/login)
 */
export function validateAuthInput(email: string, password: string): Result<void> {
  const errors: ValidationError[] = [];

  // Email validation
  if (!email || email.trim().length === 0) {
    errors.push({ field: "email", message: "Email is required" });
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push({ field: "email", message: "Invalid email format" });
  } else if (email.length > 254) {
    errors.push({ field: "email", message: "Email is too long (max 254 characters)" });
  }

  // Password validation
  if (!password || password.length === 0) {
    errors.push({ field: "password", message: "Password is required" });
  } else if (password.length < 8) {
    errors.push({ field: "password", message: "Password must be at least 8 characters" });
  } else if (password.length > 128) {
    errors.push({ field: "password", message: "Password is too long (max 128 characters)" });
  }

  if (errors.length > 0) {
    return Result.fail(errors[0].message);
  }

  return Result.ok(undefined);
}

/**
 * Validates signup input
 */
export function validateSignupInput(
  email: string,
  password: string,
  clinicName: string,
  firstName: string,
  lastName?: string
): Result<void> {
  // First validate auth inputs
  const authValidation = validateAuthInput(email, password);
  if (!authValidation.success) {
    return authValidation;
  }

  const errors: ValidationError[] = [];

  // Clinic name validation
  if (!clinicName || clinicName.trim().length === 0) {
    errors.push({ field: "clinicName", message: "Clinic name is required" });
  } else if (clinicName.length < 2) {
    errors.push({ field: "clinicName", message: "Clinic name must be at least 2 characters" });
  } else if (clinicName.length > 100) {
    errors.push({ field: "clinicName", message: "Clinic name is too long (max 100 characters)" });
  }

  // First name validation
  if (!firstName || firstName.trim().length === 0) {
    errors.push({ field: "firstName", message: "First name is required" });
  } else if (firstName.length < 2) {
    errors.push({ field: "firstName", message: "First name must be at least 2 characters" });
  } else if (firstName.length > 50) {
    errors.push({ field: "firstName", message: "First name is too long (max 50 characters)" });
  }

  // Last name validation (optional but validated if provided)
  if (lastName && lastName.length > 0 && lastName.length > 50) {
    errors.push({ field: "lastName", message: "Last name is too long (max 50 characters)" });
  }

  if (errors.length > 0) {
    return Result.fail(errors[0].message);
  }

  return Result.ok(undefined);
}

/**
 * Validates appointment creation input
 */
export function validateAppointmentInput(data: {
  client_id?: unknown;
  service_id?: unknown;
  employee_id?: unknown;
  room_id?: unknown;
  start_time?: unknown;
  end_time?: unknown;
  status?: unknown;
  notes?: unknown;
}): Result<void> {
  const errors: ValidationError[] = [];

  // Client ID validation
  if (!data.client_id || typeof data.client_id !== "string" || data.client_id.trim().length === 0) {
    errors.push({ field: "client_id", message: "Valid client ID is required" });
  }

  // Service ID validation
  if (!data.service_id || typeof data.service_id !== "string" || data.service_id.trim().length === 0) {
    errors.push({ field: "service_id", message: "Valid service ID is required" });
  }

  // Employee ID validation
  if (!data.employee_id || typeof data.employee_id !== "string" || data.employee_id.trim().length === 0) {
    errors.push({ field: "employee_id", message: "Valid employee ID is required" });
  }

  // Room ID validation (optional but validated if provided)
  if (data.room_id && typeof data.room_id !== "string") {
    errors.push({ field: "room_id", message: "Room ID must be a string" });
  }

  // Start time validation
  if (!data.start_time) {
    errors.push({ field: "start_time", message: "Start time is required" });
  } else {
    const startDate = sanitizeDate(data.start_time);
    if (!startDate) {
      errors.push({ field: "start_time", message: "Invalid start time format" });
    }
  }

  // End time validation
  if (!data.end_time) {
    errors.push({ field: "end_time", message: "End time is required" });
  } else {
    const endDate = sanitizeDate(data.end_time);
    if (!endDate) {
      errors.push({ field: "end_time", message: "Invalid end time format" });
    }
  }

  // Time relationship validation
  if (data.start_time && data.end_time) {
    const startDate = sanitizeDate(data.start_time);
    const endDate = sanitizeDate(data.end_time);
    if (startDate && endDate && endDate <= startDate) {
      errors.push({ field: "end_time", message: "End time must be after start time" });
    }
  }

  // Status validation (optional)
  if (data.status && typeof data.status !== "string") {
    errors.push({ field: "status", message: "Status must be a string" });
  } else if (data.status && !["scheduled", "completed", "canceled", "no_show"].includes(String(data.status))) {
    errors.push({
      field: "status",
      message: "Status must be one of: scheduled, completed, canceled, no_show",
    });
  }

  // Notes validation (optional)
  if (data.notes && typeof data.notes !== "string") {
    errors.push({ field: "notes", message: "Notes must be a string" });
  } else if (data.notes && String(data.notes).length > 1000) {
    errors.push({ field: "notes", message: "Notes are too long (max 1000 characters)" });
  }

  if (errors.length > 0) {
    return Result.fail(errors[0].message);
  }

  return Result.ok(undefined);
}

/**
 * Validates client input
 */
export function validateClientInput(data: {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
}): Result<void> {
  const errors: ValidationError[] = [];

  // Name is required
  if (!data.name || typeof data.name !== "string" || data.name.trim().length === 0) {
    errors.push({ field: "name", message: "Client name is required" });
  } else if (data.name.length > 100) {
    errors.push({ field: "name", message: "Client name is too long (max 100 characters)" });
  }

  // Email validation (optional but validated if provided)
  if (data.email) {
    const email = sanitizeEmail(String(data.email));
    if (!email && String(data.email).length > 0) {
      errors.push({ field: "email", message: "Invalid email format" });
    }
  }

  // Phone validation (optional but validated if provided)
  if (data.phone) {
    const phone = sanitizePhone(String(data.phone));
    if (!phone && String(data.phone).length > 0) {
      errors.push({ field: "phone", message: "Invalid phone format" });
    }
  }

  if (errors.length > 0) {
    return Result.fail(errors[0].message);
  }

  return Result.ok(undefined);
}

/**
 * Validates service input
 */
export function validateServiceInput(data: {
  name?: unknown;
  duration?: unknown;
  price?: unknown;
  description?: unknown;
  category_id?: unknown;
  requires_room?: unknown;
  requires_specialist?: unknown;
}): Result<void> {
  const errors: ValidationError[] = [];

  // Name is required
  if (!data.name || typeof data.name !== "string" || data.name.trim().length === 0) {
    errors.push({ field: "name", message: "Service name is required" });
  } else if (data.name.length > 100) {
    errors.push({ field: "name", message: "Service name is too long (max 100 characters)" });
  }

  // Duration validation (optional but must be positive if provided)
  if (data.duration !== undefined && data.duration !== null) {
    const duration = sanitizeNumber(data.duration);
    if (duration === null || duration <= 0) {
      errors.push({ field: "duration", message: "Duration must be a positive number" });
    } else if (duration > 480) {
      // Max 8 hours
      errors.push({ field: "duration", message: "Duration cannot exceed 480 minutes" });
    }
  }

  // Price validation (optional but must be non-negative if provided)
  if (data.price !== undefined && data.price !== null) {
    const price = sanitizeNumber(data.price);
    if (price === null || price < 0) {
      errors.push({ field: "price", message: "Price must be a non-negative number" });
    } else if (price > 1000000) {
      // Max realistic price
      errors.push({ field: "price", message: "Price seems unrealistic (max 1,000,000)" });
    }
  }

  // Description validation (optional)
  if (data.description && typeof data.description !== "string") {
    errors.push({ field: "description", message: "Description must be a string" });
  } else if (data.description && String(data.description).length > 1000) {
    errors.push({ field: "description", message: "Description is too long (max 1000 characters)" });
  }

  // Category ID validation (optional)
  if (data.category_id && typeof data.category_id !== "string") {
    errors.push({ field: "category_id", message: "Category ID must be a string" });
  }

  // Boolean fields validation (optional)
  if (data.requires_room !== undefined && typeof data.requires_room !== "boolean") {
    errors.push({ field: "requires_room", message: "requires_room must be a boolean" });
  }

  if (data.requires_specialist !== undefined && typeof data.requires_specialist !== "boolean") {
    errors.push({ field: "requires_specialist", message: "requires_specialist must be a boolean" });
  }

  if (errors.length > 0) {
    return Result.fail(errors[0].message);
  }

  return Result.ok(undefined);
}

/**
 * Validates employee input
 */
export function validateEmployeeInput(data: {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  specialty?: unknown;
}): Result<void> {
  const errors: ValidationError[] = [];

  // Name is required
  if (!data.name || typeof data.name !== "string" || data.name.trim().length === 0) {
    errors.push({ field: "name", message: "Employee name is required" });
  } else if (data.name.length > 100) {
    errors.push({ field: "name", message: "Employee name is too long (max 100 characters)" });
  }

  // Email validation (optional but validated if provided)
  if (data.email) {
    const email = sanitizeEmail(String(data.email));
    if (!email && String(data.email).length > 0) {
      errors.push({ field: "email", message: "Invalid email format" });
    }
  }

  // Phone validation (optional but validated if provided)
  if (data.phone) {
    const phone = sanitizePhone(String(data.phone));
    if (!phone && String(data.phone).length > 0) {
      errors.push({ field: "phone", message: "Invalid phone format" });
    }
  }

  // Specialty validation (optional)
  if (data.specialty && typeof data.specialty !== "string") {
    errors.push({ field: "specialty", message: "Specialty must be a string" });
  } else if (data.specialty && String(data.specialty).length > 100) {
    errors.push({ field: "specialty", message: "Specialty is too long (max 100 characters)" });
  }

  if (errors.length > 0) {
    return Result.fail(errors[0].message);
  }

  return Result.ok(undefined);
}

/**
 * Validates room input
 */
export function validateRoomInput(data: {
  name?: unknown;
  type?: unknown;
}): Result<void> {
  const errors: ValidationError[] = [];

  // Name is required
  if (!data.name || typeof data.name !== "string" || data.name.trim().length === 0) {
    errors.push({ field: "name", message: "Room name is required" });
  } else if (data.name.length > 100) {
    errors.push({ field: "name", message: "Room name is too long (max 100 characters)" });
  }

  // Type is required
  if (!data.type || typeof data.type !== "string") {
    errors.push({ field: "type", message: "Room type is required" });
  } else if (!["room", "station"].includes(String(data.type))) {
    errors.push({ field: "type", message: 'Room type must be either "room" or "station"' });
  }

  if (errors.length > 0) {
    return Result.fail(errors[0].message);
  }

  return Result.ok(undefined);
}
