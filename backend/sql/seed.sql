INSERT INTO roles (name) VALUES ('admin'), ('customer');

INSERT INTO categories (title, slug, description) VALUES
  ('Single Origin', 'single-origin', 'Distinct terroir and regional profiles'),
  ('Blends', 'blends', 'Balanced house blends for espresso and filter'),
  ('Capsules', 'capsules', 'Fast and convenient coffee capsules'),
  ('Accessories', 'accessories', 'Brew tools and coffee gear');

INSERT INTO products (category_id, name, slug, origin, description, price, stock) VALUES
  (2, 'Altitude Signature', 'altitude-signature', 'Romania Roasted', 'Chocolate notes and smooth crema.', 19.90, 38),
  (1, 'Mountain Espresso', 'mountain-espresso', 'Colombia', 'Citrus aroma and caramel finish.', 21.50, 21),
  (1, 'Brazilia 1kg', 'brazilia-1kg', 'Brazil', 'Nutty profile with cocoa notes.', 34.90, 14),
  (1, 'Ethiopia 1kg', 'ethiopia-1kg', 'Ethiopia', 'Floral body and berry acidity.', 36.00, 9),
  (3, 'Capsule Coffee', 'capsule-coffee', 'Blend', 'Fast brew with rich body.', 10.90, 48),
  (4, 'Camping Mug Cup', 'camping-mug-cup', 'Limited', 'Insulated mug for travel brew.', 12.00, 30);

INSERT INTO subscription_plans (name, monthly_price, details) VALUES
  ('Starter', 24.00, '1 bag every month'),
  ('Pro', 42.00, '2 bags plus capsule box'),
  ('Barista', 79.00, '4 bags plus accessories');
