/*
  # Create Cathedral Management Schema

  1. New Tables
    - `site_settings` - Store editable site content (homepage sections, contact info, etc.)
    - `clergy` - Manage priests, bishops, vicars with roles and bio information
    - `announcements` - Cathedral parish announcements
    - `events` - Cathedral events with dates and descriptions
    - `photo_albums` - Photo album organization
    - `photos` - Individual photos within albums
    - `slider_images` - Homepage slider images

  2. Security
    - Enable RLS on all tables
    - Add policies for public reading and authenticated admin writing
*/

-- Site settings for editable content
CREATE TABLE IF NOT EXISTS site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value text,
  updated_at timestamptz DEFAULT now()
);

-- Clergy management (priests, bishops, vicars)
CREATE TABLE IF NOT EXISTS clergy (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL DEFAULT 'Padre',
  bio text,
  image_url text,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Cathedral announcements
CREATE TABLE IF NOT EXISTS announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  image_url text,
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Cathedral events
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  event_date timestamptz NOT NULL,
  image_url text,
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Photo albums
CREATE TABLE IF NOT EXISTS photo_albums (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  cover_image text,
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Photos within albums
CREATE TABLE IF NOT EXISTS photos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  album_id uuid REFERENCES photo_albums(id) ON DELETE CASCADE,
  title text,
  description text,
  image_url text NOT NULL,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Homepage slider images
CREATE TABLE IF NOT EXISTS slider_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text,
  image_url text NOT NULL,
  link_url text,
  order_index integer DEFAULT 0,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE clergy ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE photo_albums ENABLE ROW LEVEL SECURITY;
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE slider_images ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Public can read site settings"
  ON site_settings FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can read clergy"
  ON clergy FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can read published announcements"
  ON announcements FOR SELECT
  TO anon, authenticated
  USING (published = true);

CREATE POLICY "Public can read published events"
  ON events FOR SELECT
  TO anon, authenticated
  USING (published = true);

CREATE POLICY "Public can read published albums"
  ON photo_albums FOR SELECT
  TO anon, authenticated
  USING (published = true);

CREATE POLICY "Public can read photos"
  ON photos FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can read active slider images"
  ON slider_images FOR SELECT
  TO anon, authenticated
  USING (active = true);

-- Admin policies (authenticated users can manage everything)
CREATE POLICY "Authenticated users can manage site settings"
  ON site_settings FOR ALL
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage clergy"
  ON clergy FOR ALL
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage announcements"
  ON announcements FOR ALL
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage events"
  ON events FOR ALL
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage albums"
  ON photo_albums FOR ALL
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage photos"
  ON photos FOR ALL
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage slider images"
  ON slider_images FOR ALL
  TO authenticated
  USING (true);

-- Insert default site settings
INSERT INTO site_settings (key, value) VALUES
  ('cathedral_name', 'Catedral de São Miguel Arcanjo'),
  ('cathedral_subtitle', 'Uma comunidade de fé, esperança e amor'),
  ('about_cathedral', '<p>A Catedral de São Miguel Arcanjo é um marco de fé em nossa cidade, servindo como centro espiritual para milhares de fiéis. Nossa missão é propagar a palavra de Deus e oferecer um lugar de paz e reflexão para todos.</p>'),
  ('history_content', '<p>Fundada em [ano], nossa catedral tem uma rica história de serviço à comunidade. Ao longo dos anos, temos sido um farol de esperança e um centro de atividades religiosas e sociais.</p>'),
  ('contact_address', 'Rua da Cathedral, 123 - Centro'),
  ('contact_phone', '(11) 1234-5678'),
  ('contact_email', 'contato@catedralsaomiguel.com.br'),
  ('mass_schedule', '<ul><li>Segunda a Sexta: 7h e 18h</li><li>Sábado: 7h e 19h</li><li>Domingo: 7h, 9h, 11h e 19h</li></ul>')
ON CONFLICT (key) DO NOTHING;