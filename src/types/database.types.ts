// Bigints and decimals may be serialized as strings or numbers by the API driver.
export type DatabaseBigInt = number | string
export type DatabaseDecimal = number | string
export type DatabaseTimestamp = string
export type DatabaseEnum = string
export type DatabaseJson =
  null | boolean | number | string | DatabaseJson[] | { [key: string]: DatabaseJson }
// The ERD does not specify column nullability.
export type DatabaseColumn<T> = T | null

export interface UsersRow {
  id: DatabaseColumn<DatabaseBigInt>
  phone: DatabaseColumn<string>
  role: DatabaseColumn<DatabaseEnum>
  status: DatabaseColumn<DatabaseEnum>
  created_at: DatabaseColumn<DatabaseTimestamp>
  updated_at: DatabaseColumn<DatabaseTimestamp>
}

export interface CustomerProfilesRow {
  user_id: DatabaseColumn<DatabaseBigInt>
  full_name: DatabaseColumn<string>
  photo_object_key: DatabaseColumn<string>
  created_at: DatabaseColumn<DatabaseTimestamp>
  updated_at: DatabaseColumn<DatabaseTimestamp>
}

export interface HelperProfilesRow {
  user_id: DatabaseColumn<DatabaseBigInt>
  full_name: DatabaseColumn<string>
  photo_object_key: DatabaseColumn<string>
  approval_status: DatabaseColumn<DatabaseEnum>
  rating_average: DatabaseColumn<DatabaseDecimal>
  rating_count: DatabaseColumn<number>
  acceptance_rate: DatabaseColumn<DatabaseDecimal>
  approved_at: DatabaseColumn<DatabaseTimestamp>
  created_at: DatabaseColumn<DatabaseTimestamp>
  updated_at: DatabaseColumn<DatabaseTimestamp>
}

export interface HelperCategoriesRow {
  helper_id: DatabaseColumn<DatabaseBigInt>
  category_id: DatabaseColumn<DatabaseBigInt>
  added_at: DatabaseColumn<DatabaseTimestamp>
}

export interface HelperLocationsRow {
  helper_id: DatabaseColumn<DatabaseBigInt>
  location: DatabaseColumn<unknown>
  updated_at: DatabaseColumn<DatabaseTimestamp>
}

export interface KycDocumentsRow {
  id: DatabaseColumn<DatabaseBigInt>
  helper_id: DatabaseColumn<DatabaseBigInt>
  document_type: DatabaseColumn<string>
  object_key: DatabaseColumn<string>
  status: DatabaseColumn<DatabaseEnum>
  reviewed_by: DatabaseColumn<DatabaseBigInt>
  review_reason: DatabaseColumn<string>
  submitted_at: DatabaseColumn<DatabaseTimestamp>
  reviewed_at: DatabaseColumn<DatabaseTimestamp>
}

export interface RefreshTokensRow {
  id: DatabaseColumn<DatabaseBigInt>
  user_id: DatabaseColumn<DatabaseBigInt>
  token_hash: DatabaseColumn<string>
  expires_at: DatabaseColumn<DatabaseTimestamp>
  revoked_at: DatabaseColumn<DatabaseTimestamp>
  created_at: DatabaseColumn<DatabaseTimestamp>
}

export interface AdminCredentialsRow {
  id: DatabaseColumn<DatabaseBigInt>
  user_id: DatabaseColumn<DatabaseBigInt>
  username: DatabaseColumn<string>
  password_hash: DatabaseColumn<string>
  totp_secret_encrypted: DatabaseColumn<string>
  totp_enabled: DatabaseColumn<boolean>
  last_totp_step: DatabaseColumn<DatabaseBigInt>
  created_at: DatabaseColumn<DatabaseTimestamp>
  updated_at: DatabaseColumn<DatabaseTimestamp>
}

export interface AdminRecoveryCodesRow {
  id: DatabaseColumn<DatabaseBigInt>
  admin_credential_id: DatabaseColumn<DatabaseBigInt>
  code_hash: DatabaseColumn<string>
  used_at: DatabaseColumn<DatabaseTimestamp>
  created_at: DatabaseColumn<DatabaseTimestamp>
}

export interface AdminMfaChallengesRow {
  id: DatabaseColumn<DatabaseBigInt>
  admin_credential_id: DatabaseColumn<DatabaseBigInt>
  challenge_hash: DatabaseColumn<string>
  purpose: DatabaseColumn<string>
  expires_at: DatabaseColumn<DatabaseTimestamp>
  consumed_at: DatabaseColumn<DatabaseTimestamp>
  attempt_count: DatabaseColumn<number>
  created_at: DatabaseColumn<DatabaseTimestamp>
}

export interface CategoriesRow {
  id: DatabaseColumn<DatabaseBigInt>
  name: DatabaseColumn<string>
  description: DatabaseColumn<string>
  active: DatabaseColumn<boolean>
  created_at: DatabaseColumn<DatabaseTimestamp>
  updated_at: DatabaseColumn<DatabaseTimestamp>
}

export interface CategoryRatesRow {
  id: DatabaseColumn<DatabaseBigInt>
  category_id: DatabaseColumn<DatabaseBigInt>
  hourly_rate: DatabaseColumn<DatabaseDecimal>
  minimum_hours: DatabaseColumn<DatabaseDecimal>
  commission_percent: DatabaseColumn<DatabaseDecimal>
  effective_from: DatabaseColumn<DatabaseTimestamp>
  effective_to: DatabaseColumn<DatabaseTimestamp>
  created_at: DatabaseColumn<DatabaseTimestamp>
}

export interface TasksRow {
  id: DatabaseColumn<DatabaseBigInt>
  category_id: DatabaseColumn<DatabaseBigInt>
  name: DatabaseColumn<string>
  description: DatabaseColumn<string>
  active: DatabaseColumn<boolean>
  created_at: DatabaseColumn<DatabaseTimestamp>
}

export interface BookingsRow {
  id: DatabaseColumn<DatabaseBigInt>
  customer_id: DatabaseColumn<DatabaseBigInt>
  helper_id: DatabaseColumn<DatabaseBigInt>
  category_id: DatabaseColumn<DatabaseBigInt>
  booking_type: DatabaseColumn<DatabaseEnum>
  status: DatabaseColumn<DatabaseEnum>
  address_text: DatabaseColumn<string>
  service_location: DatabaseColumn<unknown>
  scheduled_at: DatabaseColumn<DatabaseTimestamp>
  estimated_hours: DatabaseColumn<DatabaseDecimal>
  hourly_rate_snapshot: DatabaseColumn<DatabaseDecimal>
  minimum_hours_snapshot: DatabaseColumn<DatabaseDecimal>
  commission_percent_snapshot: DatabaseColumn<DatabaseDecimal>
  estimate_amount: DatabaseColumn<DatabaseDecimal>
  assigned_at: DatabaseColumn<DatabaseTimestamp>
  created_at: DatabaseColumn<DatabaseTimestamp>
  updated_at: DatabaseColumn<DatabaseTimestamp>
}

export interface BookingItemsRow {
  id: DatabaseColumn<DatabaseBigInt>
  booking_id: DatabaseColumn<DatabaseBigInt>
  task_id: DatabaseColumn<DatabaseBigInt>
  quantity: DatabaseColumn<number>
  estimated_hours: DatabaseColumn<DatabaseDecimal>
  estimated_price_snapshot: DatabaseColumn<DatabaseDecimal>
  created_at: DatabaseColumn<DatabaseTimestamp>
}

export interface BookingEventsRow {
  id: DatabaseColumn<DatabaseBigInt>
  booking_id: DatabaseColumn<DatabaseBigInt>
  event_type: DatabaseColumn<string>
  actor_user_id: DatabaseColumn<DatabaseBigInt>
  payload: DatabaseColumn<DatabaseJson>
  occurred_at: DatabaseColumn<DatabaseTimestamp>
}

export interface JobSessionsRow {
  id: DatabaseColumn<DatabaseBigInt>
  booking_id: DatabaseColumn<DatabaseBigInt>
  start_otp_hash: DatabaseColumn<string>
  otp_expires_at: DatabaseColumn<DatabaseTimestamp>
  otp_verified_at: DatabaseColumn<DatabaseTimestamp>
  started_at: DatabaseColumn<DatabaseTimestamp>
  ended_at: DatabaseColumn<DatabaseTimestamp>
  created_at: DatabaseColumn<DatabaseTimestamp>
}

export interface BillingRecordsRow {
  id: DatabaseColumn<DatabaseBigInt>
  booking_id: DatabaseColumn<DatabaseBigInt>
  actual_minutes: DatabaseColumn<number>
  billable_minutes: DatabaseColumn<number>
  hourly_rate_snapshot: DatabaseColumn<DatabaseDecimal>
  minimum_hours_snapshot: DatabaseColumn<DatabaseDecimal>
  subtotal_amount: DatabaseColumn<DatabaseDecimal>
  commission_percent_snapshot: DatabaseColumn<DatabaseDecimal>
  commission_amount: DatabaseColumn<DatabaseDecimal>
  total_amount: DatabaseColumn<DatabaseDecimal>
  calculated_at: DatabaseColumn<DatabaseTimestamp>
}

export interface CancellationsRow {
  id: DatabaseColumn<DatabaseBigInt>
  booking_id: DatabaseColumn<DatabaseBigInt>
  cancelled_by: DatabaseColumn<DatabaseBigInt>
  reason: DatabaseColumn<string>
  fee_amount: DatabaseColumn<DatabaseDecimal>
  cancelled_at: DatabaseColumn<DatabaseTimestamp>
}

export interface PaymentsRow {
  id: DatabaseColumn<DatabaseBigInt>
  booking_id: DatabaseColumn<DatabaseBigInt>
  gateway: DatabaseColumn<string>
  gateway_order_id: DatabaseColumn<string>
  gateway_payment_id: DatabaseColumn<string>
  amount: DatabaseColumn<DatabaseDecimal>
  currency: DatabaseColumn<string>
  status: DatabaseColumn<DatabaseEnum>
  paid_at: DatabaseColumn<DatabaseTimestamp>
  created_at: DatabaseColumn<DatabaseTimestamp>
  updated_at: DatabaseColumn<DatabaseTimestamp>
}

export interface RatingsRow {
  id: DatabaseColumn<DatabaseBigInt>
  booking_id: DatabaseColumn<DatabaseBigInt>
  from_user_id: DatabaseColumn<DatabaseBigInt>
  to_user_id: DatabaseColumn<DatabaseBigInt>
  score: DatabaseColumn<number>
  tags: DatabaseColumn<DatabaseJson>
  comment: DatabaseColumn<string>
  helper_reply: DatabaseColumn<string>
  helper_replied_at: DatabaseColumn<DatabaseTimestamp>
  is_hidden: DatabaseColumn<boolean>
  hidden_by: DatabaseColumn<DatabaseBigInt>
  hidden_reason: DatabaseColumn<string>
  hidden_at: DatabaseColumn<DatabaseTimestamp>
  created_at: DatabaseColumn<DatabaseTimestamp>
}

export interface DisputesRow {
  id: DatabaseColumn<DatabaseBigInt>
  booking_id: DatabaseColumn<DatabaseBigInt>
  raised_by: DatabaseColumn<DatabaseBigInt>
  status: DatabaseColumn<DatabaseEnum>
  reason: DatabaseColumn<string>
  resolution: DatabaseColumn<string>
  resolved_by: DatabaseColumn<DatabaseBigInt>
  resolved_at: DatabaseColumn<DatabaseTimestamp>
  created_at: DatabaseColumn<DatabaseTimestamp>
}

export interface NotificationsRow {
  id: DatabaseColumn<DatabaseBigInt>
  user_id: DatabaseColumn<DatabaseBigInt>
  booking_id: DatabaseColumn<DatabaseBigInt>
  event_type: DatabaseColumn<string>
  channel: DatabaseColumn<DatabaseEnum>
  status: DatabaseColumn<DatabaseEnum>
  provider_message_id: DatabaseColumn<string>
  attempts: DatabaseColumn<number>
  last_error: DatabaseColumn<string>
  created_at: DatabaseColumn<DatabaseTimestamp>
  sent_at: DatabaseColumn<DatabaseTimestamp>
}

export interface AuditLogsRow {
  id: DatabaseColumn<DatabaseBigInt>
  actor_user_id: DatabaseColumn<DatabaseBigInt>
  action: DatabaseColumn<string>
  entity_type: DatabaseColumn<string>
  entity_id: DatabaseColumn<DatabaseBigInt>
  metadata: DatabaseColumn<DatabaseJson>
  created_at: DatabaseColumn<DatabaseTimestamp>
}

export interface OutboxRow {
  id: DatabaseColumn<string>
  aggregate_type: DatabaseColumn<string>
  aggregate_id: DatabaseColumn<DatabaseBigInt>
  event_type: DatabaseColumn<string>
  payload: DatabaseColumn<DatabaseJson>
  status: DatabaseColumn<DatabaseEnum>
  attempts: DatabaseColumn<number>
  available_at: DatabaseColumn<DatabaseTimestamp>
  last_error: DatabaseColumn<string>
  created_at: DatabaseColumn<DatabaseTimestamp>
  published_at: DatabaseColumn<DatabaseTimestamp>
}
