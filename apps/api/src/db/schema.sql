CREATE TABLE IF NOT EXISTS customers (
  id text PRIMARY KEY,
  phone_e164 text UNIQUE NOT NULL,
  name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  last_order_at timestamptz
);

CREATE TABLE IF NOT EXISTS menu_items (
  id text PRIMARY KEY,
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  description text NOT NULL,
  price integer NOT NULL,
  currency text NOT NULL,
  image_url text NOT NULL,
  is_available boolean NOT NULL DEFAULT true,
  prep_time_minutes integer NOT NULL,
  sort_order integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS menu_options (
  id text PRIMARY KEY,
  menu_item_id text NOT NULL REFERENCES menu_items(id) ON DELETE CASCADE,
  name text NOT NULL,
  type text NOT NULL,
  price_delta integer NOT NULL,
  is_available boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS orders (
  id text PRIMARY KEY,
  order_number text UNIQUE NOT NULL,
  customer_id text NOT NULL REFERENCES customers(id),
  status text NOT NULL,
  source text NOT NULL,
  total_amount integer NOT NULL,
  currency text NOT NULL,
  pickup_type text NOT NULL,
  pickup_slot_at timestamptz NOT NULL,
  estimated_ready_at timestamptz NOT NULL,
  idempotency_key text UNIQUE NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id text PRIMARY KEY,
  order_id text NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  menu_item_id text NOT NULL REFERENCES menu_items(id),
  name_snapshot text NOT NULL,
  price_snapshot integer NOT NULL,
  qty integer NOT NULL,
  line_total integer NOT NULL
);

CREATE TABLE IF NOT EXISTS order_item_options (
  id text PRIMARY KEY,
  order_item_id text NOT NULL REFERENCES order_items(id) ON DELETE CASCADE,
  menu_option_id text NOT NULL REFERENCES menu_options(id),
  name_snapshot text NOT NULL,
  price_delta_snapshot integer NOT NULL
);

CREATE TABLE IF NOT EXISTS notification_jobs (
  id text PRIMARY KEY,
  type text NOT NULL,
  order_id text NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  status text NOT NULL,
  attempt_count integer NOT NULL DEFAULT 0,
  last_error text,
  next_attempt_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_orders_pickup_slot_at ON orders (pickup_slot_at);
CREATE INDEX IF NOT EXISTS idx_notification_jobs_pending ON notification_jobs (status, next_attempt_at);
