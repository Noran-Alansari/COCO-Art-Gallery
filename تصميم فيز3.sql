DROP DATABASE IF EXISTS phase3;
CREATE DATABASE phase3;
USE phase3;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80),
  email VARCHAR(120) UNIQUE,
  password_hash VARCHAR(255),
  role ENUM('buyer','artist') DEFAULT 'buyer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE artists (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  name VARCHAR(80),
  bio TEXT,
  avatar_url VARCHAR(255),
  rating DECIMAL(2,1) DEFAULT 0,
  likes INT DEFAULT 0,
  tag ENUM('top','trending') NULL,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE artworks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  artist_id INT NOT NULL,
  title VARCHAR(120),
  description TEXT,
  medium VARCHAR(80),
  year SMALLINT,
  price DECIMAL(10,2),
  image_url VARCHAR(255),
  views INT DEFAULT 0,
  likes INT DEFAULT 0,
  rating DECIMAL(2,1) DEFAULT 0,
  popular TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (artist_id) REFERENCES artists(id)
);

CREATE TABLE events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120),
  event_date DATE,
  image_url VARCHAR(255),
  status ENUM('upcoming','open','closed') DEFAULT 'upcoming'
);

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  subtotal DECIMAL(10,2),
  tax DECIMAL(10,2),
  total DECIMAL(10,2),
  status ENUM('pending','paid','failed') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE order_items (
  order_id INT,
  artwork_id INT,
  price DECIMAL(10,2),
  PRIMARY KEY(order_id, artwork_id),
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (artwork_id) REFERENCES artworks(id)
);

CREATE TABLE payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT,
  card_last4 CHAR(4),
  holder_name VARCHAR(80),
  status ENUM('success','failed'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE friction_logs (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  screen VARCHAR(40),
  field_id VARCHAR(40) NULL,
  event_type VARCHAR(30),
  dwell_ms INT,
  error_count INT,
  adaptation VARCHAR(40) NULL,
  ts DATETIME,
  INDEX(screen),
  INDEX(ts)
);