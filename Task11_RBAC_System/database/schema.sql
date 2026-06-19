-- Create Database
CREATE DATABASE IF NOT EXISTS rbac_system;

USE rbac_system;

-- =========================
-- Roles Table
-- =========================
CREATE TABLE roles (
id INT PRIMARY KEY AUTO_INCREMENT,
role_name VARCHAR(50) UNIQUE NOT NULL
);

-- Insert Default Roles
INSERT INTO roles (role_name)
VALUES
('Admin'),
('Manager'),
('Instructor'),
('Student');

-- =========================
-- Users Table
-- =========================
CREATE TABLE users (
id INT PRIMARY KEY AUTO_INCREMENT,
name VARCHAR(100) NOT NULL,
email VARCHAR(100) UNIQUE NOT NULL,
password VARCHAR(255) NOT NULL,
role_id INT,
status ENUM('Active','Inactive') DEFAULT 'Active',
last_login DATETIME NULL,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
FOREIGN KEY (role_id) REFERENCES roles(id)
);

-- Sample Users
INSERT INTO users
(name, email, password, role_id, status)
VALUES
('Admin User', '[admin@gmail.com](mailto:admin@gmail.com)', '123456', 1, 'Active'),
('Manager User', '[manager@gmail.com](mailto:manager@gmail.com)', '123456', 2, 'Active'),
('Instructor User', '[instructor@gmail.com](mailto:instructor@gmail.com)', '123456', 3, 'Active'),
('Student User', '[student@gmail.com](mailto:student@gmail.com)', '123456', 4, 'Active');

-- =========================
-- Login History Table
-- =========================
CREATE TABLE login_history (
id INT PRIMARY KEY AUTO_INCREMENT,
user_id INT NOT NULL,
login_time DATETIME,
logout_time DATETIME,
FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Sample Login History
INSERT INTO login_history
(user_id, login_time, logout_time)
VALUES
(1, NOW(), NOW()),
(2, NOW(), NOW());

-- =========================
-- Sessions Table
-- =========================
CREATE TABLE sessions (
id INT PRIMARY KEY AUTO_INCREMENT,
user_id INT NOT NULL,
token TEXT,
expiry_time DATETIME,
FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Sample Session
INSERT INTO sessions
(user_id, token, expiry_time)
VALUES
(1, 'sample_token_123', DATE_ADD(NOW(), INTERVAL 1 DAY));

-- =========================
-- Verify Data
-- =========================
SELECT * FROM roles;
SELECT * FROM users;
SELECT * FROM login_history;
SELECT * FROM sessions;
