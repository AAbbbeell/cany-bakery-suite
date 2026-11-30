CREATE TABLE public.cany_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text NOT NULL UNIQUE,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'failed', 'abandoned')),
  currency varchar(3) NOT NULL CHECK (char_length(currency) = 3),
  total_subunits bigint NOT NULL CHECK (total_subunits > 0),
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  shipping_address jsonb NOT NULL,
  delivery_method text NOT NULL CHECK (delivery_method IN ('standard', 'express', 'pickup')),
  delivery_fee_subunits bigint NOT NULL DEFAULT 0 CHECK (delivery_fee_subunits >= 0),
  items jsonb NOT NULL,
  paystack_reference text NOT NULL UNIQUE,
  paystack_access_code text,
  paystack_authorization_url text,
  paystack_transaction_id bigint,
  created_at timestamptz NOT NULL DEFAULT now(),
  paid_at timestamptz
);

GRANT ALL ON TABLE public.cany_orders TO service_role;

ALTER TABLE public.cany_orders ENABLE ROW LEVEL SECURITY;