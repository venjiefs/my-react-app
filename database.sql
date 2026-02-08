-- Users table (for Sign In - existing users)
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Sign Up table (for new registrations)
CREATE TABLE signups (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,
    verification_token VARCHAR(255),
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NULL
);

-- Indexes for faster lookups
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_signups_email ON signups(email);
CREATE INDEX idx_signups_token ON signups(verification_token);

-- Sample queries for Sign In
-- Sign In: Check credentials
SELECT * FROM users WHERE email = 'user@example.com' AND is_verified = TRUE;

-- Sample queries for Sign Up
-- Sign Up: Store new registration
INSERT INTO signups (email, password, verification_token) 
VALUES ('newuser@example.com', 'hashedpassword123', 'token123');

-- Move verified signup to users
INSERT INTO users (email, password, is_verified) 
SELECT email, password, TRUE FROM signups WHERE verification_token = 'token123';
