-- ============================================================
-- Ghana Art Market — Full Database Schema
-- Run this in Supabase SQL Editor
-- ============================================================

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ============================================================
-- ARTISANS
-- ============================================================
create table if not exists artisans (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text unique,
  phone text,
  region text not null,
  bio text,
  profile_image text,
  specialty text[],
  rating numeric(3,2) default 0,
  total_sales integer default 0,
  status text default 'active' check (status in ('active', 'inactive', 'pending')),
  joined_at timestamptz default now(),
  created_at timestamptz default now()
);

-- ============================================================
-- CATEGORIES
-- ============================================================
create table if not exists categories (
  id uuid primary key default uuid_generate_v4(),
  name text not null unique,
  slug text not null unique,
  description text,
  image text,
  created_at timestamptz default now()
);

-- ============================================================
-- PRODUCTS
-- ============================================================
create table if not exists products (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique,
  description text,
  price numeric(10,2) not null,
  original_price numeric(10,2),
  images text[],
  category_id uuid references categories(id),
  artisan_id uuid references artisans(id),
  region text,
  stock integer default 0,
  sold integer default 0,
  rating numeric(3,2) default 0,
  review_count integer default 0,
  tags text[],
  certificate_of_origin boolean default true,
  featured boolean default false,
  status text default 'active' check (status in ('active', 'inactive', 'draft')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================================
-- CUSTOMERS (extends Supabase auth.users)
-- ============================================================
create table if not exists customers (
  id uuid primary key default uuid_generate_v4(),
  auth_user_id uuid unique references auth.users(id) on delete cascade,
  name text not null,
  email text not null unique,
  phone text,
  country text,
  address text,
  status text default 'active' check (status in ('active', 'vip', 'inactive')),
  total_orders integer default 0,
  total_spent numeric(10,2) default 0,
  joined_at timestamptz default now(),
  created_at timestamptz default now()
);

-- ============================================================
-- ORDERS
-- ============================================================
create table if not exists orders (
  id uuid primary key default uuid_generate_v4(),
  order_number text unique not null,
  customer_id uuid references customers(id),
  status text default 'confirmed' check (status in ('confirmed','processing','shipped','out_for_delivery','delivered','cancelled')),
  payment_method text,
  payment_status text default 'paid' check (payment_status in ('paid','pending','failed','refunded')),
  subtotal numeric(10,2) not null,
  shipping_fee numeric(10,2) default 0,
  tax numeric(10,2) default 0,
  total numeric(10,2) not null,
  tracking_number text,
  shipping_address jsonb,
  notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================================
-- ORDER ITEMS
-- ============================================================
create table if not exists order_items (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references orders(id) on delete cascade,
  product_id uuid references products(id),
  product_name text not null,
  artisan_name text,
  quantity integer not null,
  unit_price numeric(10,2) not null,
  total_price numeric(10,2) not null,
  created_at timestamptz default now()
);

-- ============================================================
-- ORDER STATUS HISTORY
-- ============================================================
create table if not exists order_status_history (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references orders(id) on delete cascade,
  status text not null,
  note text,
  created_at timestamptz default now()
);

-- ============================================================
-- REVIEWS / FEEDBACK
-- ============================================================
create table if not exists reviews (
  id uuid primary key default uuid_generate_v4(),
  customer_id uuid references customers(id),
  product_id uuid references products(id),
  order_id uuid references orders(id),
  rating integer not null check (rating between 1 and 5),
  comment text,
  category text default 'product' check (category in ('product','shipping','website')),
  status text default 'pending' check (status in ('published','pending','hidden')),
  created_at timestamptz default now()
);

-- ============================================================
-- SUPPLIERS
-- ============================================================
create table if not exists suppliers (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  contact_name text,
  email text,
  phone text,
  region text,
  category text,
  rating numeric(3,2) default 0,
  status text default 'active' check (status in ('active', 'inactive', 'review')),
  joined_at timestamptz default now(),
  last_delivery timestamptz,
  created_at timestamptz default now()
);

-- ============================================================
-- PARTNERS
-- ============================================================
create table if not exists partners (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  type text check (type in ('Logistics','Financial','Payment','Marketing')),
  contact_name text,
  email text,
  phone text,
  sla text,
  coverage text,
  status text default 'active' check (status in ('active','inactive','review')),
  joined_at timestamptz default now(),
  created_at timestamptz default now()
);

-- ============================================================
-- SHIPMENTS (Distribution Tracking)
-- ============================================================
create table if not exists shipments (
  id uuid primary key default uuid_generate_v4(),
  shipment_number text unique,
  order_id uuid references orders(id),
  type text check (type in ('inbound','outbound')),
  origin text,
  destination text,
  carrier text,
  tracking_ref text,
  item_count integer default 0,
  weight text,
  status text default 'processing' check (status in ('processing','in_transit','out_for_delivery','arrived','delivered')),
  dispatched_at timestamptz,
  eta timestamptz,
  created_at timestamptz default now()
);

-- ============================================================
-- INVOICES
-- ============================================================
create table if not exists invoices (
  id uuid primary key default uuid_generate_v4(),
  invoice_number text unique,
  order_id uuid references orders(id),
  customer_id uuid references customers(id),
  amount numeric(10,2) not null,
  artisan_payout numeric(10,2),
  platform_fee numeric(10,2),
  status text default 'unpaid' check (status in ('paid','unpaid','overdue')),
  issued_at timestamptz default now(),
  due_at timestamptz,
  paid_at timestamptz,
  created_at timestamptz default now()
);

-- ============================================================
-- SEED DATA — Categories
-- ============================================================
insert into categories (name, slug, description) values
  ('Wood Carvings', 'wood-carvings', 'Hand-carved wooden sculptures and decorative pieces'),
  ('Textiles & Kente', 'textiles-kente', 'Traditional woven fabrics and Kente cloth'),
  ('Metalwork', 'metalwork', 'Brass, bronze and iron crafts using lost-wax technique'),
  ('Jewelry', 'jewelry', 'Krobo beads, gold and silver jewellery'),
  ('Pottery', 'pottery', 'Hand-thrown and painted earthenware'),
  ('Musical Instruments', 'musical-instruments', 'Traditional drums, flutes and percussion')
on conflict (slug) do nothing;

-- ============================================================
-- SEED DATA — Artisans
-- ============================================================
insert into artisans (name, email, phone, region, bio, specialty, rating, total_sales, status) values
  ('Kwame Asante', 'kwame@asantecraft.gh', '+233 24 111 2222', 'Ashanti', 'Third-generation wood carver from Kumasi specialising in ceremonial pieces.', array['Wood Carvings','Masks'], 4.9, 142, 'active'),
  ('Ama Boateng', 'ama@boatengtextiles.gh', '+233 20 333 4444', 'Volta', 'Award-winning Kente weaver preserving traditional Volta patterns.', array['Textiles','Kente'], 4.7, 98, 'active'),
  ('Kofi Mensah', 'kofi@mensahmetal.gh', '+233 27 555 6666', 'Greater Accra', 'Master of the lost-wax brass casting technique, 20+ years experience.', array['Metalwork','Brass'], 4.8, 76, 'active'),
  ('Abena Osei', 'abena@oseibeads.gh', '+233 24 777 8888', 'Eastern', 'Krobo bead artist creating wearable stories of Ghanaian heritage.', array['Jewelry','Beads'], 4.6, 210, 'active'),
  ('Yaw Darko', 'yaw@darkowood.gh', '+233 20 999 0000', 'Brong-Ahafo', 'Specialises in royal stools and Adinkra symbol carvings.', array['Wood Carvings','Stools'], 4.5, 88, 'active')
on conflict (email) do nothing;

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
alter table products enable row level security;
alter table orders enable row level security;
alter table customers enable row level security;
alter table reviews enable row level security;
alter table categories enable row level security;
alter table artisans enable row level security;

-- Drop policies if they exist (safe to re-run)
drop policy if exists "products_public_read" on products;
drop policy if exists "categories_public_read" on categories;
drop policy if exists "artisans_public_read" on artisans;
drop policy if exists "customers_own_read" on customers;
drop policy if exists "orders_own_read" on orders;
drop policy if exists "orders_customer_insert" on orders;

-- Public can read products
create policy "products_public_read" on products
  for select using (status = 'active');

-- Public can read categories and artisans
create policy "categories_public_read" on categories for select using (true);
create policy "artisans_public_read" on artisans for select using (status = 'active');

-- Customers can read their own data
create policy "customers_own_read" on customers
  for select using (auth.uid() = auth_user_id);

-- Customers can read their own orders
create policy "orders_own_read" on orders
  for select using (
    customer_id in (select id from customers where auth_user_id = auth.uid())
  );

-- Customers can create orders
create policy "orders_customer_insert" on orders
  for insert with check (
    customer_id in (select id from customers where auth_user_id = auth.uid())
  );

-- ============================================================
-- HELPER: auto-generate order_number
-- ============================================================
create or replace function generate_order_number()
returns trigger as $$
begin
  new.order_number := 'ORD-' || to_char(now(), 'YYYY') || '-' || lpad(floor(random() * 99999)::text, 5, '0');
  return new;
end;
$$ language plpgsql;

create trigger set_order_number
  before insert on orders
  for each row
  when (new.order_number is null)
  execute function generate_order_number();

-- ============================================================
-- HELPER: auto-generate invoice on order insert
-- ============================================================
create or replace function create_invoice_for_order()
returns trigger as $$
begin
  insert into invoices (invoice_number, order_id, customer_id, amount, artisan_payout, platform_fee, status, due_at)
  values (
    'INV-' || to_char(now(), 'YYYY') || '-' || lpad(floor(random() * 99999)::text, 5, '0'),
    new.id,
    new.customer_id,
    new.total,
    round(new.total * 0.8, 2),
    round(new.total * 0.2, 2),
    case when new.payment_status = 'paid' then 'paid' else 'unpaid' end,
    now() + interval '14 days'
  );
  return new;
end;
$$ language plpgsql;

create trigger auto_create_invoice
  after insert on orders
  for each row
  execute function create_invoice_for_order();

-- ============================================================
-- SITE SETTINGS (for admin-editable homepage content)
-- ============================================================
create table if not exists site_settings (
  key text primary key,
  value text,
  updated_at timestamptz default now()
);

-- Public can read settings
alter table site_settings enable row level security;
create policy "settings_public_read" on site_settings for select using (true);
-- Only authenticated admins can write (handled via service role in admin)
create policy "settings_admin_write" on site_settings for all using (auth.role() = 'authenticated');

-- Artisan applications (membership)
create table if not exists artisan_applications (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text,
  phone text,
  region text,
  bio text,
  specialty text[],
  years_experience integer,
  ig_handle text,
  website text,
  why_join text,
  status text default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz default now()
);
