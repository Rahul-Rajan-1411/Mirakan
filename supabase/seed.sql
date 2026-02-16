-- Categories
INSERT INTO categories (name, slug, description, image_url) VALUES
('Traditional Wear', 'traditional-wear', 'Beautiful traditional Indian outfits for kids', NULL),
('Fancy Dress', 'fancy-dress', 'Fun costume characters for school events and parties', NULL),
('Festive Wear', 'festive-wear', 'Sparkling outfits for Diwali, Eid, Christmas and more', NULL),
('Theme Costumes', 'theme-costumes', 'Superhero, princess, and themed party costumes', NULL),
('Dance Costumes', 'dance-costumes', 'Bharatanatyam, folk dance, and performance outfits', NULL);

-- Occasions
INSERT INTO occasions (name, slug) VALUES
('Birthday Party', 'birthday-party'),
('School Event', 'school-event'),
('Diwali', 'diwali'),
('Wedding', 'wedding'),
('Fancy Dress Competition', 'fancy-dress-competition'),
('Dance Recital', 'dance-recital');

-- Products (15 items)
INSERT INTO products (name, slug, description, category_id, gender, age_group, rental_price_3day, rental_price_7day, rental_price_14day, deposit, sizes, images, featured) VALUES
-- Traditional Wear
('Royal Sherwani Set', 'royal-sherwani-set', 'Elegant embroidered sherwani with churidar pants. Perfect for weddings and festive celebrations. Includes matching dupatta.', (SELECT id FROM categories WHERE slug='traditional-wear'), 'boys', 'kids', 499, 799, 1199, 1000, ARRAY['S','M','L','XL'], ARRAY['/images/products/royal-sherwani-set.jpg'], TRUE),
('Princess Lehenga Choli', 'princess-lehenga-choli', 'Gorgeous pink and gold lehenga choli with intricate mirror work. Makes every little girl feel like royalty.', (SELECT id FROM categories WHERE slug='traditional-wear'), 'girls', 'kids', 599, 899, 1299, 1000, ARRAY['S','M','L','XL'], ARRAY['/images/products/princess-lehenga-choli.jpg'], TRUE),
('Silk Pavadai Sattai', 'silk-pavadai-sattai', 'Traditional South Indian silk pavadai sattai in vibrant colors. Ideal for temple visits and poojas.', (SELECT id FROM categories WHERE slug='traditional-wear'), 'girls', 'toddler', 399, 649, 999, 800, ARRAY['XS','S','M'], ARRAY['/images/products/silk-pavadai-sattai.jpg'], FALSE),

-- Fancy Dress
('Little Krishna Costume', 'little-krishna-costume', 'Complete Lord Krishna costume with peacock feather crown, flute, and dhoti. Perfect for Janmashtami celebrations.', (SELECT id FROM categories WHERE slug='fancy-dress'), 'boys', 'toddler', 349, 549, 849, 500, ARRAY['XS','S','M'], ARRAY['/images/products/little-krishna-costume.jpg'], TRUE),
('Rani Laxmibai Warrior', 'rani-laxmibai-warrior', 'Brave Rani Laxmibai costume with sword prop and traditional warrior outfit. Great for Republic Day events.', (SELECT id FROM categories WHERE slug='fancy-dress'), 'girls', 'kids', 449, 699, 1099, 800, ARRAY['S','M','L'], ARRAY['/images/products/rani-laxmibai-warrior.jpg'], FALSE),
('Mahatma Gandhi Set', 'mahatma-gandhi-set', 'Simple yet iconic Gandhi costume with dhoti, round glasses, walking stick, and cap.', (SELECT id FROM categories WHERE slug='fancy-dress'), 'unisex', 'kids', 299, 499, 799, 500, ARRAY['S','M','L','XL'], ARRAY['/images/products/mahatma-gandhi-set.jpg'], FALSE),

-- Festive Wear
('Diwali Sparkle Kurta', 'diwali-sparkle-kurta', 'Shimmery gold kurta pajama with sequin work. Light up the Diwali celebrations!', (SELECT id FROM categories WHERE slug='festive-wear'), 'boys', 'kids', 399, 649, 999, 800, ARRAY['S','M','L','XL'], ARRAY['/images/products/diwali-sparkle-kurta.jpg'], TRUE),
('Festive Anarkali Dress', 'festive-anarkali-dress', 'Floor-length anarkali suit with zari embroidery. Elegant and comfortable for long celebration days.', (SELECT id FROM categories WHERE slug='festive-wear'), 'girls', 'pre_teen', 549, 849, 1299, 1000, ARRAY['M','L','XL','XXL'], ARRAY['/images/products/festive-anarkali-dress.jpg'], TRUE),
('Christmas Elf Outfit', 'christmas-elf-outfit', 'Adorable green and red elf costume with hat and pointy shoes. Spread the holiday cheer!', (SELECT id FROM categories WHERE slug='festive-wear'), 'unisex', 'toddler', 299, 449, 699, 500, ARRAY['XS','S','M'], ARRAY['/images/products/christmas-elf-outfit.jpg'], FALSE),

-- Theme Costumes
('Superhero Cape Set', 'superhero-cape-set', 'Red and blue superhero costume with flowing cape and eye mask. Let your little hero save the day!', (SELECT id FROM categories WHERE slug='theme-costumes'), 'unisex', 'kids', 349, 549, 849, 500, ARRAY['S','M','L','XL'], ARRAY['/images/products/superhero-cape-set.jpg'], TRUE),
('Fairy Princess Gown', 'fairy-princess-gown', 'Sparkling lavender fairy princess gown with wings and tiara. Every little girl dream outfit.', (SELECT id FROM categories WHERE slug='theme-costumes'), 'girls', 'kids', 449, 699, 1099, 800, ARRAY['S','M','L'], ARRAY['/images/products/fairy-princess-gown.jpg'], FALSE),
('Space Astronaut Suit', 'space-astronaut-suit', 'Realistic astronaut jumpsuit with helmet prop. Launch into imagination!', (SELECT id FROM categories WHERE slug='theme-costumes'), 'unisex', 'pre_teen', 499, 799, 1199, 1000, ARRAY['M','L','XL'], ARRAY['/images/products/space-astronaut-suit.jpg'], FALSE),

-- Dance Costumes
('Bharatanatyam Classic', 'bharatanatyam-classic', 'Complete Bharatanatyam dance costume with fan pleats, jewelry set, and hair accessories. Stage-ready!', (SELECT id FROM categories WHERE slug='dance-costumes'), 'girls', 'kids', 599, 899, 1399, 1500, ARRAY['S','M','L','XL'], ARRAY['/images/products/bharatanatyam-classic.jpg'], FALSE),
('Rajasthani Folk Dance', 'rajasthani-folk-dance', 'Colorful Rajasthani folk dance costume with ghagra choli and mirror work odhni.', (SELECT id FROM categories WHERE slug='dance-costumes'), 'girls', 'kids', 449, 699, 1099, 800, ARRAY['S','M','L'], ARRAY['/images/products/rajasthani-folk-dance.jpg'], FALSE),
('Bhangra Dance Outfit', 'bhangra-dance-outfit', 'Vibrant Punjabi bhangra costume with turban, kurta, and chaadra. Ready to dhol beats!', (SELECT id FROM categories WHERE slug='dance-costumes'), 'boys', 'kids', 399, 649, 999, 800, ARRAY['S','M','L','XL'], ARRAY['/images/products/bhangra-dance-outfit.jpg'], FALSE);

-- Product-Occasion mappings
INSERT INTO product_occasions (product_id, occasion_id)
SELECT p.id, o.id FROM products p, occasions o
WHERE (p.slug='royal-sherwani-set' AND o.slug IN ('wedding','diwali'))
   OR (p.slug='princess-lehenga-choli' AND o.slug IN ('wedding','diwali','birthday-party'))
   OR (p.slug='silk-pavadai-sattai' AND o.slug IN ('wedding','diwali'))
   OR (p.slug='little-krishna-costume' AND o.slug IN ('fancy-dress-competition','school-event'))
   OR (p.slug='rani-laxmibai-warrior' AND o.slug IN ('fancy-dress-competition','school-event'))
   OR (p.slug='mahatma-gandhi-set' AND o.slug IN ('fancy-dress-competition','school-event'))
   OR (p.slug='diwali-sparkle-kurta' AND o.slug IN ('diwali','birthday-party'))
   OR (p.slug='festive-anarkali-dress' AND o.slug IN ('diwali','wedding','birthday-party'))
   OR (p.slug='christmas-elf-outfit' AND o.slug IN ('birthday-party','school-event'))
   OR (p.slug='superhero-cape-set' AND o.slug IN ('birthday-party','fancy-dress-competition'))
   OR (p.slug='fairy-princess-gown' AND o.slug IN ('birthday-party','fancy-dress-competition'))
   OR (p.slug='space-astronaut-suit' AND o.slug IN ('fancy-dress-competition','school-event'))
   OR (p.slug='bharatanatyam-classic' AND o.slug IN ('dance-recital','school-event'))
   OR (p.slug='rajasthani-folk-dance' AND o.slug IN ('dance-recital','school-event'))
   OR (p.slug='bhangra-dance-outfit' AND o.slug IN ('dance-recital','school-event'));

-- Size Charts
INSERT INTO size_charts (size_label, age_range, height_cm, chest_cm, waist_cm, hip_cm, shoulder_cm, arm_length_cm, leg_length_cm) VALUES
('XS', '1-2 years', '80-90', '48-50', '46-48', '50-52', '20-22', '25-28', '30-34'),
('S', '3-4 years', '90-105', '52-54', '50-52', '54-56', '23-25', '30-34', '38-42'),
('M', '5-6 years', '105-115', '56-58', '54-56', '58-60', '26-28', '36-40', '46-50'),
('L', '7-8 years', '115-130', '60-64', '58-60', '62-66', '29-31', '42-46', '54-58'),
('XL', '9-10 years', '130-140', '66-70', '62-64', '68-72', '32-34', '48-52', '62-66'),
('XXL', '11-12 years', '140-155', '72-76', '66-68', '74-78', '35-37', '54-58', '70-74');
