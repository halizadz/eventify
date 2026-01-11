-- Buat database
CREATE DATABASE IF NOT EXISTS eventify_db;
USE eventify_db;

-- Tabel users
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabel events
CREATE TABLE events (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    date DATE NOT NULL,
    time TIME NOT NULL,
    location VARCHAR(200) NOT NULL,
    max_participants INT DEFAULT 50,
    current_participants INT DEFAULT 0,
    image_url VARCHAR(500) DEFAULT 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600',
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Tabel registrations
CREATE TABLE registrations (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    event_id INT NOT NULL,
    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'confirmed',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
    UNIQUE KEY unique_registration (user_id, event_id)
);

-- Insert admin user
INSERT INTO users (name, email, password, role) 
VALUES (
    'Admin Eventify', 
    'admin@eventify.com', 
    '$2b$10$YourHashedPasswordHere', -- password: admin123
    'admin'
);

-- Insert sample events
INSERT INTO events (title, description, date, time, location, max_participants, created_by) VALUES
('Tech Conference 2024', 'Konferensi teknologi terbesar tahun ini', '2024-06-15', '09:00:00', 'Jakarta Convention Center', 200, 1),
('Startup Pitch Competition', 'Kompetisi pitch untuk startup early-stage', '2024-05-20', '14:00:00', 'GoWork Senayan', 50, 1),
('Web Development Workshop', 'Workshop pengembangan web modern', '2024-05-10', '10:00:00', 'Online - Zoom', 100, 1),
('UI/UX Design Seminar', 'Seminar desain pengalaman pengguna', '2024-06-01', '13:00:00', 'Bandung Tech Hub', 80, 1);